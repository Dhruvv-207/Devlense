"use client"

import { Link, useLocation } from "react-router-dom"
import {
  X,
  Home,
  Code,
  Search,
  Briefcase,
  Target,
} from "lucide-react"

const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation()

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: Home },
    { name: "Code Analyzer", path: "/code-analyzer", icon: Code },
    { name: "Analyze Resume", path: "/analyze-resume", icon: Search },
    { name: "Match Jobs", path: "/match-jobs", icon: Briefcase },
    { name: "Predict Selection", path: "/predict-selection", icon: Target },
  ]

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl rounded-r-2xl transform transition-transform duration-300 ease-in-out
          md:relative md:translate-x-0 md:shadow-none md:border-r md:border-blue-100
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-blue-100 md:hidden bg-white rounded-tr-2xl">
          <span className="text-xl font-extrabold bg-gradient-to-r from-blue-600 to-amber-500 bg-clip-text text-transparent tracking-wide drop-shadow">DevLens</span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-md text-blue-600 hover:text-amber-500 hover:bg-blue-50 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="mt-6 px-4">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path

              return (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`
                      flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-200
                      ${
                        isActive
                          ? "bg-gradient-to-r from-blue-600 to-amber-500 text-white shadow-lg"
                          : "text-blue-700 hover:bg-blue-50 hover:text-amber-500"
                      }
                    `}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    {item.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </>
  )
}

export default Sidebar
