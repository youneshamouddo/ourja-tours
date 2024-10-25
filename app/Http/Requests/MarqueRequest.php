<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;
use Illuminate\Foundation\Http\FormRequest;

class MarqueRequest extends FormRequest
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
        $marqueId = $this->route('marque');
        $rules = [
            'nom'=>[
                'required',
                'max:50',
                Rule::unique('marques')->ignore($marqueId)
            ],
            
        ];

        if ($this->isMethod('post')) {
            $rules['image'] = 'required|image|mimes:jpg,jpeg,png|max:5000';
        }else{
            $rules['image'] = 'image|mimes:jpg,jpeg,png|max:5000';
        }

        return $rules;

    }
}
