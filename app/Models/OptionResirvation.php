<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OptionResirvation extends Model
{
    use HasFactory;

    protected $fillable = [
        'reservation_id',
        'option_id',
        'quantite',
    ];

    protected $table = 'options_resirvations';

    public function resirvation()
    {
        return $this->belongsTo(Resirvation::class);
    }

    public function option_supplementaire(){
        return $this->belongsTo(OptionSupplementaire::class,'option_id');
    }
}
