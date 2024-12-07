<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Gamme;
use Illuminate\Http\Request;

class GammeController extends Controller
{
    public function index(){
        $gammes = Gamme::all();

        return response()->json([
            'success' => true,
            'message' => 'Gammes récupérées avec succès.',
            'gammes' => $gammes,
        ]);
    }
}
