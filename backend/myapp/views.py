from django.shortcuts import render
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView
from django.contrib.auth.models import User
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework.permissions import AllowAny, IsAuthenticated
from .models import Resume, CodeAnalysis
from .serializers import ResumeSerializer, CodeAnalysisSerializer
import google.generativeai as genai
import os
from dotenv import load_dotenv
import json
import PyPDF2
import docx
import io
from rest_framework.parsers import MultiPartParser, FormParser
import zipfile
import tempfile

load_dotenv()

genai.configure(api_key=os.environ.get("GOOGLE_API_KEY"))

# Create your views here.

class SignupView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get('username')
        email = request.data.get('email')
        password = request.data.get('password')
        name = request.data.get('name')
        if not username or not email or not password or not name:
            return Response({'error': 'All fields are required.'}, status=status.HTTP_400_BAD_REQUEST)
        if User.objects.filter(username=username).exists():
            return Response({'error': 'Username already exists.'}, status=status.HTTP_400_BAD_REQUEST)
        if User.objects.filter(email=email).exists():
            return Response({'error': 'Email already exists.'}, status=status.HTTP_400_BAD_REQUEST)
        user = User.objects.create_user(username=username, email=email, password=password, first_name=name)
        refresh = RefreshToken.for_user(user)
        return Response({
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'user': {
                'id': user.id,
                'username': user.username,
                'email': user.email,
                'name': user.first_name,
            }
        }, status=status.HTTP_201_CREATED)

class LoginView(TokenObtainPairView):
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        print('LOGIN ATTEMPT:', request.data)
        response = super().post(request, *args, **kwargs)

        if response.status_code == 200:
            # Get the user from the request
            username = request.data.get('username')
            try:
                user = User.objects.get(username=username)
                response.data['user'] = {
                    'id': user.id,
                    'username': user.username,
                    'email': user.email,
                    'name': user.first_name,
                }
            except User.DoesNotExist:
                pass

        return response

class ProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        return Response({
            'name': user.first_name,
            'email': user.email,
            'username': user.username,
        })


class ResumeDetailView(RetrieveUpdateDestroyAPIView):
    serializer_class = ResumeSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Resume.objects.filter(user=self.request.user)


def extract_text_from_file(file):
    """Helper function to extract text from PDF or DOCX file."""
    if file.name.endswith('.pdf'):
        pdf_reader = PyPDF2.PdfReader(io.BytesIO(file.read()))
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text()
        return text
    elif file.name.endswith('.docx'):
        doc = docx.Document(io.BytesIO(file.read()))
        text = "\n".join([para.text for para in doc.paragraphs])
        return text
    else:
        # Optionally, handle .doc or plain text files
        return None

class AnalyzeResumeView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request, *args, **kwargs):
        resume_file = request.FILES.get('file')
        if not resume_file:
            return Response({'error': 'No resume file provided.'}, status=status.HTTP_400_BAD_REQUEST)

        resume_text = extract_text_from_file(resume_file)
        if not resume_text:
            return Response({'error': 'Unsupported file type or failed to extract text.'}, status=status.HTTP_400_BAD_REQUEST)

        # CORRECTED PROMPT: Note the double curly braces {{ and }}
        prompt = f"""
        You are an expert resume analyzer for a platform called Devlens. Analyze the following resume text and provide feedback.
        Your response must be in a valid JSON format and nothing else. Do not wrap it in markdown backticks.
        The JSON object should have this exact structure:
        {{
          "overallScore": <a number from 0-100>,
          "strengths": ["<a concise strength>", "<a concise strength>", "..."],
          "improvements": ["<a concise area for improvement>", "<a concise area for improvement>", "..."],
          "skillsFound": ["<skill 1>", "<skill 2>", "..."],
          "atsScore": <a number from 0-100 estimating ATS compatibility>,
          "readabilityScore": <a number from 0-100 estimating readability>,
          "keywordDensity": <a number from 0-100 estimating keyword relevance for a general professional role>
        }}

        Resume Text:
        ---
        {resume_text}
        ---
        """

        try:
            model = genai.GenerativeModel('gemini-1.5-flash')
            response = model.generate_content(prompt)
            # Clean up the response to ensure it's valid JSON
            analysis_json_str = response.text.strip().replace("```json", "").replace("```", "")
            analysis_data = json.loads(analysis_json_str)
            return Response(analysis_data)
        except json.JSONDecodeError:
             return Response({'error': 'AI returned an invalid JSON response.', 'raw_response': response.text}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        except Exception as e:
            return Response({'error': 'Failed to analyze resume with AI.', 'details': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class MatchJobsView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request, *args, **kwargs):
        resume_file = request.FILES.get('file')
        if not resume_file:
            return Response({'error': 'No resume file provided.'}, status=status.HTTP_400_BAD_REQUEST)

        resume_text = extract_text_from_file(resume_file)
        if not resume_text:
            return Response({'error': 'Unsupported file type or failed to extract text.'}, status=status.HTTP_400_BAD_REQUEST)

        # UPDATED PROMPT: Hardcoded for India and INR (₹)
        prompt = f"""
        You are a job matching AI for a platform called Devlens. Based on the resume text below, generate a list of 5 suitable, fictional but realistic-sounding job postings.
        The job results MUST be relevant for companies in India.
        The salary figures MUST be in Indian Rupees (INR) and formatted like "₹12,00,000 - ₹15,00,000 LPA".
        
        Your response must be a valid JSON array of objects and nothing else. Do not wrap it in markdown backticks.
        Each object in the array should have this exact structure:
        {{
          "id": <a unique integer number>,
          "title": "<job title>",
          "company": "<a fictional but realistic Indian company name>",
          "location": "<a city in India>",
          "salary": "<a salary range string in INR>",
          "type": "<e.g., 'Full-time', 'Contract'>",
          "matchScore": <a number from 70-100 representing the match quality>,
          "description": "<a brief one-sentence job description>",
          "requirements": ["<skill 1>", "<skill 2>", "..."],
          "posted": "<e.g., '2 days ago'>"
        }}

        Resume Text:
        ---
        {resume_text}
        ---
        """

        try:
            model = genai.GenerativeModel('gemini-1.5-flash')
            response = model.generate_content(prompt)
            # Clean up the response to ensure it's valid JSON
            jobs_json_str = response.text.strip().replace("```json", "").replace("```", "")
            jobs_data = json.loads(jobs_json_str)
            return Response(jobs_data)
        except json.JSONDecodeError:
             return Response({'error': 'AI returned an invalid JSON response.', 'raw_response': response.text}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        except Exception as e:
            return Response({'error': 'Failed to match jobs with AI.', 'details': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        
class PredictSelectionView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request, *args, **kwargs):
        resume_file = request.FILES.get('file')
        job_description = request.data.get('jobDescription')

        if not resume_file or not job_description:
            return Response({'error': 'Resume file and job description are required.'}, status=status.HTTP_400_BAD_REQUEST)

        resume_text = extract_text_from_file(resume_file)
        if not resume_text:
            return Response({'error': 'Unsupported file type or failed to extract text.'}, status=status.HTTP_400_BAD_REQUEST)

        prompt = f"""
        You are a sophisticated AI hiring expert for Devlens. Analyze the candidate's resume against the provided job description and predict their selection chances.
        Your response must be a single, valid JSON object and nothing else. Do not wrap it in markdown backticks.
        The JSON object should have this exact structure:
        {{
          "overallScore": <number from 0-100>,
          "likelihood": "<Low, Medium, or High>",
          "factors": {{
            "skillsMatch": <number from 0-100>,
            "experienceMatch": <number from 0-100>,
            "educationMatch": <number from 0-100>,
            "keywordMatch": <number from 0-100>
          }},
          "strengths": ["<A concise strength of the resume against the job description>", "..."],
          "gaps": ["<A concise gap or area for improvement>", "..."],
          "recommendations": ["<An actionable recommendation to improve chances>", "..."],
          "competitorAnalysis": {{
            "betterThan": <a number from 0-100 representing the percentage of other candidates this resume is better than>,
            "averageScore": <a number from 0-100 representing the market average score for this type of role>
          }}
        }}

        Candidate's Resume Text:
        ---
        {resume_text}
        ---

        Job Description:
        ---
        {job_description}
        ---
        """
        
        try:
            model = genai.GenerativeModel('gemini-1.5-flash')
            response = model.generate_content(prompt)
            # Clean up the response
            prediction_json_str = response.text.strip().replace("```json", "").replace("```", "")
            prediction_data = json.loads(prediction_json_str)
            return Response(prediction_data)
        except json.JSONDecodeError:
             return Response({'error': 'AI returned an invalid JSON response.', 'raw_response': response.text}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        except Exception as e:
            return Response({'error': 'Failed to predict selection with AI.', 'details': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

def unzip_and_analyze_code(zip_file):
    """Unzip the uploaded file and analyze code structure and LOC."""
    with tempfile.TemporaryDirectory() as tmpdirname:
        with zipfile.ZipFile(zip_file, 'r') as zip_ref:
            zip_ref.extractall(tmpdirname)
        file_structure = []
        total_files = 0
        total_loc = 0
        languages = set()
        structure_str = ""

        for root, dirs, files in os.walk(tmpdirname):
            rel_root = os.path.relpath(root, tmpdirname)
            indent = "  " * (rel_root.count(os.sep))
            structure_str += f"{indent}{os.path.basename(root)}/\n"
            for file in files:
                total_files += 1
                file_path = os.path.join(root, file)
                ext = os.path.splitext(file)[1].lower()
                if ext:
                    languages.add(ext.replace('.', ''))
                structure_str += f"{indent}  {file}\n"
                try:
                    if ext in [".py", ".js", ".ts", ".java", ".cpp", ".c", ".go", ".rb", ".php", ".cs", ".html", ".css", ".json", ".md"]:
                        with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
                            loc = sum(1 for _ in f)
                            total_loc += loc
                except Exception:
                    pass

        return {
            "totalFiles": total_files,
            "totalLOC": total_loc,
            "languages": list(languages),
            "structure": structure_str
        }

class CodeAnalyzeView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request, *args, **kwargs):
        zip_file = request.FILES.get('zipfile')
        if not zip_file:
            return Response({'error': 'No ZIP file provided.'}, status=status.HTTP_400_BAD_REQUEST)

        code_stats = unzip_and_analyze_code(zip_file)
        if not code_stats or code_stats["totalFiles"] == 0:
            return Response({'error': 'No code files found in ZIP or failed to extract.'}, status=status.HTTP_400_BAD_REQUEST)

        prompt = f"""
        You are an expert codebase analyzer for a platform called DevLens. Analyze the following codebase summary and structure.
        Your response must be a valid JSON object and nothing else. Do not wrap it in markdown backticks.
        The JSON object should have this exact structure:
        {{
          "strengths": ["<a concise codebase strength>", "..."],
          "improvements": ["<a concise area for improvement>", "..."],
          "complexity": "<Low, Medium, High>",
          "recommendations": ["<actionable recommendation>", "..."]
        }}

        Codebase Summary:
        ---
        Total Files: {code_stats['totalFiles']}
        Total Lines of Code: {code_stats['totalLOC']}
        Languages: {', '.join(code_stats['languages'])}
        ---

        File Structure:
        ---
        {code_stats['structure']}
        ---
        """

        try:
            model = genai.GenerativeModel('gemini-1.5-flash')
            response = model.generate_content(prompt)
            analysis_json_str = response.text.strip().replace("```json", "").replace("```", "")
            analysis_data = json.loads(analysis_json_str)
            result = {
                "totalFiles": code_stats["totalFiles"],
                "totalLOC": code_stats["totalLOC"],
                "languages": code_stats["languages"],
                "structure": code_stats["structure"],
                **analysis_data
            }
            # Save result to database for the user
            CodeAnalysis.objects.create(
                user=request.user,
                filename=zip_file.name,
                total_files=code_stats["totalFiles"],
                total_loc=code_stats["totalLOC"],
                languages=code_stats["languages"],
                structure=code_stats["structure"],
                strengths=analysis_data.get("strengths", []),
                improvements=analysis_data.get("improvements", []),
                complexity=analysis_data.get("complexity", ""),
                recommendations=analysis_data.get("recommendations", []),
            )
            return Response(result)
        except json.JSONDecodeError:
            return Response({'error': 'AI returned an invalid JSON response.', 'raw_response': response.text}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        except Exception as e:
            return Response({'error': 'Failed to analyze codebase with AI.', 'details': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

