<?php

namespace App\Http\Controllers\api;

use App\Models\Place;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class PlaceController extends Controller
{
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

    
}

