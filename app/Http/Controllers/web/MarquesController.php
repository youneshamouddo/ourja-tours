<?php

namespace App\Http\Controllers\web;

use App\Models\Marque;
use Illuminate\Http\Request;

use App\Http\Controllers\Controller;
use App\Http\Requests\MarqueRequest;

class MarquesController extends Controller
{
    public function __construct()
    {
        $this->middleware(['auth', 'admin','can:access-vehicules']);
    }

    public function index(){
        $marques = Marque::all();
        return view('voitures.index',compact('marques'));
    }

    public function create(){
        return view('voitures.create_marque');
    }
    
    public function store(MarqueRequest $request){
        $formfields = $request->validated();
        if ($request->hasFile('image')) {
            $formfields['image'] = $request->file('image')->store('images', 'public');
        }
        Marque::create($formfields);
        return redirect()->route('marques.index')->with('succes','La marque a été creer avec succès.');
    }

    public function edit(Marque $marque){
        return view('voitures.edit_marque',compact('marque'));
    }
    
    public function update(Marque $marque,MarqueRequest $request){
        $formfields = $request->validated();
        if ($request->hasFile('image')) {
            $formfields['image'] = $request->file('image')->store('images', 'public');
        }
        $marque->fill($formfields)->save();
        return redirect()->route('marques.index')->with('succes',"La marque $marque->nom a été modifier avec succès.");
    }

    public function destroy(Marque $marque){
        $marque->delete();
        return redirect()->route('marques.index')->with('succes','La marque a été supprimer avec succès.');
    }

    
}
