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

        
<div class="p-5">
    <div class="text-center">
        <h1 class="h4 text-gray-900 mb-4">Créer un nouveau compte administrateur</h1>
    </div>
    
    <form class="user" action="{{route('admin.store')}}" method="POST">
        @csrf
        <div class="form-group row">
            <div class="col-sm-6 mb-3 mb-sm-0">
                <input type="text" name="nom" value="{{old('nom')}}" class="form-control form-control-user" id="exampleFirstName" placeholder="Nom">
            </div>
            <div class="col-sm-6">
                <input type="text" name="prenom" value="{{old('prenom')}}"  class="form-control form-control-user" id="exampleLastName" placeholder="Prenom">
            </div>
        </div>
        <div class="form-group">
            <input type="email" name="email" value="{{old('email')}}" class="form-control form-control-user" id="exampleInputEmail" placeholder=" Address Email">
        </div>
        <div class="form-group row">
            <div class="col-sm-6 mb-3 mb-sm-0">
                <input name="password" type="password" class="form-control form-control-user" id="exampleInputPassword" placeholder="Mot de passe">
            </div>
            <div class="col-sm-6 mb-3 mb-sm-0">
                <input name="password_confirmation" type="password" class="form-control form-control-user"  placeholder="Confirm le mot de passe">
            </div>
            
        </div>

        <div class="form-group">
            <label>Permissions:</label>
            <div class="row">
                @foreach ($permissions as $permission)
                <div class="col-md-4 mb-3">
                    <div class="card permission-card">
                        <div class="card-body">
                            <input class="form-check-input" type="checkbox" name="permissions[]" value="{{$permission->id}}" id="perm{{$permission->id}}" hidden>
                            <label class="form-check-label" for="perm{{$permission->id}}">{{$permission->title}}</label>
                        </div>
                    </div>
                </div>
                @endforeach
                
                
            </div>
            <small class="form-text text-muted">Choisissez les autorisations pour ce compte administrateur.</small>
        </div>
        
        
        
        
        
        
        <input value="Enregistrer" type="submit" class="btn btn-primary btn-user btn-block">
            
        
        
    </form>
    
    
</div>
             
  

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

@section('title')
    Créer un compte administrateur
@endsection