import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Company() {

  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/company')
      .then(res => {
        setCompanies(res.data);
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 p-6 mt-20">

      <h1 className="text-4xl font-extrabold text-center mb-12 text-gray-800 tracking-tight">
        Top Companies
      </h1>

      <div className="flex flex-wrap justify-center gap-8">

        {companies.map((item, index) => (

          <div
            key={index}
            className="bg-white/70 backdrop-blur-xl p-6 rounded-3xl shadow-lg w-72 text-center hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-white/30 relative overflow-hidden"
          >

            <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>

            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center rounded-full mx-auto mb-4 text-2xl font-bold shadow-lg">
              {item.company.charAt(0)}
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              {item.company}
            </h2>

            <p className="text-gray-500 text-sm mt-2 font-medium">
              Hiring Now
            </p>

            <div className="flex justify-center gap-2 mt-4">
              <span className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-600">
                Tech
              </span>
              <span className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-600">
                Remote
              </span>
            </div>

            <div className="mt-5 text-sm text-gray-400 font-semibold">
              20+ Open Positions
            </div>

            <button className="mt-6 w-full bg-gradient-to-r from-black to-gray-800 text-white py-2.5 rounded-xl font-semibold hover:scale-105 hover:shadow-lg transition">
              View Jobs
            </button>

          </div>

        ))}

      </div>
    </div>
  )
}

export default Company