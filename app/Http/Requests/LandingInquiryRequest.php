<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class LandingInquiryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:30'],
            'company' => ['nullable', 'string', 'max:255'],
            'interest' => ['required', 'string', 'max:100'],
            'budget' => ['required', 'string', 'max:100'],
            'message' => ['required', 'string', 'min:20', 'max:2000'],
        ];
    }

    public function messages(): array
    {
        return [
            'message.min' => 'Please share at least 20 characters so we can understand your needs.',
        ];
    }
}
