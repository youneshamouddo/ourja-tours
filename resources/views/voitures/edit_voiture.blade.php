@extends('layouts.dashboard')
@section('content')
    

<div class="container mt-4">
        
    <form method="POST" action="{{ route('voitures.update',[$marque,$voiture]) }}" class="w-75 mx-auto" enctype="multipart/form-data">
        @method('put')
        @csrf
        
        

        <div class="form-group">
            <label for="model">Le modele:</label>
            <input placeholder="Entrer le modele" type="text" class="form-control" id="modele" name="modele" value="{{ old('modele',$voiture->modele) }}">
        </div>
        
        <div class="form-group">
            <label for="name">La coleur:</label>
            <input placeholder="Entrer la couleur" type="text" class="form-control" id="coleur" name="coleur" value="{{ old('coleur',$voiture->coleur) }}">
        </div>
        
        <div class="form-group">
            <label for="prix">Le prix:</label>
            <input placeholder="Entrer le prix" type="number" class="form-control" id="prix" name="prix" value="{{ old('prix',$voiture->prix) }}">
        </div>
        
        <div class="form-group">
            <label for="klm">Le kilométrage:</label>
            <input  placeholder="Entrer le kilométrage." type="number" class="form-control" id="klm" name="klm" value="{{ old('klm',$voiture->klm) }}">
        </div>
        
        <div class="form-group">
            <label for="passagers">Le nombre de passagers:</label>
            <input placeholder="Entrer le nombre de passagers" type="number" class="form-control" id="passagers" name="passagers" value="{{ old('passagers',$voiture->passagers) }}">
        </div>

        <div class="form-group">
            <label for="bagages">Le nombre de bagages:</label>
            <input placeholder="Entrer le nombre de bagages" type="number" class="form-control" id="bagages" name="bagages" value="{{ old('bagages',$voiture->bagages) }}">
        </div>

        <div class="form-group">
            <label for="boite_vitesse">Boite vitesse:</label>
            <input placeholder="Entrer le nombre de boite vitesse" type="number" class="form-control" id="boite_vitesse" name="boite_vitesse" value="{{ old('boite_vitesse',$voiture->boite_vitesse) }}">
        </div>
        
        <div class="form-group">
            <label for="carburant">Le type carburant:</label>
            <input placeholder="Entrer le type de carburant" type="text" class="form-control" id="carburant" name="carburant" value="{{ old('carburant',$voiture->carburant) }}">
        </div>

        <div class="form-group row">
            <div class="col-md-6">
                <label for="taxe">La date de la taxe</label>
                <input type="date" class="form-control" id="taxe" name="taxe" value="{{ old('taxe',$voiture->taxe) }}">
            </div>
        
            <div class="col-md-6">
                <label for="taxe_period">Période de la taxe</label>
                <select class="form-control" id="taxe_period" name="taxe_period">
                    <option disabled selected>Choisissez une période</option>
                    <option value="annuelle" {{ old('taxe_period',$voiture->taxe_period) == 'annuelle' ? 'selected' : '' }}>Annuelle</option>
                    <option value="semestrielle" {{ old('taxe_period',$voiture->taxe_period) == 'semestrielle' ? 'selected' : '' }}>Semestrielle</option>
                </select>
            </div>
        </div>
        
        <div class="form-group row">
            <div class="col-md-6">
                <label for="visite_technique">La date de la visite technique:</label>
                <input placeholder="visite technique" type="date" class="form-control" id="visite_technique" name="visite_technique" value="{{ old('visite_technique',$voiture->visite_technique) }}">
            </div>
            <div class="col-md-6">
                <label for="visite_technique_period">Période de la visite technique</label>
                <select class="form-control" id="visite_technique_period" name="visite_technique_period">
                    <option disabled selected>Choisissez une période</option>
                    <option value="annuelle" {{ old('visite_technique_period',$voiture->visite_technique_period) == 'annuelle' ? 'selected' : '' }}>Annuelle</option>
                    <option value="semestrielle" {{ old('visite_technique_period',$voiture->visite_technique_period) == 'semestrielle' ? 'selected' : '' }}>Semestrielle</option>
                </select>
            </div>
        </div>
        
        <div class="form-group row">
            <div class="col-md-6">
                <label for="assurance">La date de l'assurance:</label>
                <input placeholder="assurance" type="date" class="form-control" id="assurance" name="assurance" value="{{ old('assurance',$voiture->assurance) }}">
            </div>
            <div class="col-md-6">
                <label for="assurance_period">Période de l'assurance:</label>
                <select class="form-control" id="assurance_period" name="assurance_period">
                    <option disabled selected>Choisissez une période</option>
                    <option value="annuelle" {{ old('assurance_period',$voiture->assurance_period) == 'annuelle' ? 'selected' : '' }}>Annuelle</option>
                    <option value="semestrielle" {{  old('assurance_period',$voiture->assurance_period) == 'semestrielle' ? 'selected' : '' }}>Semestrielle</option>
                </select>
            </div>
        </div>
        

        <div class="form-group">
            <label for="reparation">Le nombre de reparation:</label>
            <input placeholder="Entrer le nombre reparation" type="number" class="form-control" id="reparation" name="reparation" value="{{ old('reparation',$voiture->reparation) }}">
        </div>

        <div class="form-group">
            <label for="penalite">Le nombre de Penalites:</label>
            <input placeholder="Entrer le nombre de penalites" type="number" class="form-control" id="penalite" name="penalite" value="{{ old('penalite',$voiture->penalite) }}">
        </div>

        <div class="form-group">
            <label for="gamme">La gamme:</label>
            <input placeholder="Entrer la gamme" type="text" class="form-control" id="gamme" name="gamme" value="{{ old('gamme',$voiture->gamme) }}">
        </div>
        <div class="form-group">
            <label for="img">L'image de la voiture:</label>
            <div class="custom-file">
                <input type="file" class="custom-file-input" id="img" name="img" value="{{ $voiture->img }}" accept="image/png, image/jpeg">
                <label class="custom-file-label" for="img" data-browse="Parcourir">Sélectionner un fichier</label>
            </div>
        </div>
        <input type="submit" value="Modifier" class="btn btn-primary">
    </form>
</div>
@endsection
@section('title')
    Mettre à jour les informations du voiture {{$voiture->modele}}
@endsection