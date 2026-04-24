<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\LandingInquiry;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $stats = [
            'totalSales' => Order::where('payment_status', 'paid')->sum('total_amount'),
            'totalOrders' => Order::count(),
            'totalCustomers' => User::where('role', 'customer')->count(),
            'lowStockProducts' => Product::where('stock_quantity', '<', 10)->count(),
        ];

        $monthlyRevenue = Order::where('payment_status', 'paid')
            ->select(
                DB::raw('SUM(total_amount) as revenue'),
                DB::raw("DATE_FORMAT(created_at, '%Y-%m') as month")
            )
            ->groupBy('month')
            ->orderBy('month')
            ->get();

        $recentOrders = Order::with('user')
            ->latest()
            ->limit(5)
            ->get();

        $topProducts = Product::withCount('orderItems')
            ->orderBy('order_items_count', 'desc')
            ->limit(5)
            ->get();

        return Inertia::render('admin/dashboard', [
            'stats' => $stats,
            'monthlyRevenue' => $monthlyRevenue,
            'recentOrders' => $recentOrders,
            'topProducts' => $topProducts,
        ]);
    }

    public function reports()
    {
        $topProducts = Product::query()
            ->withCount('orderItems')
            ->with('category:id,name')
            ->orderByDesc('order_items_count')
            ->limit(5)
            ->get();

        $recentInquiries = LandingInquiry::query()
            ->latest()
            ->limit(8)
            ->get();

        $orderStatusBreakdown = Order::query()
            ->select('status', DB::raw('COUNT(*) as total'))
            ->groupBy('status')
            ->orderByDesc('total')
            ->get();

        $salesSummary = [
            'grossRevenue' => (float) Order::query()->where('payment_status', 'paid')->sum('total_amount'),
            'averageOrderValue' => (float) Order::query()->where('payment_status', 'paid')->avg('total_amount'),
            'paidOrders' => Order::query()->where('payment_status', 'paid')->count(),
            'newInquiries' => LandingInquiry::query()->count(),
        ];

        return Inertia::render('admin/reports', [
            'salesSummary' => $salesSummary,
            'orderStatusBreakdown' => $orderStatusBreakdown,
            'topProducts' => $topProducts,
            'recentInquiries' => $recentInquiries,
        ]);
    }
}
