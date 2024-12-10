<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Illuminate\Foundation\Http\FormRequest;

class ClientRequest extends FormRequest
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
    public function rules()
    {
        return [
            'nom' => 'nullable|string',
            'prenom' => 'nullable|string',
            'email' => [
                'nullable',
                'email',
                Rule::unique('users', 'email')->ignore(auth()->id()),
            ],
            'password' => 'nullable|string|min:6|confirmed',
            'telephone' => 'nullable|string|max:30',
            'adresse' => 'nullable|string|max:100',
            'permis' => 'nullable|string|max:255',
            'permis_image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:5000',
            'ice' => 'nullable|string|max:255',
            'passeport' => 'nullable|string|max:255',
            'passeport_image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:5000',
            'societe' => 'nullable|string|max:30',
            'cin' => 'nullable|string|max:255',
            'cin_image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:5000',
            'marocain'=>'nullable|in:true,false'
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
