<?php

namespace App\Http\Controllers\api;

use App\Models\User;
use App\Models\Client;
use Illuminate\Http\Request;
use App\Mail\UserVerificationEmail;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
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
            'genre'=>$formfields['genre'],
            'date_naissance'=>$formfields['date_naissance'],
        ]);
    
        
        
        Mail::to($user->email)->send(new UserVerificationEmail($user));
    
        return response()->json([
            'message' => 'Registration successful and logged in',
            'user' => $user,
        ]);
    }

    public function verify(User $user){
        $user->email_verified_at = now();
        $user->save();
        Auth::login($user);

        return redirect('http://localhost:3000/');
    }
}
