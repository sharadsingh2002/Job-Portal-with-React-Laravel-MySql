import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom';

function Register() {

  let navigate = useNavigate()
  const [msg, setMsg] = useState('')

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: ''
  });

  useEffect(() => {
    if (msg) {
      setTimeout(() => {
        setMsg('')
      }, 3000);
    }
  })

  const handlechange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  const handlesubmit = (e) => {
    e.preventDefault();

    axios.post('http://127.0.0.1:8000/api/register', form)
      .then(res => {
        console.log(res.data)
        navigate('/login')
        setMsg('User Registerd')
      })
      .catch(err => {
        console.log(err)
      })
  }

  return (

    <>
      {msg && (
        <div className="fixed top-6 right-6 z-50">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-5 py-3 rounded-xl shadow-2xl backdrop-blur-md animate-slideIn">
            {msg}
          </div>
        </div>
      )}

      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-purple-100 px-4">

        <form
          onSubmit={handlesubmit}
          className="max-w-md w-full bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-gray-200"
        >

          <div className="flex flex-col items-center mb-6">
            <h2 className="text-2xl font-bold mt-3 text-gray-800">
              Create Account
            </h2>
          </div>

          <div className="space-y-4">

            <input
              name='name'
              value={form.name}
              onChange={handlechange}
              type="text"
              placeholder="Full Name"
              className="w-full border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none p-3 rounded-xl transition"
              required
            />

            <input
              name='email'
              value={form.email}
              onChange={handlechange}
              type="email"
              placeholder="Email Address"
              className="w-full border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none p-3 rounded-xl transition"
              required
            />

            <input
              name='password'
              value={form.password}
              onChange={handlechange}
              type="password"
              placeholder="Password"
              className="w-full border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none p-3 rounded-xl transition"
              required
            />

            <select
              name='role'
              value={form.role}
              onChange={handlechange}
              className="w-full border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none p-3 rounded-xl transition bg-white"
            >
              <option value="">Select Role</option>
              <option value="seeker">Seeker</option>
              <option value="employer">Employer</option>
            </select>

          </div>

          <button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-[1.02] hover:shadow-xl transition-all">
            Register
          </button>

          <p className="text-center text-sm text-gray-500 mt-5">
            Already have an account?
            <Link to="/login" className="text-blue-600 font-semibold cursor-pointer ml-1 hover:underline">
              Login
            </Link>
          </p>

        </form>
      </div>
    </>
  )
}

export default Register