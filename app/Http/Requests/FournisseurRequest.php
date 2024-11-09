<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class FournisseurRequest extends FormRequest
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
            'fournisseurs' => 'required|string|max:50',
            'name' => 'required|string|max:50',
            'adresse'=>'nullable|string|max:500',
            'telephone'=>'nullable|numeric',
            'contact'=>'nullable|string|max:50',
            
        ];
    }

    public function attributes()
    {
        return [
            'fournisseurs' => 'type de fournisseur',
            'name' => 'nom',
        ];
    }
}
