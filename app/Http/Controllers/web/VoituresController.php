<?php

namespace App\Http\Controllers\web;

use App\Models\Marque;
use App\Models\Voiture;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Requests\VoitureRequest;
use App\Http\Requests\VoitureUpdateRequest;

class VoituresController extends Controller
{
    public function __construct()
    {
        $this->middleware(['auth', 'admin','can:access-vehicules']);
    }
    
    public function index(Marque $marque){
        return view('voitures.marque_voitures',compact('marque'));
    }

    public function show(Marque $marque,Voiture $voiture){
        return view('voitures.show_voiture',compact('voiture','marque'));
    }

    public function create(Marque $marque){
        return view('voitures.create_voiture',compact('marque'));
    } 

    public function store(VoitureRequest $request,Marque $marque){
        
        $formfields = $request->validated();
        $formfields['marque_id'] = $marque->id;
        if ($request->hasFile('img')) {
            $formfields['img'] = $request->file('img')->store('images', 'public');
        }
        Voiture::create($formfields);
        return redirect()->route('voitures.index',$marque)->with("succes", "Voiture ".$formfields['modele']." créée avec succès pour la marque $marque->nom.");
    }

    public function edit(Marque $marque,Voiture $voiture){
        return view('voitures.edit_voiture',compact('marque','voiture'));
    }

    public function update(Marque $marque,Voiture $voiture,VoitureRequest $request){
        $formfields = $request->validated();
        $formfields['marque_id'] = $marque->id;
        if ($request->hasFile('img')) {
            $formfields['img'] = $request->file('img')->store('images', 'public');
        }
        $voiture->fill($formfields)->save();
        return redirect()->route('voitures.show',compact('marque','voiture'))->with('succes',"La voiture $voiture->modele a été mise à jour avec succès.");
    }

    public function destroy(Marque $marque,Voiture $voiture){
        $voiture->delete();
        return redirect()->route('voitures.index',$marque)->with('succes',"La voiture $voiture->modele supprimée avec succès.");
    }

}
