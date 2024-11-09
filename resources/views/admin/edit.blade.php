@extends('layouts.dashboard')

@section('styles')
    <style>
        .permission-card {
            border: 1px solid #ced4da;
            text-align: center;
            border-radius: 0.25rem;
            cursor: pointer;
            transition: background-color 0.2s;
        }

        .permission-card label{
            cursor: pointer;
            user-select: none;
        }

        .permission-card.selected {
            background-color: #28a745; /* Green background for selected state */
            color: white;
        }
    </style>
@endsection

@section('content')
<form method="POST" action="{{ route('admin.update', $admin) }}" class="w-75 mx-auto">
    @method('put')
    @csrf

    <div class="form-group">
        <label>Le nom de l'administrateur :</label>
        <input placeholder="Entrez le nom de l'administrateur" type="text" class="form-control" name="nom" value="{{ $admin->nom }}">
    </div>

    <div class="form-group">
        <label>Le prénom de l'administrateur :</label>
        <input placeholder="Entrez le prénom de l'administrateur" type="text" class="form-control" name="prenom" value="{{ $admin->prenom }}">
    </div>

    <div class="form-group">
        <label>L'adresse email de l'administrateur :</label>
        <input placeholder="Entrez l'adresse email de l'administrateur" type="email" class="form-control" name="email" value="{{ $admin->email }}">
    </div>

    <div class="form-group">
        <label>Nouveau mot de passe :</label>
        <input placeholder="Entrez le nouveau mot de passe" type="password" class="form-control" name="password">
    </div>

    <div class="form-group">
        <label>Confirmer le mot de passe :</label>
        <input placeholder="Confirmez le mot de passe" type="password" class="form-control" name="password_confirmation">
    </div>

    <div class="form-group">
        <label>Permissions:</label>
        <div class="row">
            @foreach ($permissions as $permission)
                <div class="col-md-4 mb-3">
                    <div class="card permission-card {{ $admin->permissions->contains($permission->id) ? 'selected' : '' }}">
                        <div class="card-body">
                            <input class="form-check-input" type="checkbox" 
                                   name="permissions[]" 
                                   value="{{ $permission->id }}" 
                                   id="perm{{ $permission->id }}"
                                   {{ $admin->permissions->contains($permission->id) ? 'checked' : '' }} 
                                   hidden>
                            <label class="form-check-label" for="perm{{ $permission->id }}">{{ $permission->title }}</label>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>
        <small class="form-text text-muted">Choisissez les autorisations pour ce compte administrateur.</small>
    </div>

    <button type="submit" class="btn btn-primary">Mettre à jour les informations</button>
</form>
@endsection

@section('title')
    Mettre à jour les informations de l'administrateur : {{ "$admin->prenom $admin->nom" }}
@endsection

@section('scripts')
    <script>
        document.querySelectorAll('.permission-card').forEach(card => {
            card.addEventListener('click', function() {
                const checkbox = this.querySelector('input[type="checkbox"]');
                checkbox.checked = !checkbox.checked; // Toggle checkbox selection
                this.classList.toggle('selected', checkbox.checked); // Toggle background color
            });
        });
    </script>
@endsection
