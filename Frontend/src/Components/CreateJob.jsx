import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function CreateJob() {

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

    const user = JSON.parse(localStorage.getItem('user'));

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

    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <form onSubmit={handleSubmit} className="w-full max-w-3xl bg-white p-6 rounded-xl shadow-lg mt-15">

        <h2 className="text-2xl font-bold mb-2 text-center">Create Job</h2>

        <input
          type="text"
          name="title"
          placeholder="Job Title"
          className="w-full border p-3 rounded mb-2"
          onChange={handleChange}
        />

        <input
          type="text"
          name="company"
          placeholder="Company Name"
          className="w-full border p-3 rounded mb-2"
          onChange={handleChange}
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          className="w-full border p-3 rounded mb-2"
          onChange={handleChange}
        />


        <input
          type="number"
          name="salary"
          placeholder="Salary"
          className="w-full border p-3 rounded mb-2"
          onChange={handleChange}
        />


        <select
          name="type"
          className="w-full border p-3 rounded mb-2"
          onChange={handleChange}
        >
          <option value="">Select Job Type</option>
          <option value="full-time">Full Time</option>
          <option value="part-time">Part Time</option>
          <option value="internship">Internship</option>
        </select>


        <select
          name="experience"
          className="w-full border p-3 rounded mb-2"
          onChange={handleChange}
        >
          <option value="">Experience Level</option>
          <option value="fresher">Fresher</option>
          <option value="1-3">1-2 Years</option>
          <option value="3-5">2-3 Years</option>
        </select>


        <input
          type="text"
          name="skills"
          placeholder="Skills (React, Node, etc)"
          className="w-full border p-3 rounded mb-2"
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Job Description"
          className="w-full border p-3 rounded mb-4 h-18"
          onChange={handleChange}
        ></textarea>

        <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
          Post Job
        </button>

      </form>
    </div>

  )
}

export default CreateJob





