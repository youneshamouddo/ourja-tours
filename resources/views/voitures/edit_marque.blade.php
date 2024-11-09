@extends('layouts.dashboard')
@section('content')
    

<div class="container mt-4">
        
    <form method="POST" action="{{route('marques.update',$marque)}}"  class="w-75 mx-auto" enctype="multipart/form-data">
        @method('PUT')
        @csrf
        
        <div class="form-group">
            <label for="nom">Nom de la marque:</label>
            <input placeholder="Entrer le nom de la marque" type="text" class="form-control" id="nom" name="nom" value="{{old("nom",$marque->nom)}}">
        </div>
        <div class="form-group">
            <label for="image">L'image de la marque:</label>
            <div class="custom-file">
                <input type="file" class="custom-file-input" id="image" name="image"  accept="image/png, image/jpeg">
                <label class="custom-file-label" for="image" data-browse="Parcourir">Sélectionner un fichier</label>
            </div>
        </div>
        
        <input type="submit" value="Modifier" class="btn btn-primary">
    </form>
</div>
@endsection
@section('title')
    Mettre à jour les informations du marque - {{$marque->nom}}
@endsection