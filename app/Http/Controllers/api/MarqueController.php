<?php

namespace App\Http\Controllers\api;

use App\Models\Marque;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Requests\MarqueRequest;

class MarqueController extends Controller
{


    public function __construct()
    {
        $this->middleware('admin');

        
    }


    public function index(){
        $marques = Marque::all();
        return response()->json([
            'success' => true,
            'message' => 'Marques récupérées avec succès.',
            'marques' => $marques
        ]);
    }


    public function show(Marque $marque){
        return response()->json([
            'success' => true,
            'message' => 'Marque récupérée avec succès.',
            'marque' => $marque
        ]);
    }

    public function store(MarqueRequest $request)
    {
            $formfields = $request->validated();


            if ($request->hasFile('image')) {
                $formfields['image'] = $request->file('image')->store('images', 'public');
            }


            $marque = Marque::create($formfields);


            return response()->json([
                'success' => true,
                'message' => 'La marque a été créée avec succès.',
                'marque' => $marque
            ], 201);
    }

    public function update(Marque $marque, MarqueRequest $request)
    {
        
        $formfields = $request->validated();

        
        if ($request->hasFile('image')) {
            $formfields['image'] = $request->file('image')->store('images', 'public');
        }

        
        $marque->fill($formfields);
        $marque->save();

        
        return response()->json([
            'success' => true,
            'message' => "La marque {$marque->nom} a été modifiée avec succès.",
            'marque' => $marque
        ], 200);
    }

    public function destroy(Marque $marque)
    {
        
        $marque->delete();

        
        return response()->json([
            'success' => true,
            'message' => "La marque a été supprimée avec succès.",
        ], 200);
    }




}
