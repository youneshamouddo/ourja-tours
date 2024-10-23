<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Fournisseur extends Model
{
    use HasFactory;
    
    

    protected $fillable = [
        'fournisseurs',
        'name',
        'adresse',
        'telephone',
        'contact',
    ];

    public function scopeFilter($query, $search, $orders)
    {
        
        if ($search) {
            $query->where(function ($query) use ($search) {
                $query->where('name', 'like', "%{$search}%")
                      ->orWhere('fournisseurs', 'like', "%{$search}%");
            });
        }

       
        if ($orders) {
            foreach ($orders as $order) {
                if (in_array($order, ['total', 'count'])) {
                    $query->orderBy($order);
                }
            }
        }

        return $query;
    }

    public function transactions()
    {
        return $this->hasMany(Transaction::class, 'fournisseur_id', 'id');
    }
    
}
