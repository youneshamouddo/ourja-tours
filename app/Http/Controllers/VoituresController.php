<?php

namespace App\Http\Controllers;

use App\Models\Voiture;
use Illuminate\Http\Request;
use App\Http\Requests\VoitureRequest;
use App\Http\Requests\VoitureUpdateRequest;

class VoituresController extends Controller
{
    public function __construct()
    {
        
    }
    

    public function show(Voiture $voiture){
        return view('voitures.show',compact('voiture'));
    }

    public function create(){
        return view('voitures.create');
    } 

    public function store(VoitureRequest $request){
        
        $formfields = $request->validated();
        if ($request->hasFile('img')) {
            $formfields['img'] = $request->file('img')->store('images', 'public');
        }
        Voiture::create($formfields);
        return redirect()->route('voitures.index');
    }

    public function edit(Voiture $voiture){
        return view('voitures.edit',compact('voiture'));
    }

    public function update(VoitureUpdateRequest $request,Voiture $voiture){
        $formfields = $request->validated();
        if ($request->hasFile('img')) {
            $formfields['img'] = $request->file('img')->store('images', 'public');
        }
        $voiture->fill($formfields)->save();
        return redirect()->route('voitures.index')->with('succes','voiture updated succesfully');;
    }

    public function destroy(Voiture $voiture){
        $voiture->delete();
        return redirect()->route('voitures.index')->with('succes','voiture deleted succesfully');
    }

}
