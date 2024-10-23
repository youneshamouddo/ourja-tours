<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class VoitureResirvation extends Model
{
    use HasFactory;
    protected $fillable = [
        'client_id',
        'voiture_id',
        'date_debut',
        'date_fin',
        'lieu_prise',
        'lieu_retour',
        'statut',
    ];
}
