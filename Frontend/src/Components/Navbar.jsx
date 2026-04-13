import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

function Navbar() {

  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);


  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">

        <div className="flex items-center gap-2">
          <img
            src="https://flowbite.com/docs/images/logo.svg"
            className="h-8"
            alt="logo"
          />
          <h1 className="text-xl font-bold text-gray-800">
            JobPortal
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <Link to='/dashboard' className="hover:text-blue-600 transition">Dashboard</Link>
          <Link to="/jobs" className="hover:text-blue-600 transition">Jobs</Link>
          <Link to='/company' className="hover:text-blue-600 transition">Companies</Link>
        </div>


        <div className="flex items-center gap-4">

          {!user && (
            <Link to="/login" className="text-blue-600 font-medium hover:underline">
              Login
            </Link>
          )}

          {user && (
            <button
              onClick={() => {
                localStorage.removeItem('user');
                setUser(null);
              }}
              className="text-red-500 font-medium"
            >
              Logout
            </button>
          )}

          {!user && (
            <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Register
            </Link>

          )}
        </div>

      </nav>
    </header>
  )
}

export default Navbar