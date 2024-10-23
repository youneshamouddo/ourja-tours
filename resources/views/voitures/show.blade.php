@extends('layouts.dashboard')
@section('content')
    

<div class="container mt-4 ">
    <div>
        <h3 class="d-inline text-dark">Marque:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$voiture->marque}}</p>
    </div>
   <div class="mt-3">
        <h3 class="text-dark d-inline">Modele:</h3>
        <p class=" d-inline font-weight-bold ml-3">{{$voiture->modele}}</p>
   </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">Coleur:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$voiture->coleur}}</p>

    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">Prix:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$voiture->prix}}</p>
    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">Klm:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$voiture->klm}}</p>
    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">passagers:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$voiture->passagers}}</p>
    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">bagages:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$voiture->bagages}}</p>
    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">boite vitesse:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$voiture->boite_vitesse}}</p>
    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">carburant:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$voiture->carburant}}</p>
    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">taxe:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$voiture->taxe}}</p>
    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">visite technique:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$voiture->visite_technique}}</p>
    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">assurance:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$voiture->assurance}}</p>
    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">reparation:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$voiture->reparation}}</p>
    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">penalite:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$voiture->penalite}}</p>
    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">gamme de voiture:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$voiture->gamme}}</p>
    </div>
    <div class="mt-3">
        <h3 class=" text-dark">image de voiture:</h3>
        <img class="w-50 img-fluid rounded border  border-3" src="{{asset("storage/".$voiture->img)}}" alt="voiture pic">
    </div>
    <div class="container mt-4 d-flex">
   
        <a href="{{ route('voitures.edit', $voiture) }}" class="btn btn-warning">Update voiture</a>
       
        <form class="ml-3" method="POST" action="{{ route('voitures.delete', $voiture) }}" style="display:inline;">
            @method('delete')
            @csrf
            <button class="btn btn-danger">Delete voiture</button>
        </form>
    </div>
    
</div>
@endsection
@section('title')
    informations de voiture
@endsection

