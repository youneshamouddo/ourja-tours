<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Voiture extends Model
{
    use HasFactory;
    protected $fillable = [
        'modele',
        'immatriculation',
        'marque_id',
        'coleur',
        'prix',
        'klm',
        'passagers',
        'bagages',
        'boite_vitesse',
        'carburant',
        'taxe',
        'visite_technique',
        'assurance',
        'reparation',
        'penalite',
        'gamme',
        'img',
        'taxe_period',
        'assurance_period',
        'visite_technique_period',
        'fournisseur_id',
    ];

    public function clients()
    {
        return $this->belongsToMany(Client::class, 'voiture_resirvations')
        ->withPivot('id','date_debut', 'date_fin', 'lieu_prise', 'lieu_retour', 'statut')
        ->withTimestamps();
    }

    public function marque()
    {
        return $this->belongsTo(Marque::class);
    }

    public function scopeFilter($query, $search)
    {
        return $query->when($search, function ($query, $search) {
            $query->where('gamme', 'like', "%{$search}%");
        });
    }


}
