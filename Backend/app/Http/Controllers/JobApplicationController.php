<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Job_application;
use App\Models\CreateJob;

class JobApplicationController extends Controller
{
   
    public function apply(Request $request)
    {
        Job_application::create([
            'user_id' => $request->user_id,
            'job_id' => $request->job_id
        ]);

        return response()->json([
            'message' => 'Applied Successfully'
        ]);
    }

    public function myApplications($user_id)
    {
        $application = Job_application::where('user_id', $user_id)
            ->pluck('job_id');

        return response()->json($application);
    }

  
    public function dashboardStats($id)
    {

        $jobsPosted = CreateJob::where('user_id', $id)->count();

        $applicationsReceived = Job_application::whereHas('job', function ($q) use ($id) {
            $q->where('user_id', $id);
        })->count();

        $appliedJobs = Job_application::where('user_id', $id)->count();

        return response()->json([
            'jobs_posted' => $jobsPosted,
            'applications_received' => $applicationsReceived,
            'applied_jobs' => $appliedJobs
        ]);
    }
}