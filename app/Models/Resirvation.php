<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Resirvation extends Model
{
    use HasFactory;
    protected $fillable = [
        'prix',
        'statut',
        'date_debut',
        'date_fin',
        'voiture_id',
        'client_id',
        'lieu_retour',
        'lieu_debut'
    ];

    protected $table = 'reservations';

    public function client()
    {
        return $this->belongsTo(Client::class);
    }

    public function voiture()
    {
        return $this->belongsTo(Voiture::class);
    }

    public function options_reservation()
    {
        return $this->hasMany(OptionResirvation::class, 'reservation_id');
    }
}
