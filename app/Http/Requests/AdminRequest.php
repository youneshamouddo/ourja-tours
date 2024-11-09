<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Illuminate\Foundation\Http\FormRequest;

class AdminRequest extends FormRequest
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
        $userId = $this->route('admin');
        $rules = [
            'nom'=>'required|string|max:20',
            'prenom'=>'required|string|max:20',
            'permissions.*' => 'exists:permissions,id|not_in:1',
        ];

        if ($this->isMethod('post')) {
            $rules['email']='required|string|email|max:255|unique:users';
            $rules['password'] = 'required|string|min:6|confirmed';
        }else{
            $rules['email']= [
                'required',
                'string',
                'email',
                'max:255',
                Rule::unique('users')->ignore($userId)
            ];
            $rules['password'] = 'nullable|string|min:6|confirmed';
        }

        return $rules;
    }

    public function messages()
    {
        return [
            'permissions.*.exists' => 'La permission sélectionnée est invalide.',
            'permissions.*.not_in' => 'La permission avec l\'ID 1 ne peut pas être sélectionnée.',
        ];
    }
    
}
