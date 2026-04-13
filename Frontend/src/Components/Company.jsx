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
    <div className="min-h-screen bg-gray-100 p-6 mt-20">

      <h1 className="text-3xl font-bold text-center mb-8">
        Top Companies
      </h1>

      <div className="flex flex-wrap justify-center gap-6">

        {companies.map((item, index) => (

          <div key={index} className="bg-white p-6 rounded-xl shadow-md w-72 text-center hover:shadow-lg transition">

            {/* Logo Circle */}
            <div className="w-14 h-14 bg-blue-500 text-white flex items-center justify-center rounded-full mx-auto mb-4 text-xl font-bold">
              {item.company.charAt(0)}
            </div>

            <h2 className="text-xl font-semibold">
              {item.company}
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Hiring Now 🚀
            </p>

            <button className="mt-4 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800">
              View Jobs
            </button>

          </div>

        ))}

      </div>
    </div>
  )
}

export default Company