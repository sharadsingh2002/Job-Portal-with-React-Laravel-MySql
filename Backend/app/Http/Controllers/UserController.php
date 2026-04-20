<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;

class UserController extends Controller
{
    public function register(Request $request)
    {
        User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => $request->password,
            'role' => $request->role
        ]);

        return response()->json(['message' => 'User Registered']);
    }

    public function login(Request $request)
    {

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        if ($request->password != $user->password) {
            return response()->json(['message' => 'Wrong password'], 401);
        }

        return response()->json([
            'message' => 'Login Success',
            'user' => $user
        ]);
    }

    public function editProfile(Request $request)
    {
        $user = User::find($request->id);

        if (!$user) {
            return response()->json([
                'message' => 'User not found'
            ], 404);
        }

        $user->name = $request->name;
        $user->email = $request->email;

        $user->save();  

        return response()->json([
            'message' => 'Profile updated successfully',
            'user' => $user
        ]);
    }
}
