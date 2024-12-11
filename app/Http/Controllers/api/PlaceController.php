<?php

namespace App\Http\Controllers\api;

use App\Models\Place;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class PlaceController extends Controller
{

    public function __construct()
    {
        $this->middleware('admin')->except(['index','show']);

        
    }


    public function index(){
        $places = Place::all();
        return response()->json([
            'success' => true,
            'message' => 'places récupérées avec succès.',
            'places' => $places
        ]);
    }


    public function show(Place $place){
        return response()->json([
            'success' => true,
            'message' => 'place récupérée avec succès.',
            'place' => $place
        ]);
    }

    public function store(Request $request)
    {
       
        $validatedData = $request->validate([
            'nom' => 'required|string|max:255',
            'prix' => 'nullable|numeric',     
        ]);

        
        $place = Place::create($validatedData);

        
        return response()->json([
            'success' => true,
            'message' => 'Place créée avec succès.', 
            'place' => $place,
        ], 201); 
    }

    public function update(Request $request,Place $place){
        $validatedData = $request->validate([
            'nom' => 'string|max:255',
            'prix' => 'nullable|numeric',    
        ]);

        $place->fill($validatedData)->save();
        return response()->json([
            'success' => true,
            'message' => 'Place modifier avec succès.', 
            'place' => $place,
        ]); 

    }

    
}

