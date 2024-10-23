@extends('layouts.dashboard')
@section('content')
    

<div class="container mt-4">
        
    <form method="POST" action="{{ route('options.store') }}" class="w-75 mx-auto" enctype="multipart/form-data">
        @csrf
        
       
        <div class="form-group">
            <label for="name">name:</label>
            <input  placeholder="Enter name" type="text" class="form-control" id="name" name="name" value="{{ old('name') }}">
        </div>
        
        <div class="form-group">
            <label for="prix">Prix:</label>
            <input placeholder="Enter prix" type="text" class="form-control" id="prix" name="prix" value="{{ old('prix') }}">
        </div>
        
        <div class="form-group">
            <label for="img">image:</label>
            <input type="file" class="form-control" id="img" name="img" value="{{ old('img') }}" accept="image/png, image/jpeg">
        </div>
        <input type="submit" class="btn btn-primary">
    </form>
</div>
@endsection
@section('title')
    Add option supplementaire
@endsection