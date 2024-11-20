<?php

namespace App\Http\Controllers\api;

use App\Models\Marque;
use App\Models\Voiture;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Requests\VoitureRequest;

class VoitureController extends Controller
{
    public function index(Marque $marque = null)
    {
        if ($marque) {
            $voitures =$marque->voitures;
            $message = "Voitures retrieved successfully for marque: $marque->nom";
        } else {
            $voitures = Voiture::all();
            $message = "All voitures retrieved successfully.";
        }

        $voitures = $voitures->map(function ($voiture) {
            return array_merge(
                $voiture->toArray(),
                ['marque_nom' => $voiture->marque->nom]
            );
        });

        return response()->json([
            'success' => true,
            'message' => $message,
            'voitures' => $voitures,
        ], 200);
    }

    public function show(Marque $marque,Voiture $voiture)
    {
        return response()->json([
            'success' => true,
            'message' => 'Voiture retrieved successfully',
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
