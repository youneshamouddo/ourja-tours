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
            'prix'=>'required|numeric|min:0',
            'options' => 'array',
            'options.*.option_id' => 'required|integer|exists:options_supplementaire,id',
            'options.*.quantity' => 'required|integer|min:1',
        ];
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
