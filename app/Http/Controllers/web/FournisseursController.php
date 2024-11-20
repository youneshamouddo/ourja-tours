<?php

namespace App\Http\Controllers\web;

use App\Models\Fournisseur;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\Controller;
use App\Http\Requests\FournisseurRequest;


class FournisseursController extends Controller
{
    public function __construct()
    {
        $this->middleware(['auth', 'admin','can:access-fournisseur']);
    }
   public function create(){
       return view('fournisseurs.create');
   }
   public function show(Fournisseur $fournisseur){
       
       return view('fournisseurs.show',compact('fournisseur'));
   }
   public function store(FournisseurRequest $request){
       $fournisseur = Fournisseur::create($request->validated());
       $id = $fournisseur->id;
       return redirect()->route('transactions.create',compact('id'))->with('succes','Fournisseur ajouté avec succès.');
   }
   public function edit(Fournisseur $fournisseur){
       return view('fournisseurs.edit',compact('fournisseur'));
   }
   public function update(FournisseurRequest $request,Fournisseur $fournisseur){
       $fournisseur->fill($request->validated())->save();
       return redirect()->route('fournisseurs.show',$fournisseur)->with('succes',"Les informations du fournisseur mises à jour avec succès");
   }
   public function destroy(Fournisseur $fournisseur){
       $fournisseur->delete();
       return redirect()->route('transactions.index')->with('succes',"Le fournisseur $fournisseur->name supprimé avec succès.");
   }
}