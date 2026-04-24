<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        $recentOrders = $user->orders()
            ->with('items.product')
            ->latest()
            ->take(5)
            ->get();

        $wishlistCount = $user->wishlists()->count();

        $totalOrders = $user->orders()->count();
        $totalSpent = $user->orders()->sum('total_amount');

        return Inertia::render('dashboard', [
            'recentOrders' => $recentOrders,
            'wishlistCount' => $wishlistCount,
            'stats' => [
                'totalOrders' => $totalOrders,
                'totalSpent' => $totalSpent,
            ],
        ]);
    }
}