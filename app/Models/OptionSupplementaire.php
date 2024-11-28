<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OptionSupplementaire extends Model
{
    use HasFactory;

    protected $table = 'options_supplementaire';

    protected $fillable = [
        'nom',
        'prix',
        'desc'
    ];
}
