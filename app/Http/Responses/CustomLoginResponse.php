<?php

namespace App\Http\Responses;

use Laravel\Fortify\Contracts\LoginResponse;
use Laravel\Fortify\Fortify;

class CustomLoginResponse implements LoginResponse
{
    public function toResponse($request)
    {
        $user = $request->user();
        
        if ($user && $user->role === 'admin') {
            return redirect()->to('/admin/dashboard');
        }
        
        return redirect()->to('/products');
    }
}