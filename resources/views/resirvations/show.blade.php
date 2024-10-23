@extends('layouts.dashboard')
@section('content')
<div class="container mt-4 ">
    <div>
        <h3 class="d-inline text-dark">Voiture:</h3>
        <p class="d-inline font-weight-bold ml-3">
            <a href="{{route('voitures.show',$voiture)}}">{{$voiture->marque}} {{$voiture->modele}}</a>
        </p>

    </div>
   <div class="mt-3">
        <h3 class="text-dark d-inline">client:</h3>
        <p class=" d-inline font-weight-bold ml-3">
            <a href="{{route('clients.client',$client->user)}}">{{$client->user->nom}} {{$client->user->prenom}}</a>
        </p>
   </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">Date debut resirvation:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$resirvation->date_debut}}</p>

    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">Date fin resirvation:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$resirvation->date_fin}}</p>

    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">lieu prise:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$resirvation->lieu_prise}}</p>
    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">lieu retour:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$resirvation->lieu_retour}}</p>
    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">statut:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$resirvation->statut}}</p>
    </div>
</div>



@if ($resirvation->statut !== "confirm" && $resirvation->statut !== "cancel")
    <div class="container mt-4 d-flex">
        <h3 class="d-inline text-dark">change statut to:</h3>
        <form  class="ml-3" method="POST" action="{{route('resirvations.statut',$resirvation->id)}}">
            @method('patch')
            @csrf
            <input type="text" name="statut" value="confirm" hidden>
            <button class=" btn btn-success">Confirm</button>
        </form>
    
        <form class="ml-3" method="POST" action="{{route('resirvations.statut',$resirvation->id)}}">
            @method('patch')
            @csrf
            <input type="text" name="statut" value="cancel" hidden>
            <button class="btn btn-danger">Cancel</button>
        </form>
    </div>
    
@endif



@endsection

@section('title')
    resirvation info
@endsection