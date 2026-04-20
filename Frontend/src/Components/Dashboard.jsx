import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../Context/AuthContext'
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

import { Bar, Pie } from 'react-chartjs-2';

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  Tooltip,
  Legend
);

function Dashboard() {

  const { user, logout } = useContext(AuthContext)

  const navigate = useNavigate()
  const [stats, setStats] = useState({})
  const [showModal, setShowModal] = useState(false)
  const [apps, setApps] = useState([])
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [statusType, setStatusType] = useState('');
  const filteredApps = apps.filter(app => app.status === statusType);

  const handleLogout = () => {
    logout()
    navigate('/login')
  }


  useEffect(() => {
    if (user) {
      axios.get(`http://127.0.0.1:8000/api/dashboard-stats/${user.id}`)
        .then(res => {
          setStats(res.data)
        })
        .catch(err => console.log(err))
    }
  }, [user])

  const handleOpen = () => {
    setShowModal(true)
    axios.get(`http://127.0.0.1:8000/api/job-apply-user/${user.id}`)
      .then(res => {
        setApps(res.data)
      })
      .catch(err => console.log(err))
  }

  const handleStatus = (id, status) => {
    axios.post('http://127.0.0.1:8000/api/update-status',
      { id: id, status: status })
      .then(() => {
        setApps(prev => prev.map(app => app.id === id ? { ...app, status } : app))
      })
      .catch(err => console.log(err))
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100 p-6 mt-20">

        <div className="bg-white/80 backdrop-blur-xl border border-gray-200 p-6 rounded-3xl shadow-xl mb-8 flex flex-col md:flex-row justify-between items-center gap-6">

          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
              {user?.name?.charAt(0).toUpperCase()}
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                Welcome, {user?.name}
              </h2>
              <p className="text-gray-500">{user?.email}</p>
              <span className="inline-block mt-1 text-xs bg-gray-200 px-3 py-1 rounded-full capitalize font-semibold">
                {user?.role}
              </span>

              <div className="mt-3">
                <Link
                  to="/profile"
                  className="text-sm bg-blue-600 text-white px-4 py-1 rounded-lg hover:bg-blue-700 transition"
                >
                  View Profile
                </Link>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            {user?.role === 'employer' && (
              <Link
                to="/createJob"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2 rounded-xl shadow hover:scale-105 transition"
              >
                Create Post Job
              </Link>
            )}

            <button
              onClick={handleLogout}
              className="bg-red-500 text-white cursor-pointer px-5 py-2 rounded-xl shadow hover:scale-105 hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

          {user?.role === 'seeker' && (
            <>
              <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-6 rounded-2xl shadow-lg hover:scale-105 transition">
                <h3 className="text-lg opacity-90">Applied Jobs</h3>
                <p className="text-4xl font-bold mt-2">{stats.applied_jobs}</p>
              </div>

              <div className="bg-gradient-to-br from-green-500 to-green-700 text-white p-6 rounded-2xl shadow-lg hover:scale-105 transition">
                <h3 className="text-lg opacity-90">Saved Jobs</h3>
                <p className="text-4xl font-bold mt-2">5</p>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white p-6 rounded-2xl shadow-lg hover:scale-105 transition">
                <h3 className="text-lg opacity-90">Interviews</h3>
                <p className="text-4xl font-bold mt-2">2</p>
              </div>
            </>
          )}

          {user?.role === 'employer' && (
            <>
              <div className="bg-gradient-to-br from-indigo-500 to-indigo-700 text-white p-6 rounded-2xl shadow-lg flex justify-between items-center hover:scale-105 transition">
                <div>
                  <h3 className="text-lg opacity-90">Jobs Posted</h3>
                  <p className="text-4xl font-bold mt-2">{stats.jobs_posted}</p>
                </div>
                <Link to='/job-edit' className='bg-white text-indigo-600 font-semibold px-4 py-2 rounded-lg shadow'>
                  View
                </Link>
              </div>

              <div className="bg-gradient-to-br from-pink-500 to-pink-700 text-white p-6 rounded-2xl shadow-lg flex justify-between items-center hover:scale-105 transition">
                <div>
                  <h3 className="text-lg opacity-90">Applications</h3>
                  <p className="text-4xl font-bold mt-2">{stats.applications_received}</p>
                </div>
                <button onClick={handleOpen} className='bg-white text-pink-600 cursor-pointer font-semibold px-4 py-2 rounded-lg shadow'>
                  View
                </button>
              </div>

              <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white p-6 rounded-2xl shadow-lg hover:scale-105 transition">
                <h3 className="text-lg opacity-90">Active Jobs</h3>
                <p className="text-4xl font-bold mt-2">{stats.jobs_posted}</p>
              </div>
            </>
          )}
        </div>



        <div className="bg-white/80 backdrop-blur-xl border border-gray-200 p-6 rounded-2xl shadow-xl mb-8">
          <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>

          <div className="flex gap-4 flex-wrap items-center">
            {user?.role === 'seeker' && (
              <>
                <Link to={'/jobs'} className="bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:scale-105 transition">
                  Browse Jobs
                </Link>

                <Link to={'/profile'} className="bg-green-600 text-white px-4 py-2 rounded-xl shadow hover:scale-105 transition">
                  Update Profile
                </Link>
              </>
            )}

            {user?.role === 'employer' && (
              <>
                <Link to="/createJob" className="bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:scale-105 transition">
                  Create Post Job
                </Link>

                <button onClick={handleOpen} className="bg-purple-600 text-white px-4 py-2 rounded-xl shadow hover:scale-105 transition">
                  View Applicants
                </button>

                <div className="flex items-center gap-3 bg-gray-100 border border-gray-200 rounded-xl px-4 py-2">
                  <span className="text-sm font-bold text-gray-700">
                    Application Status :-
                  </span>

                  <button onClick={() => {
                    setStatusType('accepted');
                    setShowStatusModal(true);
                  }} className="bg-emerald-600 text-white px-3 py-1 rounded-lg shadow hover:scale-105 transition text-sm">
                    Accepted
                  </button>

                  <button onClick={() => { setStatusType('rejected'); setShowStatusModal('true') }} className="bg-red-600 text-white px-3 py-1 rounded-lg shadow hover:scale-105 transition text-sm">
                    Rejected
                  </button>
                </div>
              </>
            )}
          </div>
        </div>


        <div className="bg-white/80 backdrop-blur-xl border border-gray-200 p-6 rounded-2xl shadow-xl">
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
                <li>✔ Received applications</li>
              </>
            )}
          </ul>
        </div>

      </div>

      {showModal && (
        <div className="fixed inset-0 backdrop-blur-xl bg-black/40 flex justify-center items-center z-50">

          <div className="bg-white/90 backdrop-blur-xl border border-gray-200 w-full max-w-3xl rounded-3xl shadow-2xl p-6 relative max-h-[80vh] overflow-y-auto">

            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-500 text-xl cursor-pointer"
            >
              ✖
            </button>

            <h2 className="text-2xl font-bold mb-6 text-center">
              Applications Received
            </h2>

            {apps.length === 0 ? (
              <p className="text-center text-gray-500">No applications yet</p>
            ) : (
              <div className="flex flex-col gap-4">

                {apps.map((app) => (
                  <div
                    key={app.id}
                    className="bg-white border rounded-2xl p-4 flex justify-between items-center shadow hover:shadow-lg transition"
                  >

                    <div className="flex items-center gap-4">

                      <div className="w-14 h-14 bg-gradient-to-tr from-blue-500 to-indigo-600 text-white flex items-center justify-center rounded-full text-lg font-bold shadow">
                        {app.user?.name?.charAt(0)}
                      </div>

                      <div>
                        <p className="font-bold text-gray-800">{app.user?.name}</p>
                        <p className="text-sm text-gray-500">{app.user?.email}</p>
                        <p className="text-xs mt-1">
                          Status:
                          <span className={`ml-1 font-semibold ${app.status === 'accepted'
                            ? 'text-green-600'
                            : app.status === 'rejected'
                              ? 'text-red-600'
                              : 'text-gray-400'
                            }`}>
                            {app.status || 'pending'}
                          </span>
                        </p>
                        <p className="text-xs text-gray-400">
                          {app.job?.title}
                        </p>
                      </div>

                    </div>

                    <div className="flex gap-2">
                      <button onClick={() => handleStatus(app.id, 'accepted')}
                        className={`px-3 py-1 rounded-lg text-sm transition ${app.status === 'accepted'
                          ? 'bg-green-700 text-white'
                          : 'bg-green-500 text-white hover:bg-green-600'
                          }`}
                      >
                        Accept
                      </button>

                      <button onClick={() => handleStatus(app.id, 'rejected')}
                        className={`px-3 py-1 rounded-lg text-sm transition ${app.status === 'rejected'
                          ? 'bg-red-700 text-white'
                          : 'bg-red-500 text-white hover:bg-red-600'
                          }`}
                      >
                        Reject
                      </button>
                    </div>

                  </div>
                ))}

              </div>
            )}

          </div>
        </div>
      )}

      {showStatusModal && (
        <div className="fixed inset-0 backdrop-blur-xl bg-black/40 flex justify-center items-center z-50">

          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-6 relative max-h-[80vh] overflow-y-auto">

            <button
              onClick={() => setShowStatusModal(false)}
              className="absolute top-4 right-4 text-gray-500 text-xl"
            >
              ✖
            </button>

            <h2 className="text-xl font-bold mb-4 text-center capitalize">
              {statusType} Applications
            </h2>

            {filteredApps.length === 0 ? (
              <p className="text-center text-gray-500">No data</p>
            ) : (
              <div className="flex flex-col gap-3">

                {filteredApps.map(app => (
                  <div key={app.id} className="border p-3 rounded-xl flex justify-between items-center">

                    <div>
                      <p className="font-semibold">{app.user?.name}</p>
                      <p className="text-sm text-gray-500">{app.user?.email}</p>
                      <p className="text-xs text-gray-400">{app.job?.title}</p>
                    </div>

                    <span className={`text-sm font-semibold ${statusType === 'accepted' ? 'text-green-600' : 'text-red-600'
                      }`}>
                      {statusType}
                    </span>

                  </div>
                ))}

              </div>
            )}

          </div>
        </div>
      )}
    </>
  )
}

export default Dashboard