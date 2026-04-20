import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { AuthContext } from '../Context/AuthContext'

function JobsPage() {

    const { user } = useContext(AuthContext)

    const [posts, setPosts] = useState([]);
    const [appliedJobs, setAppliedJobs] = useState([]);
    const [msg, setMsg] = useState('');

    if (!user) {
        return (
            <h1 className="text-center mt-20 text-xl font-bold">
                Please Login First
            </h1>
        );
    }

    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/jobs')
            .then(res => {
                setPosts(res.data);
            })
            .catch(err => console.log(err));
    }, []);

    useEffect(() => {
        if (user) {
            axios.get(`http://127.0.0.1:8000/api/my-applications/${user.id}`)
                .then(res => {
                    const ids = res.data.map(item => item.job_id);
                    setAppliedJobs(ids);
                })
                .catch(err => console.log(err));
        }
    }, [user]);

    const handleApply = (jobId) => {
        axios.post('http://127.0.0.1:8000/api/apply-job', {
            user_id: user.id,
            job_id: jobId
        })
            .then(() => {
                setAppliedJobs(prev => [...prev, jobId]);
                setMsg('Applied Successfully');
            })
            .catch(err => console.log(err));
    };

    useEffect(() => {
        if (msg) {
            const timer = setTimeout(() => {
                setMsg('');
            }, 3000);
            return () => clearTimeout(timer);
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
                <div className="fixed top-6 right-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-5 py-3 rounded-xl shadow-2xl z-50 backdrop-blur-md border border-white/20 animate-pulse">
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
                            className="bg-white/70 backdrop-blur-lg w-full max-w-sm rounded-3xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-white/30"
                        >

                            <div className="flex justify-between items-start mb-5">

                                <div className="flex items-center gap-3">

                                    <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center rounded-full font-bold text-lg shadow-lg">
                                        {job.company?.charAt(0).toUpperCase()}
                                    </div>

                                    <div>
                                        <p className="font-semibold text-gray-900 text-base">
                                            {job.company.toUpperCase()}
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

                            <h2 className="text-xl font-bold text-gray-900 mb-2 leading-snug">
                                {job.title}
                            </h2>

                            <p className="text-sm text-gray-500 mb-4 font-semibold flex items-center gap-1">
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
                                    <p className="text-xs text-gray-400 font-semibold flex items-center gap-1">
                                        📍 {job.location.toUpperCase()}
                                    </p>
                                </div>

                                <div className="flex gap-2">

                                    {user?.role === 'seeker' && (
                                        appliedJobs.includes(job.id) ? (
                                            <button
                                                disabled
                                                className="bg-green-500 text-white px-4 py-2 rounded-xl text-sm cursor-not-allowed shadow-md"
                                            >
                                                Applied ✅
                                            </button>
                                        ) : (
                                            <button
                                                onClick={() => handleApply(job.id)}
                                                className="bg-gradient-to-r from-black to-gray-800 text-white px-4 py-2 rounded-xl text-sm hover:scale-105 hover:shadow-lg transition"
                                            >
                                                Apply Now
                                            </button>
                                        )
                                    )}

                                    {user?.id === job.user_id && (
                                        <button className="bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-2 rounded-xl text-sm hover:scale-105 hover:shadow-lg transition">
                                            Delete
                                        </button>
                                    )}

                                </div>

                            </div>

                        </div>

                    ))}

                </div>
            </div>
        </>
    )
}

export default JobsPage