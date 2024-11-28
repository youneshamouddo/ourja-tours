<?php

namespace App\Http\Controllers\api;

use Carbon\Carbon;
use App\Models\Marque;
use App\Models\Voiture;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\Controller;
use App\Http\Requests\VoitureRequest;
use App\Http\Requests\VoitureSearchRequest;

class VoitureController extends Controller
{
    public function index(VoitureSearchRequest $request,Marque $marque = null,)
    {
        if ($marque) {
            $voitures = $marque->voitures()->with('marque')->get();
        } else {
            $date_debut = Carbon::createFromFormat('Y-m-d H:i', $request->date_debut . ' ' . $request->heure_debut)->toDateTimeString();
            $date_fin = Carbon::createFromFormat('Y-m-d H:i', $request->date_fin . ' ' . $request->heure_fin)->toDateTimeString();
            $voitures = Voiture::with('marque')
            ->whereDoesntHave('reservations', function ($query) use ($date_debut, $date_fin) {
                $query->whereBetween('date_debut', [$date_debut, $date_fin])
                    ->orWhereBetween('date_fin', [$date_debut, $date_fin]);
            })
            ->get();
        }

        return response()->json([
            'success' => true,
            'message' => 'Voitures récupérées avec succès.',
            'voitures' => $voitures,
        ], 200);
    }


    public function show(Marque $marque,Voiture $voiture)
    {
        return response()->json([
            'success' => true,
            'message' => 'Voiture récupérées avec succès.',
            'voiture' => array_merge(
                $voiture->toArray(),
                ['marque_nom' => $marque->nom]
            ),
        ], 200);
    }

    public function store(VoitureRequest $request, Marque $marque)
    {
        
        $formfields = $request->validated();
        $formfields['marque_id'] = $marque->id;

        
        if ($request->hasFile('img')) {
            $formfields['img'] = $request->file('img')->store('images', 'public');
        }

        
        $voiture = Voiture::create($formfields);

        return response()->json([
            'success' => true,
            'message' => "Voiture '{$voiture->modele}' créée avec succès pour la marque '{$marque->nom}'.",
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
