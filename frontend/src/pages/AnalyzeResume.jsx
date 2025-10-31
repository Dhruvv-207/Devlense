"use client"

import { useState } from "react"
import Card from "../components/Card"
import FileUploader from "../components/FileUploader"
import { Search, FileText, AlertCircle, CheckCircle, Star } from "lucide-react"

const AnalyzeResume = () => {
  const [uploadedFile, setUploadedFile] = useState(null)
  const [analysisResult, setAnalysisResult] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [error, setError] = useState(null)

  const handleFileSelect = (file) => {
    setUploadedFile(file)
    setAnalysisResult(null)
    setError(null)
  }

  const handleAnalyze = async () => {
    if (!uploadedFile) return
    setIsAnalyzing(true)
    setAnalysisResult(null)
    setError(null)
    const token  = localStorage.getItem('access_token')
    if (!token) {
      setError("You must be logged in to analyze a resume.")
      setIsAnalyzing(false)
      return
    }
    const formData = new FormData()
    formData.append('file', uploadedFile)
    try {
      const response = await fetch("http://localhost:8000/api/analyze-resume/", {
        method: "POST",
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      })
      const data = await response.json()
      if (response.ok) {
        setAnalysisResult(data)
      } else {
        setError(data.error || "An unknown error occurred during analysis.")
      }
    } catch (err) {
      setError("Network error. Could not connect to the server.")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const ScoreCircle = ({ score, label, color = "blue" }) => (
    <div className="text-center">
      <div className={`w-20 h-20 rounded-full border-4 border-blue-200 flex items-center justify-center mx-auto mb-2`}>
        <span className={`text-2xl font-bold text-blue-600`}>{score}</span>
      </div>
      <p className="text-sm text-gray-600">{label}</p>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-100 to-amber-50 text-gray-900 py-6 px-2 md:px-8 font-sans flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <div className="flex items-center space-x-3 mb-4 justify-center">
          <Search className="h-8 w-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-extrabold drop-shadow">Analyze Resume</h1>
            <p className="text-gray-600 text-base">Upload your resume for AI-powered analysis and insights with DevLens</p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-8 mb-8">
          <Card title="Upload Resume" className="flex-1">
            <FileUploader onFileSelect={handleFileSelect} acceptedTypes=".pdf,.doc,.docx" maxSize={10} />
            {uploadedFile && (
              <div className="mt-4">
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="w-full bg-gradient-to-r from-blue-600 to-amber-500 text-white font-bold py-3 px-4 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center text-lg"
                >
                  {isAnalyzing ? "Analyzing..." : "Analyze Resume"}
                </button>
              </div>
            )}
          </Card>
          <Card title="Analysis Tips" className="flex-1">
            <div className="flex flex-col gap-2 text-sm text-gray-600">
              <div className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 font-medium text-center">
                Upload PDF or Word documents for best results
              </div>
              <div className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 font-medium text-center">
                Ensure text is selectable (not scanned images)
              </div>
              <div className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 font-medium text-center">
                Include complete work history and skills
              </div>
              <div className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 font-medium text-center">
                Analysis covers ATS compatibility and readability
              </div>
            </div>
          </Card>
        </div>
        <div className="w-full">
          {isAnalyzing && (
            <Card title="Analyzing Your Resume...">
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Our AI is analyzing your resume...</p>
                <p className="text-sm text-gray-500 mt-2">This may take a few moments</p>
              </div>
            </Card>
          )}
          {error && (
            <Card title="Analysis Failed">
              <div className="text-center py-4">
                <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <p className="text-red-600 font-semibold">{error}</p>
              </div>
            </Card>
          )}
          {analysisResult && (
            <div className="space-y-6">
              <Card title="Analysis Results">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                  <ScoreCircle score={analysisResult.overallScore} label="Overall Score" color="blue" />
                  <ScoreCircle score={analysisResult.atsScore} label="ATS Score" color="green" />
                  <ScoreCircle score={analysisResult.readabilityScore} label="Readability" color="purple" />
                  <ScoreCircle score={analysisResult.keywordDensity} label="Keywords" color="orange" />
                </div>
              </Card>
              <Card title="Strengths">
                <div className="flex flex-wrap gap-2 justify-center">
                  {analysisResult.strengths.map((strength, index) => (
                    <span key={index} className="px-3 py-1 rounded-xl bg-green-100 text-green-700 text-sm font-medium">
                      {strength}
                    </span>
                  ))}
                </div>
              </Card>
              <Card title="Areas for Improvement">
                <div className="flex flex-wrap gap-2 justify-center">
                  {analysisResult.improvements.map((improvement, index) => (
                    <span key={index} className="px-3 py-1 rounded-xl bg-amber-100 text-amber-700 text-sm font-medium">
                      {improvement}
                    </span>
                  ))}
                </div>
              </Card>
              <Card title="Skills Found">
                <div className="flex flex-wrap gap-2 justify-center">
                  {analysisResult.skillsFound.map((skill, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                    >
                      <Star className="h-3 w-3 mr-1" />
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            </div>
          )}
          {!uploadedFile && !isAnalyzing && !analysisResult && !error && (
            <Card title="Ready to Analyze">
              <div className="text-center py-12">
                <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium">Upload Your Resume</h3>
                <p className="text-gray-600">
                  Upload your resume to get detailed AI-powered analysis and improvement suggestions with DevLens
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default AnalyzeResume
