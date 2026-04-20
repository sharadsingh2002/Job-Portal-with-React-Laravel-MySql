<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\CreateJob;


class CreateJobController extends Controller
{
    public function createPost(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'company' => 'required',
            'location' => 'required',
            'salary' => 'required',
            'type' => 'required',
            'experience' => 'required',
            'skills' => 'required',
            'description' => 'required',
            'user_id' => 'required'
        ]);

        CreateJob::create($request->all());

        return response()->json([
            'message' => 'Job created successfully'
        ]);
    }


    public function jobs()
    {
        $jobs = CreateJob::latest()->get();
        return response()->json($jobs);
    }


    public function companies()
    {
        $companies = CreateJob::select('company')
            ->distinct()
            ->get();

        return response()->json($companies);
    }


}
