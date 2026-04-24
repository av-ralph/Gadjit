<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Http\Requests\LandingInquiryRequest;
use App\Models\Category;
use App\Models\LandingInquiry;
use App\Models\Product;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class LandingController extends Controller
{
    public function index()
    {
        $featuredProducts = Product::query()
            ->where('status', 'active')
            ->with('category')
            ->latest()
            ->take(4)
            ->get();

        $categories = Cache::remember('landing-categories', 60 * 60, function () {
            return Category::query()
                ->withCount(['products' => fn ($query) => $query->where('status', 'active')])
                ->orderByDesc('products_count')
                ->take(4)
                ->get(['id', 'name', 'slug']);
        });

        return Inertia::render('welcome', [
            'featuredProducts' => $featuredProducts,
            'categories' => $categories,
            'stats' => [
                'activeProducts' => Product::query()->where('status', 'active')->count(),
                'categories' => Category::count(),
                'avgDispatchHours' => 24,
                'satisfactionRate' => 98,
            ],
        ]);
    }

    public function store(LandingInquiryRequest $request)
    {
        LandingInquiry::create($request->validated());

        return redirect()
            ->route('home')
            ->with('success', 'Thanks! Your request has been sent. We will contact you shortly.');
    }
}
