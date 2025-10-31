"use client"

import { useState } from "react"
import Card from "../components/Card"
import FileUploader from "../components/FileUploader"
import { Target, TrendingUp, AlertTriangle, BarChart3 } from "lucide-react"

const PredictSelection = () => {
  const [uploadedResume, setUploadedResume] = useState(null)
  const [jobDescription, setJobDescription] = useState("")
  const [prediction, setPrediction] = useState(null)
  const [isPredicting, setIsPredicting] = useState(false)
  const [error, setError] = useState(null);

  const handleResumeSelect = (file) => {
    setUploadedResume(file)
    setPrediction(null)
    setError(null);
  }

  const handlePredict = async () => {
    if (!uploadedResume || !jobDescription.trim()) return
    setIsPredicting(true)
    setPrediction(null);
    setError(null);
    const token = localStorage.getItem('access_token');
    if (!token) {
        setError("You must be logged in to predict selection chances.");
        setIsPredicting(false);
        return;
    }
    const formData = new FormData();
    formData.append('file', uploadedResume);
    formData.append('jobDescription', jobDescription);
    try {
        const response = await fetch("http://localhost:8000/api/predict-selection/", {
            method: "POST",
            headers: {
                'Authorization': `Bearer ${token}`,
            },
            body: formData,
        });
        const data = await response.json();
        if (response.ok) {
            setPrediction(data);
        } else {
            setError(data.error || "An unknown error occurred during prediction.");
        }
    } catch (err) {
        setError("Network error. Could not connect to the server.");
    } finally {
        setIsPredicting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-100 to-amber-50 py-6 px-2 md:px-8 font-sans flex flex-col items-center text-gray-900">
      <div className="w-full max-w-4xl">
        <div className="flex items-center space-x-3 mb-4 justify-center">
          <Target className="h-8 w-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-extrabold drop-shadow">Predict Selection</h1>
            <p className="text-gray-600 text-base">Analyze your chances of getting selected for a specific job with DevLens</p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-8 mb-8">
          <Card title="Upload Resume" className="flex-1">
            <FileUploader onFileSelect={handleResumeSelect} acceptedTypes=".pdf,.doc,.docx" maxSize={10} />
          </Card>
          <Card title="Paste Job Description" className="flex-1">
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="w-full p-4 border border-blue-100 rounded-xl text-gray-900 bg-blue-50 h-40 resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Paste the entire job description here..."
            />
            {uploadedResume && jobDescription.trim() && (
              <div className="mt-4">
                <button
                  onClick={handlePredict}
                  disabled={isPredicting}
                  className="w-full bg-gradient-to-r from-blue-600 to-amber-500 text-white font-bold py-3 px-4 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-50 text-lg disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
                >
                  {isPredicting ? "Analyzing..." : "Predict Selection Chances"}
                </button>
              </div>
            )}
          </Card>
        </div>
        <div className="w-full">
          {isPredicting && (
            <Card title="Analyzing Your Selection Chances...">
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Analyzing your resume against job requirements...</p>
                <p className="text-sm text-gray-500 mt-2">This may take a few moments</p>
              </div>
            </Card>
          )}
          {error && (
            <Card title="Prediction Failed">
              <div className="text-center py-4">
                <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <p className="text-red-600 font-semibold">{error}</p>
              </div>
            </Card>
          )}
          {prediction && (
            <div className="space-y-6">
              <Card title="Match Score">
                <div className="text-center">
                  <div className="w-32 h-32 rounded-full border-8 border-blue-200 flex items-center justify-center mx-auto mb-2">
                    <span className="text-4xl font-bold text-blue-600">{prediction.overallScore}%</span>
                  </div>
                  <p className="text-lg font-medium text-gray-600 mb-2">Likelihood: <span className="font-bold text-blue-700">{prediction.likelihood}</span></p>
                </div>
              </Card>
              <Card title="Factors">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                  <div>
                    <div className="w-16 h-16 rounded-full border-4 border-blue-200 flex items-center justify-center mx-auto mb-2">
                      <BarChart3 className="h-6 w-6 text-blue-600" />
                    </div>
                    <p className="text-sm text-gray-600">Skills Match</p>
                    <div className="text-base font-bold text-blue-600 mt-2">{prediction.factors.skillsMatch}%</div>
                  </div>
                  <div>
                    <div className="w-16 h-16 rounded-full border-4 border-blue-200 flex items-center justify-center mx-auto mb-2">
                      <BarChart3 className="h-6 w-6 text-blue-600" />
                    </div>
                    <p className="text-sm text-gray-600">Experience Match</p>
                    <div className="text-base font-bold text-blue-600 mt-2">{prediction.factors.experienceMatch}%</div>
                  </div>
                  <div>
                    <div className="w-16 h-16 rounded-full border-4 border-blue-200 flex items-center justify-center mx-auto mb-2">
                      <BarChart3 className="h-6 w-6 text-blue-600" />
                    </div>
                    <p className="text-sm text-gray-600">Education Match</p>
                    <div className="text-base font-bold text-blue-600 mt-2">{prediction.factors.educationMatch}%</div>
                  </div>
                  <div>
                    <div className="w-16 h-16 rounded-full border-4 border-blue-200 flex items-center justify-center mx-auto mb-2">
                      <BarChart3 className="h-6 w-6 text-blue-600" />
                    </div>
                    <p className="text-sm text-gray-600">Keyword Match</p>
                    <div className="text-base font-bold text-blue-600 mt-2">{prediction.factors.keywordMatch}%</div>
                  </div>
                </div>
              </Card>
              <Card title="Strengths">
                <div className="flex flex-wrap gap-2 justify-center">
                  {prediction.strengths.map((strength, index) => (
                    <span key={index} className="px-3 py-1 rounded-xl bg-green-100 text-green-700 text-sm font-medium">
                      {strength}
                    </span>
                  ))}
                </div>
              </Card>
              <Card title="Areas to Address">
                <div className="flex flex-wrap gap-2 justify-center">
                  {prediction.gaps.map((gap, index) => (
                    <span key={index} className="px-3 py-1 rounded-xl bg-amber-100 text-amber-700 text-sm font-medium">
                      {gap}
                    </span>
                  ))}
                </div>
              </Card>
              <Card title="Recommendations">
                <div className="flex flex-wrap gap-2 justify-center">
                  {prediction.recommendations.map((rec, index) => (
                    <span key={index} className="px-3 py-1 rounded-xl bg-blue-50 text-blue-700 text-sm font-medium">
                      {rec}
                    </span>
                  ))}
                </div>
              </Card>
              <Card title="Competitor Analysis">
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <div className="w-16 h-16 rounded-full border-4 border-blue-200 flex items-center justify-center mx-auto mb-2">
                      <TrendingUp className="h-6 w-6 text-blue-600" />
                    </div>
                    <p className="text-sm text-gray-600">Better Than</p>
                    <div className="text-base font-bold text-blue-600 mt-2">{prediction.competitorAnalysis.betterThan}%</div>
                  </div>
                  <div>
                    <div className="w-16 h-16 rounded-full border-4 border-blue-200 flex items-center justify-center mx-auto mb-2">
                      <TrendingUp className="h-6 w-6 text-blue-600" />
                    </div>
                    <p className="text-sm text-gray-600">Market Avg. Score</p>
                    <div className="text-base font-bold text-blue-600 mt-2">{prediction.competitorAnalysis.averageScore}%</div>
                  </div>
                </div>
              </Card>
            </div>
          )}
          {!uploadedResume && !jobDescription && !isPredicting && !prediction && !error && (
            <Card title="Ready to Predict">
              <div className="text-center py-12">
                <Target className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Upload Resume & Job Description</h3>
                <p className="text-gray-600">
                  Upload your resume and paste a job description to see your match score with DevLens.
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default PredictSelection