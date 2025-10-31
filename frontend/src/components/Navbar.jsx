"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Menu, User, LogOut } from "lucide-react"
import { useAuth } from "../context/AuthContext"

const Navbar = ({ setSidebarOpen }) => {
  const { isAuthenticated, logout } = useAuth()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <nav className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-blue-100 rounded-b-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {isAuthenticated && (
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden p-2 rounded-xl text-blue-600 hover:text-amber-500 hover:bg-blue-50 transition-colors"
              >
                <Menu className="h-6 w-6" />
              </button>
            )}
            <Link to="/" className="flex items-center">
              <span className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-amber-500 bg-clip-text text-transparent tracking-wide drop-shadow ml-2">
                DevLens
              </span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-2 text-blue-700 hover:text-amber-500 p-2 rounded-xl hover:bg-blue-50 transition-colors"
                >
                  <User className="h-5 w-5" />
                  <span className="hidden sm:block">Profile</span>
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg py-1 z-50 border border-blue-100">
                    <button
                      onClick={handleLogout}
                      className="flex items-center px-4 py-2 text-sm text-blue-700 hover:bg-blue-50 hover:text-amber-500 w-full text-left rounded-xl transition-colors"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-blue-700 hover:text-amber-500 font-semibold px-4 py-2 rounded-xl hover:bg-blue-50 transition-colors">
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-gradient-to-r from-blue-600 to-amber-500 text-white px-6 py-2 rounded-xl font-semibold shadow-md hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
