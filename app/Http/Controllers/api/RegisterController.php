<?php

namespace App\Http\Controllers\api;

use App\Models\User;
use App\Models\Client;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Http\Requests\RegisterClientRequest;

class RegisterController extends Controller
{
    public function registerClient(RegisterClientRequest $request) {
        $formfields =  $request->validated();
        $user = User::create([
            'email' => $formfields['email'],
            'password' => Hash::make($formfields['password']),
            'type' => 'client',
            'nom'=>$formfields['nom'],
            'prenom'=>$formfields['prenom']
        ]);
    
        Client::create([
            'user_id'=>$user->id,
            'type'=>$formfields['type'],
        ]);
    
        
        Auth::login($user);
    
        return response()->json([
            'message' => 'Registration successful and logged in',
            'user' => $user,
        ]);
    }
}
