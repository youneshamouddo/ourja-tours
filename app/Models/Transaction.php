<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    
    use HasFactory;

    

    protected $fillable = [
        'price',
        'fournisseur_id'
    ];

    
    public function fournisseur()
    {
        return $this->belongsTo(Fournisseur::class);
    }
}
