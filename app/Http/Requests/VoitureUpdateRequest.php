<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class VoitureUpdateRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'modele'=>'required|max:50',
            'marque'=>'required|max:50',
            'coleur'=>'required|max:50',
            'prix'=>'required|numeric|min:0',
            'klm'=>'required|numeric|min:0',
            'passagers'=>'required|numeric|min:0',
            'bagages'=>'required|numeric|min:0',
            'boite_vitesse'=>'required|max:50',
            'carburant'=>'required|max:50',
            'taxe'=>'required|date',
            'visite_technique'=>'required|max:50',
            'assurance'=>'required|max:50',
            'reparation'=>'required|max:50',
            'penalite'=>'required|max:50',
            'gamme'=>'required|max:50',
            'img'=>'image|mimes:jpg,jpeg,png|max:5000',
        ];
    }
}
