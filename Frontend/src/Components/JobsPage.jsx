import React, { useEffect, useState } from 'react'
import axios from 'axios'

function JobsPage() {

    const [posts, setPosts] = useState([]);
    const [appliedJobs, setAppliedJobs] = useState([]);

    const user = JSON.parse(localStorage.getItem('user'));

    // If not logged in
    if (!user) {
        return (
            <h1 className="text-center mt-20 text-xl font-bold">
                Please Login First
            </h1>
        );
    }

    // Get all jobs
    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/jobs')
            .then(res => {
                setPosts(res.data);
            })
            .catch(err => console.log(err));
    }, []);

    //  Get applied jobs
    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/api/my-applications/${user.id}`)
            .then(res => {
                setAppliedJobs(res.data);
            })
            .catch(err => console.log(err));
    }, []);


    const handleApply = (jobId) => {
        axios.post('http://127.0.0.1:8000/api/apply-job', {
            user_id: user.id,
            job_id: jobId
        })
            .then(res => {
                setAppliedJobs(prev => [...prev, jobId]);
                alert('Applied Successfully');
            })
            .catch(err => console.log(err));
    };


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
        <div className="min-h-screen bg-gray-200 p-6 mt-20">

            <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
                Available Jobs
            </h1>

            <div className="flex flex-wrap justify-center gap-6">

                {posts.map((job) => (

                    <div
                        key={job.id}
                        className="bg-white w-full max-w-sm rounded-2xl shadow-md p-6 hover:shadow-2xl hover:-translate-y-1 transition duration-300"
                    >

                        <div className="flex justify-between items-start mb-5">

                            <div className="flex items-center gap-3">

                                <div className="w-12 h-12 bg-blue-600 text-white flex items-center justify-center rounded-full font-bold text-lg shadow">
                                    {job.company?.charAt(0)}
                                </div>

                                <div>
                                    <p className="font-semibold text-gray-800">
                                        {job.company}
                                    </p>
                                    <p className="text-xs text-gray-400">
                                        {formatDate(job.created_at)}
                                    </p>
                                </div>

                            </div>

                            <span className="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full font-medium">
                                {job.type}
                            </span>

                        </div>

                        <h2 className="text-xl font-bold text-gray-900 mb-3 leading-snug">
                            {job.title}
                        </h2>

                        <p className="text-sm text-gray-500 mb-4 font-semibold">
                            💼 {job.experience} Years Experience
                        </p>

                        <div className="flex flex-wrap gap-2 mb-5 ">
                            {job.skills?.split(',').map((skill, index) => (
                                <span
                                    key={index}
                                    className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full font-medium"
                                >
                                    {skill.trim()}
                                </span>
                            ))}
                        </div>

                        <hr className="mb-5" />


                        <div className="flex justify-between items-center">

                            <div>
                                <p className="font-semibold text-lg text-gray-800">
                                    ₹{job.salary}
                                </p>
                                <p className="text-xs text-gray-400 font-bold">
                                    📍 {job.location.toUpperCase()}
                                </p>
                            </div>

                            <div className="flex gap-2">

                                {user?.role === 'seeker' && (
                                    appliedJobs.includes(job.id) ? (
                                        <button
                                            disabled
                                            className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm cursor-not-allowed"
                                        >
                                            Applied ✅
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => handleApply(job.id)}
                                            className="bg-black text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800 transition"
                                        >
                                            Apply Now
                                        </button>
                                    )
                                )}

                                {/* DELETE */}
                                {user?.id === job.user_id && (
                                    <button className="bg-red-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-red-600 transition">
                                        Delete
                                    </button>
                                )}

                            </div>

                        </div>

                    </div>

                ))}

            </div>
        </div>
    )
}

export default JobsPage