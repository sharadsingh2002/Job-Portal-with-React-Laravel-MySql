import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: '',
        password: ''
    });

    const handlechange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handlesubmit = (e) => {
        e.preventDefault();

        axios.post('http://127.0.0.1:8000/api/login', form)
            .then(res => {
                localStorage.setItem('user', JSON.stringify(res.data.user));
                console.log(res.data.user);
                navigate('/dashboard');
                window.location.reload()
            })
            .catch(err => {
                console.log(err.response?.data);
            });
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">

            <form onSubmit={handlesubmit} className="max-w-sm w-full bg-white p-6 rounded-lg shadow-lg">

                <h2 className="text-xl font-bold mb-4 text-center">Login</h2>

                <input
                    name="email"
                    value={form.email}
                    onChange={handlechange}
                    type="email"
                    placeholder="Email"
                    className="w-full border p-2 mb-3 rounded"
                />

                <input
                    name="password"
                    value={form.password}
                    onChange={handlechange}
                    type="password"
                    placeholder="Password"
                    className="w-full border p-2 mb-3 rounded"
                />

                <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                    Login
                </button>

            </form>
        </div>
    )
}

export default Login;