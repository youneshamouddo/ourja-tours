<?php

namespace App\Http\Controllers;

use App\Models\Fournisseur;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Http\Requests\FournisseurRequest;


class FournisseursController extends Controller
{
    public function __construct()
    {
        
    }
   public function create(){
       return view('fournisseurs.create');
   }
   public function show(Fournisseur $fournisseur){
       
       return view('fournisseurs.show',compact('fournisseur'));
   }
   public function store(FournisseurRequest $request){
       Fournisseur::create($request->validated());
       return redirect()->route('transactions.index')->with('succes','added succesfully');
   }
   public function edit(Fournisseur $fournisseur){
       return view('fournisseurs.edit',compact('fournisseur'));
   }
   public function update(FournisseurRequest $request,Fournisseur $fournisseur){
       $fournisseur->fill($request->validated())->save();
       return redirect()->route('fournisseurs.show',$fournisseur)->with('succes','updated succesfully');
   }
   public function destroy(Fournisseur $fournisseur){
       $fournisseur->delete();
       return redirect()->route('transactions.index')->with('succes','deleted succesfully');
   }
}