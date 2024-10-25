<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class VoitureRequest extends FormRequest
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
        
            $rules = [
                'modele'=>'required|max:50',
                'coleur'=>'required|max:50',
                'prix'=>'required|numeric|min:0',
                'klm'=>'required|numeric|min:0',
                'passagers'=>'required|numeric|min:0',
                'bagages'=>'required|numeric|min:0',
                'boite_vitesse'=>'required|numeric|min:0',
                'carburant'=>'required|max:50',
                'taxe' => 'required|date|before:tomorrow',
                'taxe_period'=>'required|in:semestrielle,annuelle',
                'visite_technique'=>'required|date|before:tomorrow',
                'visite_technique_period'=>'required|in:semestrielle,annuelle',
                'assurance'=>'required|date|before:tomorrow',
                'assurance_period'=>'required|in:semestrielle,annuelle',
                'reparation'=>'required|numeric|min:0',
                'penalite'=>'required|numeric|min:0',
                'gamme'=>'required|max:50',
                'marque_id'=> 'required',
                
            ];
    
            if ($this->isMethod('post')) {
                $rules['img'] = 'required|image|mimes:jpg,jpeg,png|max:5000';
            }else{
                $rules['img'] = 'image|mimes:jpg,jpeg,png|max:5000';
            }

            return $rules;
        
    }

    public function messages()
    {
        return [
            'taxe.before' => 'Le champ taxe doit être une date avant demain.',
            'visite_technique.before' => 'Le champ visite technique doit être une date avant demain.',
            'assurance.before' => 'Le champ assurance doit être une date avant demain.',
        ];
    }

    public function attributes()
    {
        return [
            'klm' => 'kilométrage',
            'img' => 'image',
        ];
    }
}
