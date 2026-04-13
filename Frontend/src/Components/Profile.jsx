import React from 'react'

function Profile() {

    const user = JSON.parse(localStorage.getItem('user'));

    return (
        <div className="min-h-screen bg-gray-100 p-6 mt-20 flex justify-center">

            <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-8">

                <div className="flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold mb-4 shadow">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>

                    <h2 className="text-2xl font-bold text-gray-800">
                        {user?.name}
                    </h2>

                    <p className="text-gray-500">{user?.email}</p>

                    <span className="mt-2 px-4 py-1 bg-gray-200 text-sm rounded-full capitalize">
                        {user?.role}
                    </span>
                </div>

                <hr className="my-6" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div>
                        <p className="text-gray-500 text-sm">Full Name</p>
                        <h3 className="font-semibold text-gray-800">{user?.name}</h3>
                    </div>

                    <div>
                        <p className="text-gray-500 text-sm">Email</p>
                        <h3 className="font-semibold text-gray-800">{user?.email}</h3>
                    </div>

                    <div>
                        <p className="text-gray-500 text-sm">Role</p>
                        <h3 className="font-semibold text-gray-800 capitalize">{user?.role}</h3>
                    </div>

                    <div>
                        <p className="text-gray-500 text-sm">Account Type</p>
                        <h3 className="font-semibold text-gray-800">Active</h3>
                    </div>

                </div>

                {user?.role === 'seeker' && (
                    <>
                        <hr className="my-6" />

                        <div>
                            <h3 className="text-lg font-semibold mb-2">Skills</h3>
                            <p className="text-gray-600">
                                React, Node.js, JavaScript
                            </p>
                        </div>

                        <div className="mt-4">
                            <h3 className="text-lg font-semibold mb-2">Resume</h3>
                            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
                                Upload Resume
                            </button>
                        </div>
                    </>
                )}

                {user?.role === 'employer' && (
                    <>
                        <hr className="my-6" />

                        <div>
                            <h3 className="text-lg font-semibold mb-2">Company Info</h3>
                            <p className="text-gray-600">
                                Add your company details here...
                            </p>
                        </div>
                    </>
                )}

                {/* <div className="flex justify-center gap-4 mt-8">

          <button className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700">
            Edit Profile
          </button>

          <button className="bg-gray-200 px-5 py-2 rounded-lg hover:bg-gray-300">
            Change Password
          </button>

        </div> */}

            </div>
        </div>
    )
}

export default Profile