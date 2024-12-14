<?php

namespace App\Http\Controllers\api;

use Carbon\Carbon;
use App\Models\Gamme;
use App\Models\Marque;
use App\Models\Voiture;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\Controller;
use App\Http\Requests\VoitureRequest;
use App\Http\Requests\VoitureSearchRequest;

class VoitureController extends Controller
{



    public function __construct()
    {
        $this->middleware('admin')->except(['index','getFilters','show']);

        
    }

    public function index(VoitureSearchRequest $request)
    {
        $date_debut = Carbon::createFromFormat('Y-m-d H:i', $request->date_debut . ' ' . $request->heure_debut)->toDateTimeString();
        $date_fin = Carbon::createFromFormat('Y-m-d H:i', $request->date_fin . ' ' . $request->heure_fin)->toDateTimeString();

        $query = Voiture::with(['marque', 'gamme'])
            ->whereDoesntHave('reservations', function ($query) use ($date_debut, $date_fin) {
                $query->whereBetween('date_debut', [$date_debut, $date_fin])
                    ->orWhereBetween('date_fin', [$date_debut, $date_fin]);
            });

       
        if ($request->filled('marque')) {
            $query->whereHas('marque', function ($q) use ($request) {
                $q->where('nom', $request->marque);
            });
        }

       
        if ($request->filled('gamme')) {
            $query->whereHas('gamme', function ($q) use ($request) {
                $q->where('nom', $request->gamme);
            });
        }

        
        if ($request->filled('carburant')) {
            $query->where('carburant', $request->carburant);
        }

        
        if ($request->filled('boite_vitesse')) {
            $query->where('boite_vitesse', $request->boite_vitesse);
        }

        
        if ($request->filled('priceMax')) {
            $query->where('prix', '<=', $request->priceMax);
        }
        
        if ($request->filled('priceMin')) {
            $query->where('prix', '>=', $request->priceMin);
        }

       
        if ($request->filled('priceMax')) {
            $query->where('prix', '<=', $request->priceMax);
        }

        $voitures = $query->paginate(20);

        return response()->json([
            'success' => true,
            'message' => 'Voitures récupérées avec succès.',
            'voitures' => $voitures,
        ], 200);
    }

    

    public function getVoituresByMarque(Marque $marque){
        $voitures = $marque->voitures()->with(['marque','gamme'])->get();
        return response()->json([
            'success' => true,
            'message' => 'Voitures récupérées avec succès.',
            'voitures' => $voitures,
        ], 200);
    }

    public function getFilters(){
        $marques = Marque::select('id', 'nom')->get();
        $gammes = Gamme::select('id', 'nom')->get();
        $carburants =  Voiture::distinct('carburant')->pluck('carburant');
        return response()->json([
            'success' => true,
            'marques' =>$marques,
            'gammes' => $gammes,
            'carburants' => $carburants
        ]);

        
    }

    public function show(Voiture $voiture)
    {   $voiture->load(['marque','gamme']);
        return response()->json([
            'success' => true,
            'message' => 'Voiture récupérées avec succès.',
            'voiture' => $voiture,
        ], 200);
    }

    public function store(VoitureRequest $request)
    {
        
        $formfields = $request->validated();

        
        if ($request->hasFile('img')) {
            $formfields['img'] = $request->file('img')->store('images', 'public');
        }

        $voiture = Voiture::create($formfields);

        return response()->json([
            'success' => true,
            'message' => "Voiture créée avec succès.",
            'voiture' => $voiture,
        ], 201);
    }

    public function update(Voiture $voiture, VoitureRequest $request)
    {
        
        $formfields = $request->validated();
        
        if ($request->hasFile('img')) {
            
            $formfields['img'] = $request->file('img')->store('images', 'public');
        }

        
        $voiture->fill($formfields)->save();

        return response()->json([
            'success' => true,
            'message' => "La voiture $voiture->modele a été mise à jour avec succès.",
            'voiture' => $voiture,
        ], 200);
    }

    public function destroy(Voiture $voiture)
    {
        
        $deletedVoiture = $voiture;

        
        $voiture->delete();

       
        return response()->json([
            'success' => true,
            'message' => "La voiture $deletedVoiture->modele a été supprimée avec succès.",
            'voiture' => $deletedVoiture
        ], 200);
    }



}
