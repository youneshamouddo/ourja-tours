<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Client extends Model
{
    use HasFactory;
    
    protected $fillable = [
        'telephone',
        'adresse',
        'type',
        'cin',
        'societe',
        'permis',
        'ice',
        'passeport',
        'user_id',
        'genre',
        'date_naissance',
        'permis_image',
        'cin_image',
        'passeport_image',
        'marocain'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function voitures()
    {
        return $this->belongsToMany(Voiture::class, 'reservations')
        ->withPivot('id','date_debut', 'date_fin', 'lieu_prise', 'lieu_retour', 'statut','prix')
        ->withTimestamps();
    }
}
