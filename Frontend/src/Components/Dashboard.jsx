import React, { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios';

function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user'))
  const navigate = useNavigate();
  const [stats, setStats] = useState({})

  const logout = () => {
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload();
  }

  useEffect(() => {
    if (user) {
      axios.get(`http://127.0.0.1:8000/api/dashboard-stats/${user.id}`)
        .then(res => {
          setStats(res.data);
        })
        .catch(err => console.log(err)
        );
    }
  }, [])

  useEffect(() => {
    if (user?.role === 'employer') {
      axios.get(`http://127.0.0.1:8000/api/dashboard-stats/${user.id}`)
        .then(res => {
          setStats(res.data);
        })
        .catch(err => console.log(err));
    }
  }, []);



  return (
    <div className="min-h-screen bg-gray-100 p-6 mt-20">

      <div className="bg-white p-6 rounded-2xl shadow-md mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">

          <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl font-bold shadow">
            {user?.name?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Welcome, {user?.name}
            </h2>
            <p className="text-gray-500">{user?.email}</p>
            <p className="text-sm text-gray-400 capitalize mb-4 font-bold">
              Role: {user?.role}
            </p>

            <Link
              to="/profile"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Profile
            </Link>
          </div>



        </div>
        <div className="flex gap-3">

          {user?.role === 'employer' && (
            <Link
              to="/createJob"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Create Post Job
            </Link>
          )}

          <button
            onClick={logout}
            className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>

        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">

        {user?.role === 'seeker' && (
          <>
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow">
              <h3 className="text-lg">Applied Jobs</h3>
              <p className="text-3xl font-bold mt-2">{stats.applied_jobs}</p>
            </div>

            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-xl shadow">
              <h3 className="text-lg">Saved Jobs</h3>
              <p className="text-3xl font-bold mt-2">5</p>
            </div>

            <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow">
              <h3 className="text-lg">Interviews</h3>
              <p className="text-3xl font-bold mt-2">2</p>
            </div>
          </>
        )}

        {user?.role === 'employer' && (
          <>
            <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white p-6 rounded-xl shadow">
              <h3 className="text-lg">Jobs Posted</h3>
              <p className="text-3xl font-bold mt-2">{stats.jobs_posted}</p>
            </div>

            <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white p-6 rounded-xl shadow">
              <h3 className="text-lg">Application Received</h3>
              <p className="text-3xl font-bold mt-2">{stats.applications_received}</p>
            </div>

            <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white p-6 rounded-xl shadow">
              <h3 className="text-lg">Active Jobs</h3>
              <p className="text-3xl font-bold mt-2">{stats.jobs_posted}</p>
            </div>
          </>
        )}

      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
        <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>

        <div className="flex gap-4 flex-wrap">

          {user?.role === 'seeker' && (
            <>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Browse Jobs
              </button>

              <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                Update Profile
              </button>

              <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600">
                Upload Resume
              </button>
            </>
          )}

          {user?.role === 'employer' && (
            <>
              <Link to="/createJob" className="bg-blue-600 text-white px-4 py-2 rounded-lg">
                Post New Job
              </Link>

              <button className="bg-purple-600 text-white px-4 py-2 rounded-lg">
                View Applicants
              </button>
            </>
          )}

        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>

        <ul className="space-y-3 text-gray-600 text-sm">

          {user?.role === 'seeker' && (
            <>
              <li>✔ Applied for Frontend Developer</li>
              <li>✔ Saved Backend Developer job</li>
            </>
          )}

          {user?.role === 'employer' && (
            <>
              <li>✔ Posted new job</li>
              <li>✔ Received 3 new applications</li>
            </>
          )}

        </ul>
      </div>

    </div>
  )
}

export default Dashboard