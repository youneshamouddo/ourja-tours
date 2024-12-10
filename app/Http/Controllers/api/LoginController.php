<?php

namespace App\Http\Controllers\api;

use App\Models\User;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use App\Mail\PasswordResetMail;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;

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
            'remember' => 'nullable|boolean', 
        ]);

        $user = User::where('email', $request->email)->first();

        if ($user && Hash::check($request->password, $user->password)) {
            if (!$user->isAdmin()) { 
                if($user->email_verified_at === null){

                    return response()->json([
                        'success' => false,
                        'error' => "Votre e-mail n'est pas encore vérifié.",
                        
                    ]);

                }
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
       
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        Auth::logout();

        return response()->json([
            'success' => true,
            'message' => 'Déconnexion réussie.',
        ]);
    }

    public function resetPassword(Request $request)
    {
       
        $request->validate([
            'email' => 'required|email',
        ]);

        
        $user = User::where('email', $request->email)->first();

       
        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => "Aucun utilisateur trouvé avec cet e-mail."
            ], 404);
        }

        
        $token = Str::random(60); 

        $email  = DB::table('password_reset_tokens')->where('email', $request->email)->first();

        if($email){
            return response()->json([
                'success' => false,
                'message' => "Un lien de réinitialisation de mot de passe a déjà été envoyé à cette adresse e-mail récemment."
            ], 400);
        }

        DB::table('password_reset_tokens')->insert([
            'email' => $request->email,
            'token' => $token,
            'created_at' => now(),
        ]);

        
        Mail::to($user->email)->send(new PasswordResetMail($token));

        return response()->json([
            'success' => true,
            'message' => 'Un lien de réinitialisation de mot de passe a été envoyé à votre adresse e-mail.'
        ]);
    }


    public function editPassword($token)
    {
       
        $passwordReset = DB::table('password_reset_tokens')->where('token', $token)->first();

        
        if (!$passwordReset) {
            return view('passwords.index', ['error' => 'Le lien de réinitialisation est invalide ou a expiré.']);
        }

        
        return view('passwords.index', compact('token'));
    }



    public function updatePassword(Request $request)
    {
        $request->validate([
            'token' => 'required|string',
            'password' => 'required|confirmed|min:6', 
        ]);

      
        $passwordReset = DB::table('password_reset_tokens')->where('token', $request->token)->first();

       
        if (!$passwordReset) {
            return view('passwords.index', ['error' => 'Le lien de réinitialisation est invalide ou a expiré.']);
        }

        $user = User::where('email', $passwordReset->email)->first();

       
        if (!$user) {
            return view('passwords.index', ['error' => "Aucun utilisateur trouvé avec cet e-mail."]);
        }

      
        $user->password = Hash::make($request->password);
        $user->save();

       
        DB::table('password_reset_tokens')->where('token', $request->token)->delete();

        
        return redirect('http://localhost:3000/login');
    }

    


    



}
