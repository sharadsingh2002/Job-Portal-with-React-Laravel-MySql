<?php

use App\Http\Controllers\CreateJobController;
use App\Http\Controllers\JobApplicationController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::post('/register',[UserController::class, 'register']);
Route::post('/login',[UserController::class, 'login']);
Route::post('/create-job',[CreateJobController::class, 'createPost']);
Route::get('/jobs',[CreateJobController::class,'jobs']);
Route::post('/apply-job',[JobApplicationController::class,'apply']);
Route::get('/my-applications/{id}', [JobApplicationController::class, 'myApplications']);
Route::get('/dashboard-stats/{id}', [JobApplicationController::class, 'dashboardStats']);
Route::get('/company', [CreateJobController::class, 'companies']);