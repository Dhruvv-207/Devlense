import { Link } from "react-router-dom"
import {
  FileText,
  Briefcase,
  Target,
  Zap,
  ArrowRight,
  Code,
} from "lucide-react"

const Dashboard = ({ userName = "User" }) => {
  const quickActions = [
    {
      title: "Code Analyzer",
      description: "Upload codebase ZIP for AI code analysis",
      icon: Code,
      color: "bg-amber-500",
      hoverColor: "hover:bg-blue-600",
      link: "/code-analyzer",
    },
    {
      title: "Analyze Resume",
      description: "Upload and get AI-powered insights",
      icon: FileText,
      color: "bg-blue-600",
      hoverColor: "hover:bg-amber-500",
      link: "/analyze-resume",
    },
    {
      title: "Find Jobs",
      description: "Match with relevant opportunities",
      icon: Briefcase,
      color: "bg-green-500",
      hoverColor: "hover:bg-amber-500",
      link: "/match-jobs",
    },
    {
      title: "Predict Success",
      description: "Check your selection chances",
      icon: Target,
      color: "bg-purple-500",
      hoverColor: "hover:bg-amber-500",
      link: "/predict-selection",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-100 to-amber-50 px-4 py-6 space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-amber-500 rounded-2xl p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold mb-3 drop-shadow">Welcome back, {userName}! 👋</h1>
              <p className="text-xl text-blue-100 mb-6">
                Ready to boost your career? Let's analyze your codebase, resume or find your perfect job match with DevLens.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/code-analyzer"
                  className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/30 transition-all duration-200 flex items-center"
                >
                  <Code className="w-5 h-5 mr-2" />
                  Quick Code Analysis
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white/90 rounded-2xl shadow-xl p-10 border border-blue-100 backdrop-blur-md">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Quick Actions</h2>
          <div className="text-sm text-gray-500">Choose your next step</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {quickActions.map((action, index) => {
            const Icon = action.icon
            return (
              <Link
                key={index}
                to={action.link}
                className="group relative p-8 border-2 border-dashed border-blue-100 rounded-2xl hover:border-transparent hover:shadow-xl transition-all duration-300 bg-white/80 hover:bg-blue-50"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-amber-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative">
                  <div
                    className={`${action.color} ${action.hoverColor} p-4 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block shadow-lg`}
                  >
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">{action.title}</h3>
                  <p className="text-gray-600 mb-4">{action.description}</p>
                  <div className="flex items-center text-blue-600 font-medium group-hover:text-amber-500 transition-colors">
                    <span>Get started</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
