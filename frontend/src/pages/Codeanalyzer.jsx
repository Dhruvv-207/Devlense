"use client"

import { useState } from "react"
import Card from "../components/Card"
import FileUploader from "../components/FileUploader"
import { FileArchive, Code, AlertCircle, BarChart3 } from "lucide-react"

const Codeanalyzer = () => {
  const [uploadedZip, setUploadedZip] = useState(null)
  const [analysisResult, setAnalysisResult] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [error, setError] = useState(null)

  const handleFileSelect = (file) => {
    setUploadedZip(file)
    setAnalysisResult(null)
    setError(null)
  }

  const handleAnalyze = async () => {
    if (!uploadedZip) return
    setIsAnalyzing(true)
    setAnalysisResult(null)
    setError(null)
    const token = localStorage.getItem('access_token')
    if (!token) {
      setError("You must be logged in to analyze code.")
      setIsAnalyzing(false)
      return
    }
    const formData = new FormData()
    formData.append('zipfile', uploadedZip)
    try {
      const response = await fetch("http://localhost:8000/api/analyze-code/", {
        method: "POST",
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      })
      if (!response.ok) {
        const data = await response.json().catch(() => null)
        setError(
          (data && data.error)
            ? `Analysis Failed: ${data.error}${data.details ? " (" + data.details + ")" : ""}`
            : "Server error. Please try again later."
        )
        setIsAnalyzing(false)
        return
      }
      const data = await response.json()
      setAnalysisResult(data)
    } catch (err) {
      setError("Network error. Could not connect to the server.")
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-100 to-amber-50 text-gray-900 py-6 px-2 md:px-8 font-sans flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <div className="flex items-center space-x-3 mb-4 justify-center">
          <FileArchive className="h-8 w-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-extrabold drop-shadow">Code Analyzer</h1>
            <p className="text-gray-600 text-base">Upload a ZIP file containing your codebase for AI-powered structure and quality analysis with DevLens</p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-8 mb-8">
          <Card title="Upload ZIP File" className="flex-1">
            <FileUploader onFileSelect={handleFileSelect} acceptedTypes=".zip" maxSize={100} />
            {uploadedZip && (
              <div className="mt-4">
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="w-full bg-gradient-to-r from-blue-600 to-amber-500 text-white font-bold py-3 px-4 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center text-lg"
                >
                  {isAnalyzing ? "Analyzing..." : "Analyze Code"}
                </button>
              </div>
            )}
          </Card>
          <Card title="Analysis Tips" className="flex-1">
            <div className="flex flex-col gap-2 text-sm text-gray-600">
              <div className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 font-medium text-center">
                Upload a ZIP file containing your source code.
              </div>
              <div className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 font-medium text-center">
                Supported formats: py, js, ts, java, cpp, c, go, rb, php, cs, html, css, json, md, etc.
              </div>
              <div className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 font-medium text-center">
                The AI will analyze code structure, file organization, and lines of code.
              </div>
              <div className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 font-medium text-center">
                Large codebases may take longer to process. Max size: 100MB.
              </div>
            </div>
          </Card>
        </div>
        <div className="w-full">
          {isAnalyzing && (
            <Card title="Analyzing Your Codebase...">
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Our AI is analyzing your code structure and quality...</p>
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
              <Card title="Summary">
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="w-16 h-16 rounded-full border-4 border-blue-200 flex items-center justify-center mx-auto mb-2">
                      <span className="text-xl font-bold text-blue-600">{analysisResult.totalFiles}</span>
                    </div>
                    <p className="text-sm text-gray-600">Files</p>
                  </div>
                  <div>
                    <div className="w-16 h-16 rounded-full border-4 border-blue-200 flex items-center justify-center mx-auto mb-2">
                      <span className="text-xl font-bold text-blue-600">{analysisResult.totalLOC}</span>
                    </div>
                    <p className="text-sm text-gray-600">Lines of Code</p>
                  </div>
                  <div>
                    <div className="w-16 h-16 rounded-full border-4 border-blue-200 flex items-center justify-center mx-auto mb-2">
                      <BarChart3 className="h-6 w-6 text-blue-600" />
                    </div>
                    <p className="text-sm text-gray-600">Complexity</p>
                    <div className="text-base font-bold text-blue-600 mt-2">{analysisResult.complexity}</div>
                  </div>
                </div>
              </Card>
              <Card title="Languages Used">
                <div className="flex flex-wrap gap-2 justify-center">
                  {analysisResult.languages && analysisResult.languages.length > 0 ? (
                    analysisResult.languages.map((lang, idx) => (
                      <span
                        key={idx}
                        className="inline-block px-3 py-1 rounded-xl bg-blue-100 text-blue-700 font-semibold text-sm shadow"
                      >
                        {lang.toUpperCase()}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500">No languages detected</span>
                  )}
                </div>
              </Card>
              <Card title="Strengths">
                <div className="flex flex-wrap gap-2 justify-center">
                  {analysisResult.strengths && analysisResult.strengths.map((strength, index) => (
                    <span key={index} className="px-3 py-1 rounded-xl bg-green-100 text-green-700 text-sm font-medium">
                      {strength}
                    </span>
                  ))}
                </div>
              </Card>
              <Card title="Areas for Improvement">
                <div className="flex flex-wrap gap-2 justify-center">
                  {analysisResult.improvements && analysisResult.improvements.map((improvement, index) => (
                    <span key={index} className="px-3 py-1 rounded-xl bg-amber-100 text-amber-700 text-sm font-medium">
                      {improvement}
                    </span>
                  ))}
                </div>
              </Card>
              <Card title="Recommendations">
                <div className="flex flex-wrap gap-2 justify-center">
                  {analysisResult.recommendations && analysisResult.recommendations.map((rec, index) => (
                    <span key={index} className="px-3 py-1 rounded-xl bg-blue-50 text-blue-700 text-sm font-medium">
                      {rec}
                    </span>
                  ))}
                </div>
              </Card>
              <Card title="YouTube Playlists for Skill Improvement">
                <div className="flex flex-wrap gap-2 justify-center">
                  {analysisResult.improvements && analysisResult.improvements.length > 0 &&
                    analysisResult.improvements.map((skill, idx) => {
                      const ytPlaylists = {
                        "testing": {
                          title: "Software Testing Tutorials",
                          url: "https://www.youtube.com/watch?v=T3q6QcCQZQg&list=PL9ooVrP1hQOHYamtWSSlt5jF52WvP0cHl"
                        },
                        "react": {
                          title: "React JS Crash Course",
                          url: "https://www.youtube.com/playlist?list=PL4cUxeGkcC9gcy9lrvMJ75z9maRw4byYp"
                        },
                        "python": {
                          title: "Python Programming Tutorials",
                          url: "https://www.youtube.com/playlist?list=PL-osiE80TeTt2d9bfVyTiXJA-UTHn6WwU"
                        },
                        "docker": {
                          title: "Docker for Beginners",
                          url: "https://www.youtube.com/playlist?list=PLy7NrYWoggjziYQIDorlXjTvvwweTYoNC"
                        },
                        "git": {
                          title: "Git & GitHub Tutorials",
                          url: "https://www.youtube.com/watch?v=Ez8F0nW6S-w&t=1s"
                        }
                      }
                      const key = Object.keys(ytPlaylists).find(k => skill.toLowerCase().includes(k))
                      if (key) {
                        return (
                          <a
                            key={idx}
                            href={ytPlaylists[key].url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-2 rounded-xl bg-blue-100 hover:bg-blue-200 text-blue-700 font-semibold shadow transition text-center"
                          >
                            {ytPlaylists[key].title}
                          </a>
                        )
                      }
                      return null
                    })
                  }
                </div>
              </Card>
              <Card title="File Structure">
                <div className="bg-blue-50 rounded-xl p-4 text-left text-sm font-mono overflow-auto max-h-64">
                  <pre>{analysisResult.structure}</pre>
                </div>
              </Card>
            </div>
          )}
          {!uploadedZip && !isAnalyzing && !analysisResult && !error && (
            <Card title="Ready to Analyze">
              <div className="text-center py-12">
                <Code className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium">Upload Your Codebase</h3>
                <p className="text-gray-600">
                  Upload a ZIP file containing your codebase to get AI-powered analysis and improvement suggestions with DevLens
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default Codeanalyzer
