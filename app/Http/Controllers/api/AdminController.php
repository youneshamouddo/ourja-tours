<?php

namespace App\Http\Controllers\api;
use Illuminate\Support\Facades\Hash;
use App\Http\Controllers\Controller;
use App\Http\Requests\AdminRequest;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function __construct()
    {
        $this->middleware('admin');

        
    }


    public function update(AdminRequest $request)
        {
            $user = auth()->user(); 

            $data = $request->validated();

            if (!empty($data['password'])) {
                $data['password'] = Hash::make($data['password']);
            } else {
                unset($data['password']); 
            }

            $user->update($data);

            return response()->json([
                'success' => true,
                'message' => 'Les informations ont été mises à jour avec succès.',
            ]);
        }


}
