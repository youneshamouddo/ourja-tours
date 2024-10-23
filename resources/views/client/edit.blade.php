@extends('layouts.app')

@section('content')
<div class="container container-show-car">

    @if ($errors->any())
        <div class="alert alert-danger">
            <ul class="mb-0">
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif
    <form method="POST" action="{{ route('client.update',$user) }}" class="w-75 mx-auto">
        @method('put')
        @csrf
        
        <div class="form-group">
            <label for="nom">nom:</label>
            <input placeholder="Enter nom" type="text" class="form-control" id="nom" name="nom" value="{{ old('nom',$user->nom) }}">
        </div>
        
        <div class="form-group">
            <label for="prenom">prenom:</label>
            <input placeholder="Enter prenom" type="text" class="form-control" id="prenom" name="prenom" value="{{ old('prenom',$user->prenom) }}">
        </div>
        
        <div class="form-group">
            <label for="email">email:</label>
            <input placeholder="Enter email" type="text" class="form-control" id="email" name="email" value="{{ old('email',$user->email) }}">
        </div>
        
        <div class="form-group">
            <label for="adresse">adresse:</label>
            <input  placeholder="Enter adresse" type="tel" class="form-control" id="adresse" name="adresse" value="{{ old('adresse',$user->client->adresse) }}">
        </div>
        
        <div class="form-group">
            <label for="telephone">telephone:</label>
            <input placeholder="telephone" type="text" class="form-control" id="telephone" name="telephone" value="{{ old('telephone',$user->client->telephone) }}">
        </div>
        <div class="form-group">
            <label for="permis">permis:</label>
            <input placeholder="permis" type="text" class="form-control" id="permis" name="permis" value="{{ old('permis',$user->client->permis) }}">
        </div>
        @if($user->client->type==='particular')
        <div class="form-group">
            <label for="passeport">passeport:</label>
            <input placeholder="passeport" type="text" class="form-control" id="passeport" name="passeport" value="{{ old('passeport',$user->client->passeport) }}">
        </div>
        @else
        <div class="form-group">
            <label for="cin">cin:</label>
            <input placeholder="cin" type="text" class="form-control" id="cin" name="cin" value="{{ old('cin',$user->client->cin) }}">
        </div>
        <div class="form-group">
            <label for="ice">ice:</label>
            <input placeholder="ice" type="text" class="form-control" id="ice" name="ice" value="{{ old('ice',$user->client->ice) }}">
        </div>
        <div class="form-group">
            <label for="societe">societe:</label>
            <input placeholder="societe" type="text" class="form-control" id="societe" name="societe" value="{{ old('societe',$user->client->societe) }}">
        </div>
        @endif
        <div class="form-group">
            <label for="password">New password(if you want to change your password):</label>
            <input placeholder="new password" type="password" class="form-control" id="password" name="password" >
        </div>
        <div class="form-group">
            <label for="password_confirmation">Confirm new password:</label>
            <input placeholder="confirm new password" type="password" class="form-control" id="password_confirmation" name="password_confirmation" >
        </div>
        
        <button type="submit" class="btn btn-primary">Update</button>
    </form>
</div>
@endsection

@section('hero_display')
    none
@endsection

@section('title')
    update profile
@endsection