@extends('layouts.dashboard')
@section('content')
<div class="mx-0 d-flex justify-content-around mb-5" > 
    <a href="{{route('marques.create')}}" class="mt-3 btn btn-success">Ajouter une marque</a>
</div>
<div class="mx-0 d-flex flex-wrap justify-content-around"> <!-- Use flex-wrap to allow wrapping -->
    @if (count($marques) > 0)
        @foreach ($marques as $marque)
            <div class="card shadow mb-4 w-25 m-2"> <!-- Add margin to the card for spacing -->
                <div class="card-header py-3 d-flex flex-row align-items-center justify-content-between">
                    <h6 class="m-0 font-weight-bold text-primary">
                        <a href="">{{ $marque->nom }}</a>
                    </h6>
                    <div class="dropdown no-arrow">
                        <a class="dropdown-toggle" href="#" role="button" id="dropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                            <i class="fas fa-ellipsis-v fa-sm fa-fw text-gray-400"></i>
                        </a>
                        <div class="dropdown-menu dropdown-menu-right shadow animated--fade-in" aria-labelledby="dropdownMenuLink">
                            <div class="dropdown-header">Options:</div>
                            <a class="dropdown-item" href="{{route('marques.edit', $marque)}}">Mettre à jour les informations du marque</a>
                            <form method="POST" action="{{route('marques.delete',$marque)}}">
                                @method('delete')
                                @csrf
                                <input type="submit" value="Supprimer la marque" class="dropdown-item">
                            </form>
                            <div class="dropdown-divider"></div>
                            <a class="dropdown-item" href="#">Afficher les voitures de cette marque.</a> 
                        </div>
                    </div>
                </div>

                <div class="card-body">
                    <img class="img-fluid rounded border border-3" src="{{ asset('storage/' . $marque->image) }}" alt="voiture">
                </div>
            </div>
        @endforeach
    @endif
</div>

@endsection

@section('title')
    Parc de voiture
@endsection