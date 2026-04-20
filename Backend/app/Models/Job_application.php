<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Job_application extends Model
{
    protected $fillable = ['user_id', 'job_id'];

    public function job()
    {
        return $this->belongsTo(CreateJob::class, 'job_id');
    }
    public function user()
    {
        return $this->belongsTo(user::class, 'user_id');
    }
}

