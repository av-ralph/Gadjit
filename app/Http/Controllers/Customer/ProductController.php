<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::query()->where('status', 'active');

        if ($request->filled('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        if ($request->filled('category')) {
            $query->whereHas('category', function ($categoryQuery) use ($request) {
                $categoryQuery->where('slug', $request->category);
            });
        }

        if ($request->sort === 'price_asc') {
            $query->orderBy('price', 'asc');
        } elseif ($request->sort === 'price_desc') {
            $query->orderBy('price', 'desc');
        } else {
            $query->latest();
        }

$categories = Cache::remember('categories', 60 * 60, function () {
            return Category::all();
        });

        $wishlistProductIds = auth()->user() 
            ? auth()->user()->wishlists()->pluck('product_id')->toArray() 
            : [];

        return Inertia::render('shop/index', [
            'products' => $query->with('category')->paginate(12)->withQueryString(),
            'categories' => $categories,
            'filters' => $request->only(['search', 'category', 'sort']),
            'wishlistProductIds' => $wishlistProductIds,
        ]);
    }

    public function show(Product $product)
    {
        return Inertia::render('products/show', [
            'product' => $product->load(['category', 'reviews.user']),
        ]);
    }

    public function suggestions(Request $request)
    {
        $search = $request->search;
        if (strlen($search) < 2) {
            return response()->json([]);
        }

        $products = Product::where('status', 'active')
            ->where('name', 'like', '%' . $search . '%')
            ->limit(5)
            ->get(['id', 'name', 'slug', 'price', 'image']);

        return response()->json($products);
    }
}
