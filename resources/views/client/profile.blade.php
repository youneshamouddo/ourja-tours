@extends('layouts.app')
@section('hero_display')
    none
@endsection

@section('title')
    profile
@endsection

@section('content')
<div class="container container-show-car">
    <div id="confirmModal" class="modal">
        <div class="modal-content">
            <span class="close" id="closeModal">&times;</span>
            <p>Are you sure you want to delete your account? This action cannot be undone.</p>
            <button class="btn-primary" id="cancelBtn">Cancel</button>
            <form method="POST" action="{{route('client.delete',$user)}}">
                @method('delete')
                @csrf
                <button type="submit" class="w-100 mt-3 btn-danger" id="confirmDeleteBtn">Delete</button>
            </form>
        </div>
    </div>
    <div>
        <h3 class="d-inline-block text-dark">nom:</h3>
        <p class="d-inline-block font-weight-bold ml-3 ">{{$user->nom}}</p>
    </div>
    <div>
        <h3 class="d-inline-block text-dark">Prenom:</h3>
        <p class="d-inline-block font-weight-bold ml-3">{{$user->prenom}}</p>
    </div>
    <div>
        <h3 class="d-inline-block text-dark">email:</h3>
        <p class="d-inline-block font-weight-bold ml-3">{{$user->email}}</p>
    </div>
    <div>
        <h3 class="d-inline-block text-dark">adresse:</h3>
        <p class="d-inline-block font-weight-bold ml-3">
            @empty($user->client->adresse)
                No adresse in your profile 
            @else
            {{$user->client->adresse}}
            @endempty
        </p>
    </div>
    <div>
        <h3 class="d-inline-block text-dark">permis:</h3>
        <p class="d-inline-block font-weight-bold ml-3">
            @empty($user->client->permis)
                No permis in your profile 
            @else
            {{$user->client->permis}}
            @endempty
        </p>
    </div>
    <div>
        <h3 class="d-inline-block text-dark">created at:</h3>
        <p class="d-inline-block font-weight-bold ml-3">{{$user->created_at}}</p>
    </div>
    

    @if ($user->client->type === 'particular')
    <div>
        <h3 class="d-inline-block text-dark">passeport:</h3>
        <p class="d-inline-block font-weight-bold ml-3">
            @empty($user->client->passeport)
                No passeport in your profile
            @else
            {{$user->client->passeport}}
            @endempty
        </p>
    </div>
   
    @else
    
    <div>
        <h3 class="d-inline-block text-dark">societe:</h3>
        <p class="d-inline-block font-weight-bold ml-3">
            @empty($user->client->societe)
                No societe in your profile 
            @else
            {{$user->client->societe}}
            @endempty
        </p>
    </div>
    <div>
        <h3 class="d-inline-block text-dark">cin:</h3>
        <p class="d-inline-block font-weight-bold ml-3">
            @empty($user->client->cin)
                No cin in your profile 
            @else
            {{$user->client->cin}}
            @endempty
        </p>
    </div>
    <div>
        <h3 class="d-inline-block text-dark">ice:</h3>
        <p class="d-inline-block font-weight-bold ml-3">
            @empty($user->client->ice)
                No ice in your profile 
            @else
            {{$user->client->ice}}
            @endempty
        </p>
    </div>
    @endif
    <div class="container mt-4 d-flex">
   
        <a href="{{route('client.edit',$user)}}" class="btn btn-warning no-change">Update your profile</a>
       
        
        <button id="deleteBtn" style="display:inline;" class="ml-3 btn btn-danger no-change">Delete your account</button>
        
    </div>
</div>

@endsection