<?php

namespace App\Http\Controllers\web;

use App\Models\User;
use App\Models\Client;
use App\Models\Voiture;
use Illuminate\Http\Request;
use App\Models\VoitureResirvation;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Http\Requests\AdminLoginRequest;
use App\Http\Requests\AdminRegisterRequest;
use App\Http\Requests\ClientRegisterRequest;
use App\Http\Requests\VoitureResirvationRequest;
use App\Http\Requests\UpdateProfileClientCompanyRequest;
use App\Http\Requests\UpdateProfileClientParticularRequest;

class ClientController extends Controller
{
    public function __construct()
    {
        
        
    }
    public function index(Request $request){
        $types = Voiture::select(
            'gamme'
        )
        ->groupBy('gamme')
        ->get();
        $search = $request->input('gamme');
        $voitures = Voiture::filter($search)->get();
        return view('client.index',compact('voitures','types'));
    }
    public function showLogin(){
        return view('client.login');
    }
    public function login(AdminLoginRequest $request){
        $credentials = $request->validated();
        if (Auth::attempt($credentials)) {
            $request->session()->regenerate();
            return redirect()->route('client.index')->with('succes','logged in succesfully');
        }
        return back()->withErrors([
            'email' => 'The provided credentials do not match our records.',
        ])->withInput(['email'=>$request->input('email')]);
       

    }

    public function showRegister(){
        return view('client.register');
    }
    public function register(ClientRegisterRequest $request){
        $formfields =   $request->validated();
        
        $formfields['type'] = 'client';
        $formfields['password'] =  Hash::make($formfields['password']);
        $user = User::create($formfields);
        Client::create([
            'type'=>$formfields['type_client'],
            'user_id'=>$user->id,
        ]);
        Auth::attempt([
            'email' => $formfields['email'],
            'password' => $request->input('password')
        ]);
        $request->session()->regenerate();
        return redirect()->route('client.index')->with('succes','acount create succesfully');
    }
    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('client.index');
    }

    public function showVoiture(Voiture $voiture){
        return view('client.voiture_show',compact('voiture'));
    }

    public function profile(){
        $user  = User::findOrFail(Auth::id());
        return view('client.profile',compact('user'));
    }

    public function edit(User $user){
        
        return view('client.edit',compact('user'));
    }
    
    public function update(User $user,UpdateProfileClientCompanyRequest $request_c,UpdateProfileClientParticularRequest $request_p){
        if($user->client->type === "particular"){
            $formfields = $request_p->validated();
            $c_formfields = $formfields;
            unset($c_formfields['password']);
            if (empty($formfields['password'])) {
                unset($formfields['password']);
                
            }else{
                $formfields['password']= Hash::make( $formfields['password']);
            }
            $u_formfields = $formfields;
            unset($u_formfields["passeport"],
                $u_formfields["permis"],
                $u_formfields["telephone"],
                $u_formfields["adresse"],
            );
            
           
            unset($c_formfields["nom"],
                $c_formfields["prenom"],
                $c_formfields["email"],
                $c_formfields["adresse"],
            );
                
            $user->fill($u_formfields)->save();
            $user->client->fill($c_formfields)->save();
           
        }else{
            $formfields = $request_c->validated();
            $c_formfields = $formfields;
            unset($c_formfields['password']);
            if (empty($formfields['password'])) {
                unset($formfields['password']);
                
            }else{
                $formfields['password']= Hash::make( $formfields['password']);
            }
            $u_formfields = $formfields;
            unset($u_formfields["ice"],
                $u_formfields["permis"],
                $u_formfields["telephone"],
                $u_formfields["adresse"],
                $u_formfields["cin"],
                $u_formfields["societe"],
            );
            
           
            unset($c_formfields["nom"],
                $c_formfields["prenom"],
                $c_formfields["email"],
                $c_formfields["adresse"],
            );
                
            $user->fill($u_formfields)->save();
            $user->client->fill($c_formfields)->save();
        }
        return redirect()->route('client.profile')->with('succes','profile updated successfully');
    }

    public function destroy(User $user,Request $request){
        $user->delete();
        Auth::logout();

        
        $request->session()->invalidate();

     
        $request->session()->regenerateToken();
        return  redirect()->route('client.login');
    }

    public function rentShow(Voiture $voiture){
        return view('client.rent_voiture',compact('voiture'));
    }

    public function rent(Voiture $voiture,VoitureResirvationRequest $request,){
        $formfields = $request->validated();
        $client =  User::find(Auth::id())->client;
        $formfields['statut'] = 'en attente';
        $voiture->clients()->attach($client,$formfields);
        return redirect()->route('client.index')->with('succes','resirvation added successfully.');
              
    }
    
}


