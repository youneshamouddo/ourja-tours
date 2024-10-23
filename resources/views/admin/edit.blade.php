@extends('layouts.dashboard')
@section('content')
<form  method="POST" action="{{route('admin.update',Auth::user()->id)}}" class="w-75 mx-auto">
    @method('put')
    @csrf
    
    <div class="form-group">
        <label >Nom:</label>
        <input placeholder="Enter nom" type="text" class="form-control" name="nom" value="{{ old('nom',Auth::user()->nom) }}">
    </div>
    
    <div class="form-group">
        <label >Prenom:</label>
        <input placeholder="Enter prenom" type="text" class="form-control"  name="prenom" value="{{ old('prenom',Auth::user()->prenom) }}">
    </div>
    
    <div class="form-group">
        <label for="adresse">Adresse Email:</label>
        <input placeholder="Enter adresse email" type="email" class="form-control"  name="email" value="{{ old('email',Auth::user()->email) }}">
    </div>
    
    <div class="form-group">
        <label >New Password:</label>
        <input  placeholder="Enter New Password" type="password" class="form-control"  name="password" >
    </div>
    
    <div class="form-group">
        <label >Password:</label>
        <input placeholder="confirm password" type="password" class="form-control"  name="password_confirmation"  >
    </div>
    
    <button type="submit" class="btn btn-primary">update profile</button>
</form>
@endsection

@section('title')
    Update profile
@endsection