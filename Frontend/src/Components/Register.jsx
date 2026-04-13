import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

function Register() {

  let navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: ''
  });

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
        alert('register')
      })
      .catch(err => {
        console.log(err)
      })
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">

      <form onSubmit={handlesubmit} className="max-w-sm w-full bg-white p-6 rounded-lg shadow-lg">

        <h2 className="text-xl font-bold mb-4 text-center">Register</h2>

        <input
          name='name'
          value={form.name}
          onChange={handlechange}
          type="text"
          placeholder="Name"
          className="w-full border p-2 mb-3 rounded"
          required
        />

        <input
          name='email'
          value={form.email}
          onChange={handlechange}
          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-3 rounded"
          required
        />

        <input
          name='password'
          value={form.password}
          onChange={handlechange}
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-3 rounded"
          required
        />

        <select
          name='role'
          value={form.role}
          onChange={handlechange}
          className="w-full border p-2 mb-3 rounded"
        >
          <option value="">Select Role</option>
          <option value="seeker">Seeker</option>
          <option value="employer">Employer</option>
        </select>

        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Register
        </button>

      </form>
    </div>
  )
}

export default Register