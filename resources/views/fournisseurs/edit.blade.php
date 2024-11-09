@extends('layouts.dashboard')
@section('content')
<form  method="POST" action="{{route('fournisseurs.update',$fournisseur)}}" class="w-75 mx-auto">
    @method('put')
    @csrf
    
    <div class="form-group">
        <label for="fournisseurs">Le type de fournisseur :</label>
        <input placeholder="Entrer le type" type="text" class="form-control" id="fournisseurs" name="fournisseurs" value="{{ old('fournisseurs',$fournisseur->fournisseurs) }}">
    </div>
    
    <div class="form-group">
        <label for="name">Le nom du fournisseur :</label>
        <input placeholder="Entrer le nom" type="text" class="form-control" id="name" name="name" value="{{ old('name',$fournisseur->name) }}">
    </div>
    
    <div class="form-group">
        <label for="adresse">L'adresse du fournisseur :</label>
        <input placeholder="Entrer l'adresse" type="text" class="form-control" id="adresse" name="adresse" value="{{ old('adresse',$fournisseur->adresse) }}">
    </div>
    
    <div class="form-group">
        <label for="telephone">Le téléphone du fournisseur :</label>
        <input  placeholder="Entrer le téléphone" type="tel" class="form-control" id="telephone" name="telephone" value="{{ old('telephone',$fournisseur->telephone) }}">
    </div>
    
    <div class="form-group">
        <label for="contact">Le contact du fournisseur :</label>
        <input placeholder="Entrer le contact" type="text" class="form-control" id="contact" name="contact" value="{{ old('contact',$fournisseur->contact) }}">
    </div>
    
    <button type="submit" class="btn btn-primary">Mettre à jour les informations du fournisseur</button>
</form>
@endsection

@section('title')
    Mettre à jour les informations du fournisseur
@endsection
