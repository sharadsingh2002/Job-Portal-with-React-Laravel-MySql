import React, { useEffect, useState, useContext } from 'react'
import axios from 'axios'
import { AuthContext } from '../Context/AuthContext';

function JobEdit() {

    const { user } = useContext(AuthContext)

    const [posts, setPosts] = useState([]);
    const [msg, setMsg] = useState('');
    const [showModal, setShowModal] = useState(false);

    const [form, setForm] = useState({
        id: '',
        title: '',
        company: '',
        location: '',
        salary: '',
        experience: '',
        skills: ''
    });

    if (!user) {
        return (
            <h1 className="text-center mt-20 text-xl font-bold">
                Please Login First
            </h1>
        );
    }

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleEditClick = (post) => {
        setForm({
            id: post.id,
            title: post.title,
            company: post.company,
            location: post.location,
            salary: post.salary,
            experience: post.experience,
            skills: post.skills
        });
        setShowModal(true);
    };

    const handleUpdate = () => {
        axios.put(`http://127.0.0.1:8000/api/edit-jobPost/${form.id}`, {
            ...form,
            user_id: user.id
        })
            .then(res => {
                setMsg(res.data.message);
                setShowModal(false);
                setPosts(prev =>
                    prev.map(job =>
                        job.id === form.id ? { ...job, ...form } : job
                    )
                );
            })
            .catch(err => console.log(err));
    };

    useEffect(() => {
        if (user) {
            axios.get(`http://127.0.0.1:8000/api/edit-job/${user.id}`)
                .then(res => {
                    setPosts(res.data);
                })
                .catch(err => console.log(err));
        }
    }, [user]);

    const handleDelete = (id) => {
        axios.delete(`http://127.0.0.1:8000/api/delete-job-post/${id}`, {
            data: { user_id: user.id }
        })
            .then(() => {
                setMsg('Post Deleted');
                setPosts(prev => prev.filter(job => job.id !== id));
            })
            .catch(err => console.log(err));
    };

    useEffect(() => {
        if (msg) {
            setTimeout(() => {
                setMsg('');
            }, 3000);
        }
    }, [msg]);

    const formatDate = (date) => {
        const now = new Date();
        const created = new Date(date);

        const diffTime = now - created;
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return "Today";
        if (diffDays === 1) return "Yesterday";
        if (diffDays < 7) return diffDays + " days ago";

        return created.toLocaleDateString();
    };

    return (
        <>
            {msg && (
                <div className="fixed top-6 right-6 bg-gradient-to-r from-emerald-500 to-green-600 text-white px-5 py-3 rounded-2xl shadow-2xl z-50 backdrop-blur-md border border-white/20 animate-pulse">
                    {msg}
                </div>
            )}

            <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 p-6 mt-20">
                <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800 tracking-tight">
                    Available Jobs
                </h1>

                <div className="flex flex-wrap justify-center gap-8">
                    {posts.map((job) => (
                        <div
                            key={job.id}
                            className="bg-white/70 backdrop-blur-xl w-full max-w-sm rounded-3xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-white/30"
                        >
                            <div className="flex justify-between items-start mb-5">
                                <div className="flex items-center gap-3">
                                    <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center rounded-full font-bold text-lg shadow-lg">
                                        {job.company?.charAt(0)}
                                    </div>

                                    <div>
                                        <p className="font-semibold text-gray-900">
                                            {job.company}
                                        </p>
                                        <p className="text-xs text-gray-400 font-medium">
                                            {formatDate(job.created_at)}
                                        </p>
                                    </div>
                                </div>

                                <span className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-700 text-xs px-3 py-1 rounded-full font-semibold shadow-sm">
                                    {job.type}
                                </span>
                            </div>

                            <h2 className="text-xl font-bold text-gray-900 mb-2">
                                {job.title}
                            </h2>

                            <p className="text-sm text-gray-500 mb-4 font-semibold">
                                💼 {job.experience} Years Experience
                            </p>

                            <div className="flex flex-wrap gap-2 mb-5">
                                {job.skills?.split(',').map((skill, index) => (
                                    <span
                                        key={index}
                                        className="bg-gray-100/80 backdrop-blur text-gray-700 text-xs px-3 py-1 rounded-full font-medium shadow-sm hover:bg-gray-200 transition"
                                    >
                                        {skill.trim()}
                                    </span>
                                ))}
                            </div>

                            <div className="border-t border-gray-200 mb-5"></div>

                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="font-bold text-lg text-gray-900">
                                        ₹{job.salary}
                                    </p>
                                    <p className="text-xs text-gray-400 font-semibold">
                                        📍 {job.location}
                                    </p>
                                </div>

                                <div className="flex gap-2">
                                    {user?.id === job.user_id && (
                                        <button
                                            onClick={() => handleEditClick(job)}
                                            className="bg-gradient-to-r cursor-pointer from-yellow-400 to-yellow-500 text-black px-3 py-2 rounded-xl text-sm font-semibold hover:scale-105 hover:shadow-lg transition"
                                        >
                                            Edit
                                        </button>
                                    )}

                                    {user?.id === job.user_id && (
                                        <button
                                            onClick={() => handleDelete(job.id)}
                                            className="bg-gradient-to-r from-red-500 to-red-600 cursor-pointer text-white px-3 py-2 rounded-xl text-sm hover:scale-105 hover:shadow-lg transition"
                                        >
                                            Delete
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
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
                            Edit Job
                        </h2>

                        <form className="flex flex-col gap-4">

                            <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="Job Title" className="border p-3 rounded-xl" />
                            <input type="text" name="company" value={form.company} onChange={handleChange} placeholder="Company" className="border p-3 rounded-xl" />
                            <input type="text" name="location" value={form.location} onChange={handleChange} placeholder="Location" className="border p-3 rounded-xl" />
                            <input type="number" name="salary" value={form.salary} onChange={handleChange} placeholder="Salary" className="border p-3 rounded-xl" />
                            <input type="text" name="experience" value={form.experience} onChange={handleChange} placeholder="Experience" className="border p-3 rounded-xl" />
                            <input type="text" name="skills" value={form.skills} onChange={handleChange} placeholder="Skills" className="border p-3 rounded-xl" />

                            <button
                                type="button"
                                onClick={handleUpdate}
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold"
                            >
                                Save Changes
                            </button>

                        </form>
                    </div>
                </div>
            )}
        </>
    );
}

export default JobEdit;