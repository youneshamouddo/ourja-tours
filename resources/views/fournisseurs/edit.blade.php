@extends('layouts.dashboard')
@section('content')
<form  method="POST" action="{{route('fournisseurs.update',$fournisseur)}}" class="w-75 mx-auto">
    @method('put')
    @csrf
    
    <div class="form-group">
        <label for="fournisseurs">Type Fournisseur:</label>
        <input placeholder="Enter type" type="text" class="form-control" id="fournisseurs" name="fournisseurs" value="{{ old('fournisseurs',$fournisseur->fournisseurs) }}">
    </div>
    
    <div class="form-group">
        <label for="name">Name:</label>
        <input placeholder="Enter nom" type="text" class="form-control" id="name" name="name" value="{{ old('name',$fournisseur->name) }}">
    </div>
    
    <div class="form-group">
        <label for="adresse">Adresse:</label>
        <input placeholder="Enter adresse" type="text" class="form-control" id="adresse" name="adresse" value="{{ old('adresse',$fournisseur->adresse) }}">
    </div>
    
    <div class="form-group">
        <label for="telephone">Telephone:</label>
        <input  placeholder="Enter Telephone" type="tel" class="form-control" id="telephone" name="telephone" value="{{ old('telephone',$fournisseur->telephone) }}">
    </div>
    
    <div class="form-group">
        <label for="contact">Contact:</label>
        <input placeholder="contact" type="text" class="form-control" id="contact" name="contact" value="{{ old('contact',$fournisseur->contact) }}">
    </div>
    
    <button type="submit" class="btn btn-primary">update fourniseur</button>
</form>
@endsection

@section('title')
    Update Fournisseur
@endsection