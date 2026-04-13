<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CreateJob extends Model
{
    protected $table = 'create_jobs';

    protected $fillable = [
        'title',
        'company',
        'location',
        'salary',
        'type',
        'experience',
        'skills',
        'description',
        'user_id'
    ];
}