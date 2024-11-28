<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class VoitureSearchRequest extends FormRequest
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
            'date_debut' => 'required|date|after:yesterday',
            'heure_debut' => 'required|date_format:H:i',
            'date_fin' => 'required|date|after:today',
            'heure_fin' => 'required|date_format:H:i',

        ];
    }

    public function withValidator($validator)
    {
        $validator->after(function ($validator) {
            $dateDebut = $this->input('date_debut');
            $heureDebut = $this->input('heure_debut');
            $dateFin = $this->input('date_fin');
            $heureFin = $this->input('heure_fin');

            // Combine date and time
            $startDateTime = strtotime("$dateDebut $heureDebut");
            $endDateTime = strtotime("$dateFin $heureFin");

            if ($startDateTime >= $endDateTime) {
                $validator->errors()->add('date_debut', 'La date et heure de début doivent être avant la date et heure de fin.');
            }
        });
    }

    protected function failedValidation(\Illuminate\Contracts\Validation\Validator $validator)
    {
        // Check if the request is an API request
        if ($this->isApiRequest()) {
            throw new \Illuminate\Validation\ValidationException($validator, response()->json([
                'success' => false,
                'message' => 'Validation failed.',
                'errors' => $validator->errors()
            ], 422));
        }
    
        // If it's not an API request, use the default behavior (which might redirect, etc.)
        parent::failedValidation($validator);
    }
    
    protected function isApiRequest()
    {
        // Check if the request is intended for the API (you can customize this based on your app's configuration)
        return $this->is('api/*');
    }
}
