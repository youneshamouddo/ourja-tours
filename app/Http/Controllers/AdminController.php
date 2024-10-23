<?php

namespace App\Http\Controllers;

use App\Http\Requests\AdminLoginRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Http\Requests\AdminRegisterRequest;
use App\Http\Requests\AdminUpdateRequest;

class AdminController extends Controller
{
    public function __construct()
    {
        
        $this->middleware('guest')->only(['showLogin','login']);
    }

    public function create(){
        return view('admin.create');
    }

    public function store(AdminRegisterRequest $request){
        $formfields =   $request->validated();
        $formfields['type'] = 'admin';
        $formfields['password'] =  Hash::make($formfields['password']);
        User::create($formfields);
        return redirect()->route('admin.showAdmins')->with('succes','admin added succesfully');
    }

    public function showLogin(){
        return view('admin.login');
    }

    public function login(AdminLoginRequest $request)

    {
        
        $credentials = $request->validated();
        
        // Attempt to log in the user
        if (Auth::attempt($credentials)) {
            // Check if the logged-in user is an admin
            if (Auth::user()->type !== 'admin') {
                Auth::logout();
                return back()->withErrors([
                    'email' => 'Access denied. Only administrators can log in.',
                ]);
            }

            $request->session()->regenerate();
            return redirect('/dashboard');
        }

        return back()->withErrors([
            'email' => 'The provided credentials do not match our records.',
        ])->withInput(['email'=>$request->input('email')]);
    }
    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('admin.showLogin');
    }
    public function showClients(){
        $clients = User::where('type', 'client')->get();
        return view('client.clients',compact('clients'));
    }
    public function destroy(User $client){
        $client->delete();
        return redirect()->route('clients.showClients')->with('succes','client deleted succesfully');
    }

    public function showAdmins(){
        $admins = User::where('type', 'admin') 
            ->where('id', '!=', Auth::id())
            ->get();
        return view('admin.index',compact('admins'));
    }

    

    public function showAdmin(){
        return view('admin.show');
    }

    public function edit(){
        return view('admin.edit');
    }

    public function update(AdminUpdateRequest $request,User $admin){
        $validatedData = $request->validated();
        if (empty($validatedData['password'])) {
            unset($validatedData['password']);
        }else{
            $validatedData['password']= Hash::make( $validatedData['password']);
        }

        
        $admin->fill($validatedData)->save();
        return redirect()->route('admin.show')->with('succes', 'Profile updated successfully.');
    }

    public function destroyCurrentAdmin(Request $request,User $admin){
        $admin->delete();
        Auth::logout();

        
        $request->session()->invalidate();

     
        $request->session()->regenerateToken();
        return  redirect()->route('admin.login');
    }

    public function showClient(User $user){
        return view('client.show_client',compact('user'));
    }

}
