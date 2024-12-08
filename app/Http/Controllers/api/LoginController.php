<?php

namespace App\Http\Controllers\api;

use App\Models\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class LoginController extends Controller
{
    public function loginAdmin(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $request->email)->first();

        if ($user && Hash::check($request->password, $user->password)) {
            if ($user->isAdmin()) {
                Auth::login($user);
                return response()->json([
                    'success' => true,
                    'message' => 'Connexion réussie.',
                    'user' => $user,
                ]);
            }

            return response()->json([
                'success' => false,
                'error' => 'Accès refusé. Seuls les administrateurs sont autorisés.',
            ], 403);
        }

        return response()->json([
            'success' => false,
            'error' => 'Identifiants invalides.',
        ], 401);
    }

    public function logoutAdmin(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'success' => true,
            'message' => 'Déconnexion réussie.',
        ]);
    }

    public function loginClient(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
            'remember' => 'nullable|boolean', // Optional "remember me" field
        ]);

        $user = User::where('email', $request->email)->first();

        if ($user && Hash::check($request->password, $user->password)) {
            if (!$user->isAdmin()) { 
                // Check if "remember me" is selected
                $remember = $request->has('remember') && $request->remember;

                Auth::login($user, $remember);

                return response()->json([
                    'success' => true,
                    'message' => 'Connexion réussie.',
                    'user' => $user,
                ]);
            }

            return response()->json([
                'success' => false,
                'error' => 'Votre compte ne correspond pas à un profil client. Veuillez vérifier vos informations ou contacter l’assistance.',
            ], 403);
        }

        return response()->json([
            'success' => false,
            'error' => 'Identifiants invalides.',
        ], 401);
    }

    public function logoutClient(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'success' => true,
            'message' => 'Déconnexion réussie.',
        ]);
    }



}
