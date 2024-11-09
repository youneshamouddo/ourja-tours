@extends('layouts.dashboard')
@section('styles')
<style>
    
</style>
@endsection
@section('content')
<div class="container mt-5">
    <!-- Fournisseur Information Card -->
    <div class="card shadow-sm mb-4">
        <div class="card-header bg-primary text-white">
            <h5 class="mb-0">Détails du Fournisseur</h5>
        </div>
        <div class="card-body">
            <!-- Fournisseur Information -->
            <div class="row">
                <div class="col-md-6">
                    <h5 class="text-muted">Type:</h5>
                    <p class="font-weight-bold">{{ $fournisseur->fournisseurs }}</p>
                </div>
                <div class="col-md-6">
                    <h5 class="text-muted">Prénom et nom:</h5>
                    <p class="font-weight-bold">{{ $fournisseur->name }}</p>
                </div>
            </div>
    
            <div class="row">
                <div class="col-md-6">
                    <h5 class="text-muted">Adresse:</h5>
                    <p class="font-weight-bold">{{ $fournisseur->adresse ?? "Non renseigné" }}</p>
                </div>
                <div class="col-md-6">
                    <h5 class="text-muted">Téléphone:</h5>
                    <p class="font-weight-bold">{{ $fournisseur->telephone ?? "Non renseigné" }}</p>
                </div>
            </div>
    
            <div class="row">
                <div class="col-md-6">
                    <h5 class="text-muted">Contact:</h5>
                    <p class="font-weight-bold">{{ $fournisseur->contact ?? "Non renseigné" }}</p>
                </div>
            </div>
    
            <!-- Fournisseur Action Buttons -->
            <div class="container mt-4 d-flex justify-content-center">
                <a href="{{ route('fournisseurs.edit', $fournisseur) }}" class="btn btn-primary ">Modifier les informations du fournisseur.</a>
                <form method="POST" action="{{ route('fournisseurs.delete', $fournisseur) }}" class="d-inline">
                    @method('delete')
                    @csrf
                    <button type="submit" class="ml-5 btn btn-danger">Supprimer le fournisseur</button>
                </form>
            </div>
        </div>
    </div>
    
    <!-- Fournisseur Transactions Card -->
    @if (count($fournisseur->transactions) > 0)
        <div class="card shadow-sm mb-4">
            <div class="card-header bg-success text-white">
                <h5 class="mb-0">Transactions du Fournisseur</h5>
            </div>
            <div class="card-body">
                <div class="table-responsive">
                    <table class="table table-bordered table-striped text-center" id="dataTable">
                        <thead class="table-light">
                            <tr>
                                <th>Prix (DH)</th>
                                <th>Date d'ajout</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            @foreach ($fournisseur->transactions as $transaction)
                                <tr>
                                    <td>{{ $transaction->price }} DH</td>
                                    <td>{{ \Carbon\Carbon::parse($transaction->created_at)->format('d/m/Y') }}</td>
                                    <td>
                                        <a href="{{ route('transactions.edit', $transaction) }}" class="btn btn-primary btn-sm">Mettre à jour</a>
                                        <form method="POST" action="{{ route('transactions.delete', $transaction) }}" class="d-inline">
                                            @method('delete')
                                            @csrf
                                            <button type="submit" class="btn btn-danger btn-sm">Supprimer</button>
                                        </form>
                                    </td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                </div>

                <!-- Add Transaction Button Inside the Transactions Card -->
                <div class="text-center mt-4">
                    <a href="{{ route('transactions.create', $fournisseur) }}" class="btn btn-success">Ajouter une Transaction</a>
                </div>
            </div>
        </div>
    @else
        <p class="text-danger">Ce fournisseur n'a pas de transactions.</p>
    @endif
</div>
@endsection

@section('title')
    Toutes les informations et les transactions du fournisseur : {{$fournisseur->name}}
@endsection

@section('scripts')
    <script>
        $('#dataTable').DataTable({
    "language": {
        "sEmptyTable": "Aucune donnée disponible dans le tableau",
        "sInfo": "Affichage de _START_ à _END_ sur _TOTAL_ éléments",
        "sInfoEmpty": "Affichage de 0 à 0 sur 0 élément",
        "sInfoFiltered": "(filtré de _MAX_ éléments au total)",
        "sInfoPostFix": "",
        "sLengthMenu": "Afficher _MENU_ éléments",
        "sLoadingRecords": "Chargement...",
        "sProcessing": "Traitement...",
        "sSearch": "Rechercher&nbsp;:",
        "sZeroRecords": "Aucun élément correspondant trouvé",
        "oPaginate": {
            "sFirst": "Premier",
            "sPrevious": "Précédent",
            "sNext": "Suivant",
            "sLast": "Dernier"
        },
        "oAria": {
            "sSortAscending": ": activer pour trier la colonne par ordre croissant",
            "sSortDescending": ": activer pour trier la colonne par ordre décroissant"
        }
    }
});
    </script>
@endsection
