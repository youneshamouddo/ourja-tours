@extends('layouts.dashboard')


@section('title')
{{$user->prnom}} info
@endsection

@section('content')
<div class="container container-show-car">
    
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
                No adresse  yet
            @else
            {{$user->client->adresse}}
            @endempty
        </p>
    </div>
    <div>
        <h3 class="d-inline-block text-dark">permis:</h3>
        <p class="d-inline-block font-weight-bold ml-3">
            @empty($user->client->permis)
                No permis  yet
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
                No passeport yet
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
                No societe  yet
            @else
            {{$user->client->societe}}
            @endempty
        </p>
    </div>
    <div>
        <h3 class="d-inline-block text-dark">cin:</h3>
        <p class="d-inline-block font-weight-bold ml-3">
            @empty($user->client->cin)
                No cin  yet
            @else
            {{$user->client->cin}}
            @endempty
        </p>
    </div>
    <div>
        <h3 class="d-inline-block text-dark">ice:</h3>
        <p class="d-inline-block font-weight-bold ml-3">
            @empty($user->client->ice)
                No ice  yet
            @else
            {{$user->client->ice}}
            @endempty
        </p>
    </div>
    @endif
    
</div>

@endsection