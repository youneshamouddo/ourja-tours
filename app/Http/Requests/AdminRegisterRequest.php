<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class AdminRegisterRequest extends FormRequest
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
            'nom'=>'required|string|max:20',
            'prenom'=>'required|string|max:20',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:6|confirmed',
            'permissions.*' => 'exists:permissions,id|not_in:1',
        ];
    }

    public function messages()
    {
        return [
            'permissions.*.exists' => 'La permission sélectionnée est invalide.',
            'permissions.*.not_in' => 'La permission avec l\'ID 1 ne peut pas être sélectionnée.',
        ];
    }
    
}
