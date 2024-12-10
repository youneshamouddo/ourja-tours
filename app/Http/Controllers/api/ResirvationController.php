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
use App\Models\OptionSupplementaire;
use App\Models\Place;

class ResirvationController extends Controller
{

    public function __construct()
    {
        $this->middleware('admin')->except(['store','getResirvationsClients']);

        
    }


    public function index()
    {
        $resirvations = Resirvation::with([
            'voiture',
            'client.user',
            'options_reservation.option_supplementaire',
            'lieuPrise',
            'lieuRetour'
        ])->get();

        return response()->json([
            'success' => true,
            'message' => 'Toutes les réservations ont été récupérées avec succès.',
            'resirvations' => $resirvations,
        ]);

    }


    public function show(Resirvation $resirvation)
    {
        $resirvation->load([
            'voiture',
            'client.user',
            'options_reservation.option_supplementaire',
            'lieuPrise',
            'lieuRetour'
        ]);

        return response()->json([
            'success' => true,
            'message' => 'La réservation a été récupérée avec succès.',
            'reservation' => $resirvation,
            
        ]);
    }


    public function store(ResirvationRequest $request)
    
    {
        $prix = 0;
        
       
            
            $voiture = Voiture::find($request->voiture_id);
            $place = Place::find($request->lieu_prise);
            if($place->prix !== null){
                $prix+= $place->prix;
            }
            
            if($request->options){
                $options = OptionSupplementaire::whereIn('id', collect($request->options)->pluck('option_id'))->get();
                foreach ($options as $option) {
                    $prix += $option->prix;
                }
            }
            

            $date_debut = Carbon::createFromFormat('Y-m-d H:i', $request->date_debut . ' ' . $request->heure_debut);
            $date_fin = Carbon::createFromFormat('Y-m-d H:i', $request->date_fin . ' ' . $request->heure_fin);




            $diff_days = $date_debut->diffInDays($date_fin);

            $prix += $diff_days * $voiture->prix ;
            $user = auth()->user();
            $formfields = [
                'client_id' => $user->client->id,
                'voiture_id' => $request->voiture_id,
                'date_debut' => $date_debut->toDateTimeString(),
                'date_fin' => $date_fin->toDateTimeString(),
                'prix' => $prix,
                'statut'=>'En attente',
                'lieu_prise' => $request->lieu_prise,
                'lieu_retour' => $request->lieu_retour,
            ];
    
            
            
    
            $resirvation = Resirvation::create($formfields);
            
            $optionsData = [];
            if($request->options){
                foreach ($request->options as $option) {
                    $optionsData[] = OptionResirvation::create([
                        'reservation_id' => $resirvation->id,
                        'option_id' => $option['option_id'],
                        'quantite' => $option['quantity'],
                    ]);
                }
            }
    
            


            
            return response()->json([
                'success' => true,
                'message' => 'Reservation created successfully.',
            ], 201);
        
       
    }

    public function changeStatut(Resirvation $resirvation,StatutRequest $request)
    {
        
        
        

        
        $resirvation->fill(['statut' => $request->statut])->save();

        
        if ($request->statut === 'Confirmer') {
            Mail::to($resirvation->client->user->email)->send(new ReservationConfirmed($resirvation));
        }

        return response()->json([
            'success' => true,
            'message' => 'Statut changé avec succès',
            'resirvation' => $resirvation
        ]);
    }

    public function getResirvationsClients()
    {
        $client = auth()->user()->client;

        $reservations = Resirvation::where('client_id', $client->id)->with('voiture')->get();

        return response()->json([
            'success' => true,
            'message' => 'les réservations a été récupérées avec succès.',
            'resirvations' => $reservations
        ]);
    }


}
   

