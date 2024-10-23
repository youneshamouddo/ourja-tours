<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Option_supplementaire extends Model
{
    use HasFactory;
    protected $fillable = [
        'name',
        'prix',
        'img'
    ];
}
