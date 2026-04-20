import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../Context/AuthContext';


function Profile() {

    const {user,updatedUser} = useContext(AuthContext);

    // const storedUser = JSON.parse(localStorage.getItem('user'));
    // const [user, setUser] = useState(storedUser);
    const [showModal, setShowModal] = useState(false);
    const [msg, setMsg] = useState('')

    const [form, setForm] = useState({
        name: user?.name || '',
        email: user?.email || '',
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    useEffect(() => {
        if (msg) {
            setTimeout(() => {
                setMsg('')
            }, 3000);
        }
    }, [msg]);

    const handleUpdate = () => {
        axios.put('http://127.0.0.1:8000/api/edit-profile', {
            ...form,
            id: user.id
        })
            .then(res => {
                const updatedUser = {
                    ...user,
                    ...form
                };
                setUser(updatedUser);
                updatedUser(updatedUser)
                // localStorage.setItem('user', JSON.stringify(updatedUser));
                setShowModal(false);
                setMsg('Profile updated')
            })
            .catch(err => {
                console.log(err);
            });
    };

    return (
        <>
            {msg && (
                <div className="fixed top-6 right-6 bg-gradient-to-r from-emerald-500 to-green-600 text-white px-5 py-3 rounded-2xl shadow-2xl z-50 backdrop-blur-md border border-white/20 animate-pulse">
                    {msg}
                </div>
            )}

            <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 p-6 mt-20 flex justify-center">

                <div className="w-full max-w-3xl bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/30">

                    <div className="flex flex-col items-center text-center">

                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg">
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>

                        <h2 className="text-3xl font-extrabold text-gray-800">
                            {user?.name}
                        </h2>

                        <p className="text-gray-500 mt-1">{user?.email}</p>

                        <span className="mt-3 px-5 py-1 bg-gray-100 text-sm rounded-full capitalize font-semibold text-gray-600">
                            {user?.role}
                        </span>

                        <button
                            onClick={() => setShowModal(true)}
                            className="mt-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-xl font-semibold hover:scale-105 hover:shadow-lg transition"
                        >
                            Edit Profile
                        </button>

                    </div>

                    <div className="border-t border-gray-200 my-8"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
                            <p className="text-gray-400 text-sm">Full Name</p>
                            <h3 className="font-semibold text-gray-800 text-lg">{user?.name}</h3>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
                            <p className="text-gray-400 text-sm">Email</p>
                            <h3 className="font-semibold text-gray-800 text-lg">{user?.email}</h3>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
                            <p className="text-gray-400 text-sm">Role</p>
                            <h3 className="font-semibold text-gray-800 text-lg capitalize">{user?.role}</h3>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
                            <p className="text-gray-400 text-sm">Account Type</p>
                            <h3 className="font-semibold text-gray-800 text-lg">Active</h3>
                        </div>

                    </div>

                    {user?.role === 'seeker' && (
                        <>
                            <div className="border-t border-gray-200 my-8"></div>

                            <div className="bg-gray-50 p-5 rounded-xl shadow-sm">
                                <h3 className="text-lg font-semibold mb-3 text-gray-800">Skills</h3>
                                <div className="flex flex-wrap gap-2">
                                    {["React", "Node.js", "JavaScript"].map((skill, index) => (
                                        <span
                                            key={index}
                                            className="bg-white px-3 py-1 text-sm rounded-full shadow text-gray-700 font-medium"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                </div>
            </div>

            {showModal && (
                <div className="fixed inset-0 backdrop-blur-lg bg-gradient-to-br from-black/40 via-gray-900/30 to-black/40 flex justify-center items-center z-50">

                    <div className="bg-white/80 backdrop-blur-xl w-full max-w-md p-6 rounded-3xl shadow-2xl relative border border-white/30">

                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-black text-xl cursor-pointer"
                        >
                            ✖
                        </button>

                        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
                            Edit Profile
                        </h2>

                        <form className="flex flex-col gap-4">

                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Name"
                                className="border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="Email"
                                className="border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <button
                                type="button"
                                onClick={handleUpdate}
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:scale-105 hover:shadow-lg transition"
                            >
                                Save Changes
                            </button>

                        </form>

                    </div>
                </div>
            )}
        </>
    )
}

export default Profile