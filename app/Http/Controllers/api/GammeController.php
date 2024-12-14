<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Gamme;
use Illuminate\Http\Request;

class GammeController extends Controller
{

    public function __construct()
    {
        $this->middleware('admin');

        
    }


    public function index(){
        $gammes = Gamme::all();

        return response()->json([
            'success' => true,
            'message' => 'Gammes récupérées avec succès.',
            'gammes' => $gammes,
        ]);
    }

    public function store(Request $request)
    {
        $validatedData = $request->validate([
            "nom" => "required|string"
        ]);

        $gamme = Gamme::create($validatedData);

        return response()->json([
            'success' => true,
            'message' => 'La gamme a été créée avec succès.',
            'gamme' => $gamme ,
        ]);
    }


    public function update(Request $request,Gamme $gamme){
        $validatedData = $request->validate([
            "nom" => "required|string"
        ]);

        $gamme->fill($validatedData);
        $gamme->save();

        return response()->json([
            'success' => true,
            'message' => 'La gamme a été modifier avec succès.',
            'gamme' => $gamme ,
        ]);
    }

    public function destroy(Gamme $gamme){
        $gamme->delete();

        return response()->json([
            'success' => true,
            'message' => 'La gamme a été supprimée avec succès.',
        ]);

    }
}
