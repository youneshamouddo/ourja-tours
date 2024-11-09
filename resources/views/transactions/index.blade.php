@extends('layouts.dashboard')

@section('content')
@if (count($transactions) > 0)
<div class="table-responsive">
    <table class="table table-bordered" id="dataTable" width="100%" cellspacing="0">
        <thead>
            <tr>
                <th>Fournisseur</th>
                <th>Nom</th>
                <th>Prix Total</th>
                <th>Nombre de Transactions</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($transactions as $transaction)
                <tr>
                    <td>{{ $transaction->fournisseurs }}</td>
                    <td><a href="{{ route('fournisseurs.show', $transaction->id) }}">{{ $transaction->name }}</a></td>
                    <td>{{ $transaction->total }}</td>
                    <td>{{ $transaction->count }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
</div>
@else
<div class="container">
    <div class="row justify-content-center" style="height: 100vh;">
        <div class="col-md-6 text-center align-self-center">
            <h1 class="display-5">Aucune Transaction</h1>
            <p class="lead">Aucune transaction disponible, <a href="{{ route('transactions.create') }}">ajouter une transaction</a></p>
        </div>
    </div>
</div>
@endif
@endsection

@section('title')
    Toutes les transactions 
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

