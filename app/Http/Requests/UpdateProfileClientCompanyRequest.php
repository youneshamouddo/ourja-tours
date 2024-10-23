<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Auth;
use Illuminate\Foundation\Http\FormRequest;

class UpdateProfileClientCompanyRequest extends FormRequest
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
        $userId = Auth::id();
        $other_info='nullable|string';
        return [
            'nom'=>'required|string|max:20',
            'prenom'=>'required|string|max:20',
            'email' =>  [
                'required',
                'string',
                'email',
                'max:255',
                Rule::unique('users')->ignore($userId)
            ],
            'adresse'=>'nullable|string|max:50',
            'telephone'=>'nullable|string|max:20',
            'permis'=>$other_info,
            'cin'=>$other_info,
            'ice'=>$other_info,
            'societe'=>$other_info,
            'password' => 'nullable|string|min:6|confirmed',
        ];
    }
    
}
