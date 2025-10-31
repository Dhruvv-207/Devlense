"use client"

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { useState } from "react"
import { AuthProvider, useAuth } from "./context/AuthContext"
import Landing from "./pages/Landing"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Dashboard from "./pages/Dashboard"
import AnalyzeResume from "./pages/AnalyzeResume"
import MatchJobs from "./pages/MatchJobs"
import PredictSelection from "./pages/PredictSelection"
import Codeanalyzer from "./pages/Codeanalyzer"
import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"

function AppContent() {
  const { isAuthenticated, userName, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const ProtectedRoute = ({ children }) => {
    if (loading) {
      return (
        <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-50 to-purple-100">
          <div className="p-8 bg-white rounded-2xl shadow-lg text-lg font-semibold text-blue-700 animate-pulse">
            Loading DevLens...
          </div>
        </div>
      );
    }
    return isAuthenticated ? children : <Navigate to="/login" />
  }

  const DashboardLayout = ({ children }) => (
    <div className="flex h-screen bg-gradient-to-br from-blue-50 to-purple-100">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 flex justify-center items-start">
          <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl p-8 mt-4 mb-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )

  return (
    <Router>
      <div className="App min-h-screen bg-gradient-to-br from-blue-50 to-purple-100">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Dashboard userName={userName} />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/analyze-resume"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <AnalyzeResume />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/match-jobs"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <MatchJobs />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/predict-selection"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <PredictSelection />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/code-analyzer"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Codeanalyzer />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
