import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../Context/AuthContext'

function Navbar() {

  const { user, setUser } = useContext(AuthContext)

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">

        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="p-2 rounded-xl shadow-md group-hover:scale-110 transition">
            <img
              src="https://flowbite.com/docs/images/logo.svg"
              className="h-6"
              alt="logo"
            />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            JobPortal
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <Link to='/dashboard' className="relative hover:text-blue-600 transition group">
            Dashboard
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 transition-all group-hover:w-full"></span>
          </Link>
          <Link to="/jobs" className="relative hover:text-blue-600 transition group">
            Jobs
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 transition-all group-hover:w-full"></span>
          </Link>
          <Link to='/company' className="relative hover:text-blue-600 transition group">
            Companies
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 transition-all group-hover:w-full"></span>
          </Link>
        </div>

        <div className="flex items-center gap-4">

          {!user && (
            <Link to="/login" className="text-blue-600 font-semibold hover:text-blue-700 transition">
              Login
            </Link>
          )}

          {user && (
            <button
              onClick={() => {
                localStorage.removeItem('user')
                {window.location.reload}
                setUser(null)
              }}
              className="px-4 py-2 rounded-lg bg-red-50 text-red-500 font-semibold hover:bg-red-100 transition"
            >
              Logout
            </button>
          )}

          {!user && (
            <Link to="/register" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2 rounded-xl shadow-md hover:scale-105 hover:shadow-lg transition">
              Register
            </Link>
          )}

        </div>

      </nav>
    </header>
  )
}

export default Navbar