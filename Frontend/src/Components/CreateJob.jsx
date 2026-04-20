import axios from 'axios';
import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../Context/AuthContext';

function CreateJob() {

  const { user } = useContext(AuthContext)


  let navigate = useNavigate()

  let [job, setJob] = useState({
    'title': '',
    'company': "",
    'location': '',
    "Salary": '',
    'type': '',
    'experience': '',
    'skills': '',
    'description': ''
  })

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  }


  const handleSubmit = (e) => {
    e.preventDefault();

    // const user = JSON.parse(localStorage.getItem('user'));

    axios.post('http://127.0.0.1:8000/api/create-job', {
      ...job,
      user_id: user.id
    })
      .then(res => {
        console.log(res.data);
        alert('Job created successfully');
        navigate('/dashboard');
      })
      .catch(err => {
        console.log(err);
      });
  }


  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 flex items-center justify-center p-6">

      <form onSubmit={handleSubmit} className="w-full max-w-3xl bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/30 mt-16">

        <h2 className="text-3xl font-extrabold mb-6 text-center text-gray-800 tracking-tight">
          Create Job
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            name="title"
            placeholder="Job Title"
            className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={handleChange}
          />

          <input
            type="text"
            name="company"
            placeholder="Company Name"
            className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={handleChange}
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={handleChange}
          />

          <input
            type="number"
            name="salary"
            placeholder="Salary"
            className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={handleChange}
          />

          <select
            name="type"
            className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={handleChange}
          >
            <option value="">Select Job Type</option>
            <option value="full-time">Full Time</option>
            <option value="part-time">Part Time</option>
            <option value="internship">Internship</option>
          </select>

          <select
            name="experience"
            className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={handleChange}
          >
            <option value="">Experience Level</option>
            <option value="fresher">Fresher</option>
            <option value="1-3">1-2 Years</option>
            <option value="3-5">2-3 Years</option>
          </select>

        </div>

        <input
          type="text"
          name="skills"
          placeholder="Skills (React, Node, etc)"
          className="w-full border border-gray-200 p-3 rounded-xl mt-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Job Description"
          className="w-full border border-gray-200 p-3 rounded-xl mt-4 h-28 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={handleChange}
        ></textarea>

        <button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:scale-105 hover:shadow-lg transition">
          Post Job
        </button>

      </form>

    </div>

  )
}

export default CreateJob





