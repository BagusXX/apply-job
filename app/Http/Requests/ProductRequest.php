<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ProductRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:100'],
            'price' => ['required', 'integer', 'between:0,1000000000'],
            'category_id' => ['required', 'integer', 'exists:categories,id'],
        ];
    }
}
