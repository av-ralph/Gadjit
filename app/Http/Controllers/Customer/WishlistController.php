<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\Product;
use App\Models\Wishlist;
use Inertia\Inertia;

class WishlistController extends Controller
{
    public function index()
    {
        return Inertia::render('wishlist/index', [
            'wishlist' => auth()->user()->wishlists()->with('product')->latest()->get(),
        ]);
    }

    public function store(Product $product)
    {
        $wishlist = auth()->user()->wishlists()->where('product_id', $product->id)->first();

        if ($wishlist) {
            $wishlist->delete();
            return redirect()->back()->with('success', 'Removed from wishlist.');
        }

        auth()->user()->wishlists()->create(['product_id' => $product->id]);

        return redirect()->back()->with('success', 'Added to wishlist.');
    }
}
