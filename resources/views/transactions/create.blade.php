@extends('layouts.dashboard')
@section('content')
    

<form method="POST" action="{{ route('transactions.store') }}" class="mt-4 w-75 mx-auto">
    @csrf

    @if (!$id)
        <div class="form-group">
            
            @if(count($fournisseurs) > 0)
                <label  for="fournisseur_id"> Select Fournisseur:</label>
                <select name="fournisseur_id" id="fournisseur_id" class=" form-control ">
                    @foreach ($fournisseurs as $fournisseur)
                        <option value="{{ $fournisseur->id }}">{{ $fournisseur->name }} - {{ $fournisseur->fournisseurs }}</option>
                    @endforeach
                </select>
                <small class="form-text text-muted">Or <a href="{{ route('fournisseurs.create') }}">add fournisseur</a></small>
            @else
                <p>No fournisseurs available. <a href="{{ route('fournisseurs.create') }}">Add fournisseur</a></p>
            @endif
        </div>
        
        <div class="form-group">
            <label for="price">Prix:</label>
            <input placeholder="Enter pirce" type="text" name="price" id="price" value="{{ old('price') }}" class=" form-control ">
        </div>

        <button type="submit" class="btn btn-primary">Submit</button>

    @else
        
        <input hidden type="text" name="fournisseur_id" value="{{ $fournisseurs[0]->id }}">
        <label  for="fournisseur_id">Fournisseur:</label>
        <select disabled id="fournisseur_id" class=" form-control ">
           
            <option >{{ $fournisseurs[0]->name }} - {{ $fournisseurs[0]->fournisseurs }}</option>
            
        </select>
        <div class="form-group">
            <label for="price">Prix:</label>
            <input placeholder="Enter pirce" type="text" name="price" id="price" value="{{ old('price') }}" class="mx-auto form-control w-75">
        </div>

        <button type="submit" class="btn btn-primary">Submit</button>
    @endif
</form>

@endsection

@section('title')
    Add transaction to fourniseure
@endsection

@section('style')
    #007bff
@endsection