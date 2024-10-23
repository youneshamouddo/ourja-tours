@extends('layouts.app')
@section('content')
<div class="container container-show-car">

        @if ($errors->any())
            <div class="alert alert-danger">
                <ul class="mb-0">
                    @foreach ($errors->all() as $error)
                        <li>{{ $error }}</li>
                    @endforeach
                </ul>
            </div>
        @endif
        <form method="POST" action="{{route('client.rent',$voiture)}}" class="w-75 mx-auto">
            
            @csrf
            
            <div class="form-group">
                <label for="date_debut">date debut:</label>
                <input  type="date" class="form-control" id="date_debut" name="date_debut" value="{{ old('date_debut') }}">
            </div>
            <div class="form-group">
                <label for="date_fin">date fin:</label>
                <input  type="date" class="form-control" id="date_fin" name="date_fin" value="{{ old('date_fin') }}">
            </div>
            <div class="form-group">
                <label for="lieu_prise">lieu prise</label>
                <input  type="text" placeholder="Enter lieu prise" class="form-control" id="lieu_prise" name="lieu_prise" value="{{ old('lieu_prise') }}">
            </div>
            <div class="form-group">
                <label for="lieu_retour">lieu retour</label>
                <input  type="text" placeholder="Enter lieu retour" class="form-control" id="lieu_retour" name="lieu_retour" value="{{ old('lieu_retour') }}">
            </div>
            <button type="submit" class="btn btn-primary">Rent</button>
        </form>
            
            
</div>

@endsection

@section('title')
rent a car
@endsection

@section('hero_display')
none
@endsection