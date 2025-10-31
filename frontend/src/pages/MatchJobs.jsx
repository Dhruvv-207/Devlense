"use client"

import { useState } from "react"
import Card from "../components/Card"
import FileUploader from "../components/FileUploader"
import { Briefcase, MapPin, Clock, ExternalLink, Star, AlertCircle } from "lucide-react"

const MatchJobs = () => {
  const [uploadedFile, setUploadedFile] = useState(null)
  const [jobMatches, setJobMatches] = useState(null)
  const [isMatching, setIsMatching] = useState(false)
  const [error, setError] = useState(null);

  const handleFileSelect = (file) => {
    setUploadedFile(file)
    setJobMatches(null)
    setError(null);
  }

  const handleFindJobs = async () => {
    if (!uploadedFile) return

    setIsMatching(true)
    setJobMatches(null);
    setError(null);

    const token = localStorage.getItem('access_token');
    if (!token) {
        setError("You must be logged in to match jobs.");
        setIsMatching(false);
        return;
    }

    const formData = new FormData();
    formData.append('file', uploadedFile);

    try {
        const response = await fetch("http://localhost:8000/api/match-jobs/", {
            method: "POST",
            headers: {
                'Authorization': `Bearer ${token}`,
            },
            body: formData,
        });

        const data = await response.json();

        if (response.ok) {
            setJobMatches(data);
        } else {
            setError(data.error || "An unknown error occurred while matching jobs.");
        }
    } catch (err) {
        setError("Network error. Could not connect to the server.");
    } finally {
        setIsMatching(false)
    }
  }

  const getMatchColor = (score) => {
    if (score >= 90) return "text-green-600 bg-green-100"
    if (score >= 80) return "text-blue-600 bg-blue-100"
    if (score >= 70) return "text-yellow-600 bg-yellow-100"
    return "text-red-600 bg-red-100"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-100 to-amber-50 py-6 px-2 md:px-8 font-sans flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <div className="flex items-center space-x-3 mb-4 justify-center">
          <Briefcase className="h-8 w-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-extrabold drop-shadow">Match Jobs</h1>
            <p className="text-gray-600 text-base">Find job opportunities that match your skills and experience with DevLens</p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-8 mb-8">
          <Card title="Upload Resume" className="flex-1">
            <FileUploader onFileSelect={handleFileSelect} acceptedTypes=".pdf,.doc,.docx" maxSize={10} />
            {uploadedFile && (
              <div className="mt-4">
                <button
                  onClick={handleFindJobs}
                  disabled={isMatching}
                  className="w-full bg-gradient-to-r from-blue-600 to-amber-500 text-white font-bold py-3 px-4 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center text-lg"
                >
                  {isMatching ? "Finding Jobs..." : "Find Matching Jobs"}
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
                Analysis covers job matching and relevance
              </div>
            </div>
          </Card>
        </div>
        <div className="w-full">
          {isMatching && (
            <Card title="Finding Your Perfect Matches...">
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Analyzing your resume and matching with jobs...</p>
                <p className="text-sm text-gray-500 mt-2">This may take a few moments</p>
              </div>
            </Card>
          )}
          {error && (
            <Card title="Matching Failed">
              <div className="text-center py-4">
                <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <p className="text-red-600 font-semibold">{error}</p>
              </div>
            </Card>
          )}
          {jobMatches && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">{jobMatches.length} Jobs Found</h2>
              </div>
              {jobMatches.map((job) => (
                <Card key={job.id} className="hover:shadow-xl transition-shadow duration-200 text-left">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getMatchColor(job.matchScore)}`}>
                          {job.matchScore}% Match
                        </span>
                      </div>
                      <p className="text-lg text-gray-700 font-medium mb-2">{job.company}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {job.location}
                        </div>
                        <div className="flex items-center">{job.salary}</div>
                        <div className="flex items-center">
                          <Briefcase className="h-4 w-4 mr-1" />
                          {job.type}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {job.posted}
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4 line-clamp-2">{job.description}</p>
                  <div className="mb-4">
                    <h4 className="text-sm font-bold text-gray-900 mb-2">Required Skills:</h4>
                    <div className="flex flex-wrap gap-2">
                      {job.requirements.map((skill, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-100 text-blue-700"
                        >
                          <Star className="h-3 w-3 mr-1" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex space-x-3">
                      <button className="bg-gradient-to-r from-blue-600 to-amber-500 text-white font-bold px-4 py-2 rounded-xl flex items-center space-x-2 hover:scale-105 transition-all">
                        <ExternalLink className="h-4 w-4" />
                        <span>Apply Now</span>
                      </button>
                      <button className="bg-blue-50 text-blue-700 font-semibold px-4 py-2 rounded-xl hover:bg-blue-100 transition-all">Save Job</button>
                    </div>
                    <button className="text-blue-600 hover:text-amber-500 text-sm font-bold">
                      View Details
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          )}
          {!uploadedFile && !isMatching && !jobMatches && !error && (
            <Card title="Ready to Find Jobs">
              <div className="text-center py-12">
                <Briefcase className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium">Upload Your Resume</h3>
                <p className="text-gray-600">
                  Upload your resume to find job opportunities that match your skills and experience with DevLens
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default MatchJobs
