@extends('layouts.dashboard')
@section('content')
    

<div class="container mt-4">
        
    <form method="POST" action="{{ route('voitures.update',$voiture) }}" class="w-75 mx-auto" enctype="multipart/form-data">
        @method('put')
        @csrf
        
        <div class="form-group">
            <label for="marque">marque:</label>
            <input placeholder="Enter marque" type="text" class="form-control" id="marque" name="marque" value="{{ old('marque',$voiture->marque) }}">
        </div>

        <div class="form-group">
            <label for="model">modele:</label>
            <input placeholder="Enter modele" type="text" class="form-control" id="modele" name="modele" value="{{ old('modele',$voiture->modele) }}">
        </div>
        
        <div class="form-group">
            <label for="name">Coleur:</label>
            <input placeholder="Enter coleur" type="text" class="form-control" id="coleur" name="coleur" value="{{ old('coleur',$voiture->coleur) }}">
        </div>
        
        <div class="form-group">
            <label for="prix">Prix:</label>
            <input placeholder="Enter prix" type="text" class="form-control" id="prix" name="prix" value="{{ old('prix',$voiture->prix) }}">
        </div>
        
        <div class="form-group">
            <label for="klm">klm:</label>
            <input  placeholder="Enter klm" type="text" class="form-control" id="klm" name="klm" value="{{ old('klm',$voiture->klm) }}">
        </div>
        
        <div class="form-group">
            <label for="passagers">passagers:</label>
            <input placeholder="passagers" type="text" class="form-control" id="passagers" name="passagers" value="{{ old('passagers',$voiture->passagers) }}">
        </div>

        <div class="form-group">
            <label for="bagages">bagages:</label>
            <input placeholder="bagages" type="text" class="form-control" id="bagages" name="bagages" value="{{ old('bagages',$voiture->bagages) }}">
        </div>

        <div class="form-group">
            <label for="boite_vitesse">boite vitesse:</label>
            <input placeholder="boite vitesse" type="text" class="form-control" id="boite_vitesse" name="boite_vitesse" value="{{ old('boite_vitesse',$voiture->boite_vitesse) }}">
        </div>
        
        <div class="form-group">
            <label for="carburant">carburant:</label>
            <input placeholder="carburant" type="text" class="form-control" id="carburant" name="carburant" value="{{ old('carburant',$voiture->carburant) }}">
        </div>

        <div class="form-group">
            <label for="taxe">taxe:</label>
            <input  type="date" class="form-control" id="taxe" name="taxe" value="{{ old('taxe',$voiture->taxe) }}">
        </div>

        <div class="form-group">
            <label for="visite_technique">visite technique:</label>
            <input placeholder="visite technique" type="text" class="form-control" id="visite_technique" name="visite_technique" value="{{ old('visite_technique',$voiture->visite_technique) }}">
        </div>

        <div class="form-group">
            <label for="assurance">assurance:</label>
            <input placeholder="assurance" type="text" class="form-control" id="assurance" name="assurance" value="{{ old('assurance',$voiture->assurance) }}">
        </div>

        <div class="form-group">
            <label for="reparation">reparation:</label>
            <input placeholder="reparation" type="text" class="form-control" id="reparation" name="reparation" value="{{ old('reparation',$voiture->reparation) }}">
        </div>

        <div class="form-group">
            <label for="penalite">penalite:</label>
            <input placeholder="penalite" type="text" class="form-control" id="penalite" name="penalite" value="{{ old('penalite',$voiture->penalite) }}">
        </div>

        <div class="form-group">
            <label for="gamme">gamme de voiture:</label>
            <input placeholder="gamme" type="text" class="form-control" id="gamme" name="gamme" value="{{ old('gamme',$voiture->gamme) }}">
        </div>

        <div class="form-group">
            <label for="img">image:</label>
            <input type="file" class="form-control" id="img" name="img" value="{{ old('img') }}" accept="image/png, image/jpeg">
        </div>
        <input type="submit" value="update" class="btn btn-primary">
    </form>
</div>
@endsection
@section('title')
Mettre à jour  les informations du voiture
@endsection