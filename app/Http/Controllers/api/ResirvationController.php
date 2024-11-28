<?php

namespace App\Http\Controllers\api;

use Carbon\Carbon;
use App\Models\User;
use App\Models\Voiture;
use App\Models\Resirvation;
use Illuminate\Http\Request;
use App\Models\OptionResirvation;
use App\Mail\ReservationConfirmed;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Mail;
use App\Http\Requests\ResirvationRequest;
use App\Http\Requests\StatutRequest;

class ResirvationController extends Controller
{
    public function index()
    {
       
        $resirvations = Resirvation::with(['voiture', 'client.user', 'options_reservation.option_supplementaire'])->get();

        return response()->json([
            'success' => true,
            'message' => 'Toutes les réservations ont été récupérées avec succès.',
            'data' => $resirvations,
        ]);
    }

    public function show(Resirvation $resirvation)
    {
        $resirvation->load(['voiture', 'client.user','options_reservation.option_supplementaire']);
            return response()->json([
                'success' => true,
                'message' => 'La réservation a été récupérée avec succès.',
                'data' => [
                    'reservation' => $resirvation,
                ],
            ]);
    }

    public function store(ResirvationRequest $request)
    {
        

       
        $client = auth()->user()->client;
        if(
            ($client->type == "particulier"
            && !empty($client->telephone)
            && !empty($client->permis)
            && !empty($client->permis_image)
            && !empty($client->cin)
            && !empty($client->cin_image)
            && (
                    (
                    !empty($client->passeport) && !empty($client->passeport_image)
                    )|| $client->marocain == 'true'
                )
            )
            ||
            ($client->type == 'société'
            &&  !empty($client->telephone)
            &&  !empty($client->permis)
            &&  !empty($client->permis_image)
            &&  !empty($client->cin)
            &&  !empty($client->cin_image)
            &&  !empty($client->ice)
            )
        ){
            $formfields = [
                'client_id' => $request->client_id,//$user->client->id,
                'voiture_id' => $request->voiture_id,
                'date_debut' => Carbon::createFromFormat('Y-m-d H:i', $request->date_debut . ' ' . $request->heure_debut)->toDateTimeString(),
                'date_fin' => Carbon::createFromFormat('Y-m-d H:i', $request->date_fin . ' ' . $request->heure_fin)->toDateTimeString(),
                'prix' => $request->prix,
                'statut'=>'En attente'
            ];
    
            
            $resirvation = Resirvation::create($formfields);
    
            
            $optionsData = [];
            foreach ($request->options as $option) {
                $optionsData[] = OptionResirvation::create([
                    'reservation_id' => $resirvation->id,
                    'option_id' => $option['option_id'],
                    'quantite' => $option['quantity'],
                ]);
            }
    
            // Return a JSON response
            return response()->json([
                'success' => true,
                'message' => 'Reservation created successfully.',
                'reservation' => $resirvation,
                'options' => $optionsData,
            ], 201);
        }
        return response()->json([
            'success' => false,
            'message' => 'Veuillez compléter toutes les informations nécessaires avant de faire une réservation.',
        ], 400);
       
    }

    public function changeStatut(Resirvation $resirvation,StatutRequest $request)
    {
        
        
        

        
        $resirvation->fill(['statut' => $request->statut])->save();

        
        if ($request->statut === 'Confirmer') {
            Mail::to($resirvation->client->user->email)->send(new ReservationConfirmed($resirvation));
        }

        // Return a success response
        return response()->json([
            'success' => true,
            'message' => 'Statut changé avec succès',
            'resirvation' => $resirvation
        ]);
    }

}
   

