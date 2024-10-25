@extends('layouts.dashboard')
@section('content')
<div class="table-responsive">
    <table class="voiture-info-table table table-bordered table-striped" id="clientTable">
        <thead class="thead-dark">
            <tr>
                <th class="text-center">Marque</th>
                <th class="text-center">Modèle</th>
                <th class="text-center">Couleur</th>
                <th class="text-center">Prix</th>
                <th class="text-center">Kilométrage</th>
                <th class="text-center">Passagers</th>
                <th class="text-center">Bagages</th>
                <th class="text-center">Boîte vitesse</th>
                <th class="text-center">Type carburant</th>
                <th class="text-center">Taxe ({{$voiture->taxe_period}})</th>
                <th class="text-center">Visite technique ({{$voiture->visite_technique_period}})</th>
                <th class="text-center">Assurance ({{$voiture->assurance_period}})</th>
                <th class="text-center">Réparation</th>
                <th class="text-center">Pénalités</th>
                <th class="text-center">Gamme</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td class="text-center">{{$marque->nom}}</td>
                <td class="text-center">{{$voiture->modele}}</td>
                <td class="text-center">{{$voiture->coleur}}</td>
                <td class="text-center">{{$voiture->prix}} / DH</td>
                <td class="text-center">{{$voiture->klm}}</td>
                <td class="text-center">{{$voiture->passagers}}</td>
                <td class="text-center">{{$voiture->bagages}}</td>
                <td class="text-center">{{$voiture->boite_vitesse}}</td>
                <td class="text-center">{{$voiture->carburant}}</td>
                <td class="text-center">{{$voiture->taxe}}</td>
                <td class="text-center">{{$voiture->visite_technique}}</td>
                <td class="text-center">{{$voiture->assurance}}</td>
                <td class="text-center">{{$voiture->reparation}}</td>
                <td class="text-center">{{$voiture->penalite}}</td>
                <td class="text-center">{{$voiture->gamme}}</td>
            </tr>
        </tbody>
        
    </table>
    
</div>
<div class="mx-0 d-flex  mt-4">
    <a href="{{route('voitures.edit',[$marque,$voiture])}}" class="mr-4 btn btn-success">Mettre à jour les informations de cette voiture</a>
    <form action="{{route('voitures.delete',[$marque,$voiture])}}" method="POST">
        @method("delete")
        @csrf
        <input type="submit" class="btn btn-danger" value="Supprimer cette voiture">
    </form>
</div>



@endsection

@section('title')
    Les informations de la voiture {{$voiture->modele}}
@endsection