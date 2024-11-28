<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Http\Requests\AdminRequest;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function update(AdminRequest $request)
    {
        $user = User::find(auth()->user()->id);
        $user->fill($request->validated())->save();
        return response()->json([
            'success' => true,
            'message' => 'Les informations ont été mises à jour avec succès.',
        ]);
    }

}
