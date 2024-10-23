@extends('layouts.dashboard')
@section('content')


<form method="POST" action="{{ route('transactions.update', $transaction) }}">
@method('put')
@csrf

<div class="form-group">
    
        <label  for="fournisseur_id">Fournisseur:</label>
        <input hidden type="text" name="fournisseur_id" value="{{$transaction->fournisseur->id}}" >    
        <select  id="fournisseur_id" class="mx-auto form-control w-75" disabled>
            <option>{{ $transaction->fournisseur->name }} - {{ $transaction->fournisseur->fournisseurs }}</option>
        </select>
</div>

<div class="form-group">
    <label for="price">Prix:</label>
    <input placeholder="Update price" type="text" name="price" id="price" value="{{ old('price', $transaction->price) }}" class="mx-auto form-control w-75">
</div>

<button type="submit" class="btn btn-primary">Update</button>
</form>

@endsection

@section('title')
    Edit transaction 
@endsection

@section('style')
    #007bff
@endsection