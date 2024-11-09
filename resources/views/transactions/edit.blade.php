@extends('layouts.dashboard')
@section('content')

<form method="POST" action="{{ route('transactions.update', $transaction) }}" class="mt-4 w-75 mx-auto">
    @method('put')
    @csrf

    <div class="form-group">
        <label for="fournisseur_id">Fournisseur:</label>
        <input hidden type="text" name="fournisseur_id" value="{{$transaction->fournisseur->id}}">  
        <select id="fournisseur_id" class="form-control" disabled>
            <option>{{ $transaction->fournisseur->name }} - {{ $transaction->fournisseur->fournisseurs }}</option>
        </select>
    </div>

    <div class="form-group">
        <label for="price">Prix:</label>
        <input placeholder="Update price" step="any" type="number" name="price" id="price" value="{{ old('price', $transaction->price) }}" class="form-control">
    </div>

    <button type="submit" class="btn btn-primary">Mettre à jour</button>
</form>

@endsection

@section('title')
    Mettre à jour  la transaction
@endsection
