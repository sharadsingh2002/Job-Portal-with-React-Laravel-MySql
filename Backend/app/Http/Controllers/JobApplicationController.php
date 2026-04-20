<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Job_application;
use App\Models\CreateJob;
use Symfony\Component\Mime\Message;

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

        $jobsPostedCount = CreateJob::where('user_id', $id)->count();

        $applicationsReceived = Job_application::whereHas('job', function ($q) use ($id) {
            $q->where('user_id', $id);
        })->count();

        $appliedJobs = Job_application::where('user_id', $id)->count();

        return response()->json([
            'jobs_posted' => $jobsPostedCount,
            'applications_received' => $applicationsReceived,
            'applied_jobs' => $appliedJobs
        ]);
    }

    public function getEmployerJob($id)
    {
        $jobsPosted = CreateJob::where('user_id', $id)->get();
        return response()->json($jobsPosted);
    }

    public function deleteJob(Request $request, $id)
    {

        $jobPost = CreateJob::find($id);

        if (!$jobPost) {
            return response()->json(['message' => 'Job not found'], 404);
        }

        if ($jobPost->user_id != $request->user_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $jobPost->delete();

        return response()->json(['message' => 'Job deleted successfully']);
    }


    public function editPost(Request $request)
    {

        $post = CreateJob::find($request->id);

        $post->title = $request->title;
        $post->company = $request->company;
        $post->location = $request->location;
        $post->salary = $request->salary;
        $post->experience = $request->experience;
        $post->skills = $request->skills;


        $post->save();

        return response()->json([
            'message' => 'Profile updated successfully',
            'post' => $post
        ]);
    }


    public function receivedApplications($id)
    {
        $applicationsWhoApplied = Job_application::with('user', 'job')
            ->whereHas('job', function ($q) use ($id) {
                $q->where('user_id', $id);
            })
            ->get();

        return response()->json($applicationsWhoApplied);
    }

    public function applicationStatus(Request $request)
    {

        $app = Job_application::find($request->id);
        $app->Status = $request->status;
        $app->save();

        return response()->json(['message' => 'status updated']);
    }
}
