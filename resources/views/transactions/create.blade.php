@extends('layouts.dashboard')
@section('content')

<form method="POST" action="{{ route('transactions.store') }}" class="mt-4 w-75 mx-auto">
    @csrf

    @if (!$id)
        <div class="form-group">
            <label for="fournisseur_id">Sélectionnez un Fournisseur :</label>
            <select name="fournisseur_id" id="fournisseur_id" class="form-control">
                @foreach ($fournisseurs as $fournisseur)
                    <option value="{{ $fournisseur->id }}">{{ $fournisseur->name }} - {{ $fournisseur->fournisseurs }}</option>
                @endforeach
            </select>
            <small class="form-text text-muted" style="font-size: 0.90rem;">Ou <a href="{{ route('fournisseurs.create') }}">ajouter un fournisseur</a></small>
        </div>
    @else

        <input hidden type="text" name="fournisseur_id" value="{{ $fournisseurs[0]->id }}">
        <label for="fournisseur_id">Fournisseur :</label>
        <select disabled id="fournisseur_id" class="form-control">
            <option>{{ $fournisseurs[0]->name }} - {{ $fournisseurs[0]->fournisseurs }}</option>
        </select>
    @endif
        <div class="form-group">
            <label for="price">Prix :</label>
            <input placeholder="Entrez le prix" step="any" type="number" name="price" id="price" value="{{ old('price') }}" class="form-control">
        </div>

        <button type="submit" class="btn btn-primary">Enregistrer</button>
</form>

@endsection

@section('title')
    Ajouter une transaction au fournisseur
@endsection
