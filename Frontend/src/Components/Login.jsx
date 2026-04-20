import React, { useContext, useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import { AuthContext } from '../Context/AuthContext'

function Login() {

    const navigate = useNavigate()
    const { login } = useContext(AuthContext)

    const [form, setForm] = useState({
        email: '',
        password: ''
    })

    const handlechange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handlesubmit = (e) => {
        e.preventDefault()

        axios.post('http://127.0.0.1:8000/api/login', form)
            .then(res => {

                if (res.data && res.data.user) {
                    login(res.data.user)
                    navigate('/dashboard')
                }

            })
            .catch(err => {
                console.log(err.response?.data)
            })
    }

    return (
        <>
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-gray-200 px-4">

                <form
                    onSubmit={handlesubmit}
                    className="max-w-sm w-full bg-white/80 backdrop-blur-xl border border-gray-200 p-8 rounded-3xl shadow-2xl transition-all duration-300 hover:shadow-blue-200"
                >

                    <div className="flex flex-col items-center mb-6">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg mb-3">
                            🔐
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800">
                            Welcome Back
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Login to your account
                        </p>
                    </div>

                    <div className="flex flex-col gap-4">

                        <input
                            name="email"
                            value={form.email}
                            onChange={handlechange}
                            type="email"
                            placeholder="Email"
                            className="w-full border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 p-3 rounded-xl outline-none transition"
                        />

                        <input
                            name="password"
                            value={form.password}
                            onChange={handlechange}
                            type="password"
                            placeholder="Password"
                            className="w-full border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 p-3 rounded-xl outline-none transition"
                        />

                    </div>

                    <button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold shadow-md hover:scale-[1.02] hover:shadow-lg transition-all duration-300">
                        Login
                    </button>

                    <p className="text-center text-sm text-gray-500 mt-5">
                        Don’t have an account?
                        <Link to="/register" className="text-blue-600 font-semibold ml-1 hover:underline">
                            Register
                        </Link>
                    </p>

                </form>

            </div>
        </>
    )
}

export default Login