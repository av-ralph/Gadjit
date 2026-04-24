<?php

use App\Models\LandingInquiry;
use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('admin users can view the reports page', function () {
    $admin = User::factory()->create([
        'role' => 'admin',
    ]);

    $customer = User::factory()->create([
        'role' => 'customer',
    ]);

    $category = Category::create([
        'name' => 'Reporting',
        'slug' => 'reporting',
    ]);

    $product = Product::create([
        'category_id' => $category->id,
        'name' => 'Report Test Product',
        'slug' => 'report-test-product',
        'description' => 'Seeded for reports testing.',
        'price' => 1999,
        'stock_quantity' => 12,
        'status' => 'active',
    ]);

    Order::create([
        'user_id' => $customer->id,
        'total_amount' => 1999,
        'status' => 'pending',
        'payment_method' => 'card',
        'payment_status' => 'paid',
        'shipping_address' => 'Test address',
    ]);

    LandingInquiry::create([
        'name' => 'Lead Contact',
        'email' => 'lead@example.com',
        'interest' => 'Bulk purchase',
        'budget' => 'PHP 25k - 75k',
        'message' => 'We need a product bundle for our team procurement cycle.',
    ]);

    $response = $this->actingAs($admin)->get(route('admin.reports'));

    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page
        ->component('admin/reports')
        ->where('salesSummary.paidOrders', 1)
        ->where('salesSummary.newInquiries', 1)
        ->where('recentInquiries.0.name', 'Lead Contact')
        ->where('topProducts.0.name', $product->name)
    );
});

test('non admin users cannot view the reports page', function () {
    $customer = User::factory()->create([
        'role' => 'customer',
    ]);

    $response = $this->actingAs($customer)->get(route('admin.reports'));

    $response->assertForbidden();
});
