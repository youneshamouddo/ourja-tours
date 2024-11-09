@extends('layouts.dashboard')
@section('content')
<div class="modal fade" id="deleteModal" tabindex="-1" role="dialog" aria-labelledby="deleteModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content border-0 shadow">
            <div class="modal-header bg-danger text-white">
                <h5 class="modal-title font-weight-bold" id="deleteModalLabel">Supprimer votre compte ?</h5>
                <button type="button" class="close text-white" data-dismiss="modal" aria-label="Fermer">
                    <span aria-hidden="true">×</span>
                </button>
            </div>
            <div class="modal-body">
                Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-dismiss="modal">Annuler</button>
                <form method="POST" action="{{ route('admin.deleteAdmin', $admin) }}" style="display:inline;">
                    @method('delete')
                    @csrf
                    <input type="submit" class="btn btn-danger" value="Supprimer">
                </form>
            </div>
        </div>
    </div>
</div>

<div class="card shadow-sm border-0" style="background: #ffffff; border-radius: 10px;">
    <div class="card-body">
        
        <div class="mb-3">
            <h5 class="text-secondary d-inline">Nom :</h5>
            <span class="font-weight-bold ml-2">{{ $admin->nom }}</span>
        </div>
        
        <div class="mb-3">
            <h5 class="text-secondary d-inline">Prénom :</h5>
            <span class="font-weight-bold ml-2">{{ $admin->prenom }}</span>
        </div>
        
        <div class="mb-3">
            <h5 class="text-secondary d-inline">Email :</h5>
            <span class="font-weight-bold ml-2">{{ $admin->email }}</span>
        </div>
        
        <div class="mb-3">
            <h5 class="text-secondary d-inline">Créé le :</h5>
            <span class="font-weight-bold ml-2">{{ $admin->created_at->format('d/m/Y') }}</span>
        </div>
        
        <div class="mb-3">
            <h5 class="text-secondary d-inline">Mis à jour le :</h5>
            <span class="font-weight-bold ml-2">{{ $admin->updated_at->format('d/m/Y') }}</span>
        </div>

        
        <div class="mt-4 d-flex">
            <a href="{{ route('admin.edit', $admin) }}" class="btn btn-primary mr-3">Modifier cet administrateur</a>
            <button type="button" class="btn btn-danger" data-toggle="modal" data-target="#deleteModal">Supprimer cet administrateur</button>
        </div>
        
    </div>
</div>

@endsection

@section('title')
Les informations de l'administrateur : {{ "$admin->prenom $admin->nom" }}
@endsection
