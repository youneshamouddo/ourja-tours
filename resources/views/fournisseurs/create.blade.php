@extends('layouts.dashboard')
@section('content')
<div class="container mt-4">
        
    <form method="POST" action="{{ route('fournisseurs.store') }}" class="w-75 mx-auto">
        @csrf
        
        <div class="form-group">
            <label for="fournisseurs">Type Fournisseur:</label>
            <input placeholder="Enter type" type="text" class="form-control" id="fournisseurs" name="fournisseurs" value="{{ old('fournisseurs') }}">
        </div>
        
        <div class="form-group">
            <label for="name">Name:</label>
            <input placeholder="Enter nom" type="text" class="form-control" id="name" name="name" value="{{ old('name') }}">
        </div>
        
        <div class="form-group">
            <label for="adresse">Adresse:</label>
            <input placeholder="Enter adresse" type="text" class="form-control" id="adresse" name="adresse" value="{{ old('adresse') }}">
        </div>
        
        <div class="form-group">
            <label for="telephone">Telephone:</label>
            <input  placeholder="Enter Telephone" type="tel" class="form-control" id="telephone" name="telephone" value="{{ old('telephone') }}">
        </div>
        
        <div class="form-group">
            <label for="contact">Contact:</label>
            <input placeholder="contact" type="text" class="form-control" id="contact" name="contact" value="{{ old('contact') }}">
        </div>
        
        <button type="submit" class="btn btn-primary">Add fourniseur</button>
    </form>
</div>
@endsection

@section('title')
    Create fournisseur
@endsection