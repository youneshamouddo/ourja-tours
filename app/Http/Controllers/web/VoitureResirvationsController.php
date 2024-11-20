<?php

namespace App\Http\Controllers\web;

use App\Models\Client;
use App\Models\Voiture;
use Illuminate\Http\Request;
use App\Models\VoitureResirvation;
use App\Http\Controllers\Controller;
use App\Http\Requests\StatutRequest;

class VoitureResirvationsController extends Controller
{
    public function index(){
        $voitures = Voiture::all();
        return view('resirvations.index',compact('voitures'));
    }

    public function show($id){
        $resirvation = VoitureResirvation::findOrFail($id);
        $voiture = Voiture::find($resirvation->voiture_id);
        $client = Client::find($resirvation->client_id);
        
        return view('resirvations.show',compact('resirvation','voiture','client'));
    }

    public function chageStatut(VoitureResirvation $resirvation,StatutRequest $request){
        $resirvation->fill($request->validated())->save();
        return redirect()->route('resirvations.index')->with("succes","statut changed succesfully");
    }
    
}
