<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ResirvationRequest extends FormRequest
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
            'lieu_prise' => 'required|string|max:255',
            'lieu_retour' => 'required|string|max:255',
            'voiture_id' => 'required|integer|exists:voitures,id',
            'date_debut' => 'required|date|after:yesterday',
            'heure_debut' => 'required|date_format:H:i',
            'date_fin' => 'required|date|after:today',
            'heure_fin' => 'required|date_format:H:i',
            'options' => 'array',
            'options.*.option_id' => 'required|integer|exists:options_supplementaire,id',
            'options.*.quantity' => 'required|integer|min:1',
            'lieu_prise' => 'required|numeric|exists:places,id',
            'lieu_retour' => 'required|numeric|exists:places,id',
        ];
    }

    public function withValidator($validator)
    {
        $validator->after(function ($validator) {
            $dateDebut = $this->input('date_debut');
            $heureDebut = $this->input('heure_debut');
            $dateFin = $this->input('date_fin');
            $heureFin = $this->input('heure_fin');

            $startDateTime = strtotime("$dateDebut $heureDebut");
            $endDateTime = strtotime("$dateFin $heureFin");

            if ($startDateTime >= $endDateTime) {
                $validator->errors()->add('date_debut', 'La date et heure de début doivent être avant la date et heure de fin.');
            }
        });
    }



    protected function failedValidation(\Illuminate\Contracts\Validation\Validator $validator)
    {
        if ($this->isApiRequest()) {
            throw new \Illuminate\Validation\ValidationException($validator, response()->json([
                'success' => false,
                'message' => 'Validation failed.',
                'errors' => $validator->errors()
            ], 422));
        }
    
        parent::failedValidation($validator);
    }
    
    protected function isApiRequest()
    {
        
        return $this->is('api/*');
    }
}
