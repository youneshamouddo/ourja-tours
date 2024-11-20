<?php

namespace App\Http\Controllers\web;

use App\Models\User;
use App\Models\Permission;
use Illuminate\Http\Request;
use App\Http\Requests\AdminRequest;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Http\Requests\AdminLoginRequest;
use App\Http\Requests\AdminUpdateRequest;

class AdminController extends Controller
{
    public function __construct()
    {
        $this->middleware(['auth', 'admin'])->except(['showLogin','login']);
        $this->middleware(['can:access-admins'])->except(['showLogin','login','logout']);
        $this->middleware('guest')->only(['showLogin','login']);
    }

    public function create(){
        $permissions = Permission::where('id', '!=', '1')->get();
        return view('admin.create',compact('permissions'));
    }

    public function store(AdminRequest $request){
        
        $formfields =   $request->validated();
        $formfields['type'] = 'admin';
        $formfields['password'] =  Hash::make($formfields['password']);
        $user = User::create($formfields);
        if (isset($formfields['permissions'])) {
            $user->permissions()->attach($formfields['permissions']);
        }
        return redirect()->route('admin.showAdmins')->with('succes','Administrateur ajouté avec succès.');
    }

    public function showLogin(){
        return view('admin.login');
    }

    public function login(AdminLoginRequest $request){
        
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
    public function destroy(User $admin){
        $admin->delete();
        return redirect()->route('admin.showAdmins')->with('succes',"L'administrateur $admin->prenom a été supprimé avec succès.");
    }

    public function showAdmins(){
        $admins = User::where('type', 'admin')
        ->where('id', '!=', Auth::id())
        ->whereDoesntHave('permissions', function ($query) {
            $query->where('permission_id', 1); // Exclude users with super user permission (ID 1)
        })
        ->get();

        $permissions = Permission::where('id', '!=', '1')->get();
        return view('admin.index',compact('admins','permissions'));
    }

    

    public function showAdmin(){
        return view('admin.show_current_admin');
    }

    public function showOtherAdmin(User $admin){
        return view('admin.show_other_admin',compact('admin'));
    }

    public function edit(User $admin){
        $permissions = Permission::where('id', '!=', '1')->get();
        return view('admin.edit',compact('admin','permissions'));
    }

    public function update(AdminRequest $request,User $admin){
        $validatedData = $request->validated();
        if (empty($validatedData['password'])) {
            unset($validatedData['password']);
        }else{
            $validatedData['password']= Hash::make( $validatedData['password']);
        }
        $admin->fill($validatedData)->save();
        $admin->permissions()->sync($request->permissions ?? []);
        return redirect()->route('admin.showOtherAdmin',$admin)->with('succes', 'Les informations de cet administrateur ont été mises à jour avec succès.');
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
