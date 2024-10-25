@extends('layouts.dashboard')
@section('content')
<div class="mx-0 d-flex justify-content-around mb-5" > 
    <a href="{{route('voitures.create',$marque)}}" class="mt-3 btn btn-success">Ajouter une voiture à la marque {{$marque->nom}}</a>
</div>
<div class="mx-0 d-flex flex-wrap justify-content-around">
     <!-- Use flex-wrap to allow wrapping -->
    @if (count($marque->voitures) > 0)
    
        @foreach ($marque->voitures as $voiture)
            <div class="card shadow mb-4 w-25 m-2"> <!-- Add margin to the card for spacing -->
                <div class="card-header py-3 d-flex flex-row align-items-center justify-content-between">
                    <h6 class="m-0 font-weight-bold text-primary">
                        {{ $voiture->modele }}
                    </h6>
                    <div class="dropdown no-arrow">
                        <a class="dropdown-toggle" href="#" role="button" id="dropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                            <i class="fas fa-ellipsis-v fa-sm fa-fw text-gray-400"></i>
                        </a>
                        <div class="dropdown-menu dropdown-menu-right shadow animated--fade-in" aria-labelledby="dropdownMenuLink">
                            <div class="dropdown-header">Options:</div>
                            <a class="dropdown-item" href="{{ route('voitures.show', [$marque, $voiture]) }}">Afficher les informations de la voiture.</a>
                        </div>
                    </div>
                </div>

                <div class="card-body">
                    <img class="img-fluid rounded custom-img-voiture" src="{{ asset('storage/' . $voiture->img) }}" alt="voiture">
                    
                </div>
            </div>
        @endforeach
    @endif
</div>

@endsection

@section('title')
    Toutes les voitures de la marque {{$marque->nom}}
@endsection