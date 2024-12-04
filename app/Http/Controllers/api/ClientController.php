<?php

namespace App\Http\Controllers\api;

use App\Models\Client;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Requests\ClientRequest;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;


class ClientController extends Controller
{
    public function index()
    {
        $clients = Client::with('user')->get();
        return response()->json([
            "success" => true,
            "message" => "Les clients ont été récupérés avec succès.",
            "clients" => $clients,
        ]);
    }

    public function show(Client $client)
    {
        $client->load('user');

        
        

        return response()->json([
            "success" => true,
            "message" => "Le client a été récupéré avec succès.",
            "data" => $client,
        ]);
    }


    public function update(ClientRequest $request)
    {
        $formfields = $request->validated();
        if(!empty($request->password)){
            $formfields["password"] = Hash::make($request->password );
        }
        $user =auth()->user();
        $client =   $user->client;

        if ($request->hasFile('permis_image')) {
            $formfields['permis_image'] = $request->file('permis_image')->store('images', 'private');
        }

        if ($request->hasFile('cin_image')) {
            $formfields['cin_image'] = $request->file('cin_image')->store('images', 'private');
        }

        if ($request->hasFile('passeport_image')) {
            $formfields['passeport_image'] = $request->file('passeport_image')->store('images', 'private');
        }
        $client->fill($formfields)->save();
        $user->fill($formfields)->save();
        return response()->json([
            'succès' => true,
            'message' => 'Les informations du client ont été mises à jour avec succès.',
            'client' => $client,
        ], 200);
    }

    public function destroy(){
        $client =   Client::find(auth()->user()->id);
        $client->delete();
        return response()->json([
            'success' => true,
            'message' => 'Compte supprimé avec succès.',
        ]);
    }

    public function deleteByAdmin(Client $client){
        $client->user->delete();
        return response()->json([
            'success' => true,
            'message' => 'Compte supprimé avec succès.',
        ]);
    }
}
