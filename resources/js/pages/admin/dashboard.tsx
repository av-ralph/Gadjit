import { Head, Link } from '@inertiajs/react';
import {
    DollarSign,
    ShoppingBag,
    Users,
    AlertTriangle,
    ArrowUpRight,
    TrendingUp,
    Package,
    ChevronRight,
    ShoppingCart,
    Home,
    Settings,
    LogOut,
} from 'lucide-react';
import { usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { formatPHP } from '@/lib/utils';
import { motion } from 'framer-motion';
import admin_routes from '@/routes/admin';
import * as cart_routes from '@/routes/cart';
import * as orders_routes from '@/routes/orders';
import { home, login } from '@/routes';
import { router } from '@inertiajs/react';

interface Props {
    stats: {
        totalSales: number;
        totalOrders: number;
        totalCustomers: number;
        lowStockProducts: number;
    };
    monthlyRevenue: any[];
    recentOrders: any[];
    topProducts: any[];
}

export default function Dashboard({
    stats,
    monthlyRevenue,
    recentOrders,
    topProducts,
}: Props) {
    const { auth } = usePage().props as any;
    const maxRevenue = Math.max(...monthlyRevenue.map((m) => m.revenue)) || 1;

    const navItems = [
        {
            title: 'Dashboard',
            href: admin_routes.dashboard().url,
            icon: TrendingUp,
            active: true,
        },
        {
            title: 'Categories',
            href: admin_routes.categories.index().url,
            icon: Package,
        },
        {
            title: 'Products',
            href: admin_routes.products.index().url,
            icon: ShoppingBag,
        },
        {
            title: 'Orders',
            href: admin_routes.orders.index().url,
            icon: ShoppingCart,
        },
        { title: 'Users', href: admin_routes.users.index().url, icon: Users },
        {
            title: 'Reports',
            href: admin_routes.reports().url,
            icon: DollarSign,
        },
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
                <div className="flex h-16 items-center justify-between px-6">
                    <div className="flex items-center gap-4">
                        <h1 className="text-xl font-black tracking-[0.2em] text-foreground">
                            GADJIT
                        </h1>
                        <span className="rounded-lg bg-primary/10 px-2 py-1 text-xs font-bold tracking-widest text-muted-foreground text-primary uppercase">
                            Admin
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Link
                            href={home().url}
                            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                            title="Back to Shop"
                        >
                            <Home className="h-5 w-5" />
                        </Link>
                        <button
                            onClick={() => router.post('/logout')}
                            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                            title="Logout"
                        >
                            <LogOut className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </header>

            <div className="flex">
                {/* Sidebar Navigation */}
                <aside className="hidden min-h-[calc(100vh-4rem)] w-64 border-r border-border bg-card p-4 md:block">
                    <nav className="space-y-1">
                        {navItems.map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Link
                                    href={item.href}
                                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                                        item.active
                                            ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                                            : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                                    }`}
                                >
                                    <item.icon className="h-5 w-5" />
                                    {item.title}
                                </Link>
                            </motion.div>
                        ))}
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1 p-6">
                    {/* Header Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center"
                    >
                        <div>
                            <h1 className="text-3xl font-black tracking-tight text-foreground">
                                Dashboard
                            </h1>
                            <p className="font-medium text-muted-foreground">
                                Monitor your store's performance.
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/10 px-4 py-2">
                                <TrendingUp className="h-4 w-4 text-primary" />
                                <span className="text-sm font-bold text-primary">
                                    +12% this month
                                </span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Stats Grid */}
                    <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <StatCard
                            title="Total Revenue"
                            value={formatPHP(stats.totalSales)}
                            icon={
                                <DollarSign className="h-6 w-6 text-emerald-500" />
                            }
                            bgColor="bg-emerald-500/10"
                            trend="+8.2%"
                            trendColor="text-emerald-500"
                        />
                        <StatCard
                            title="Total Orders"
                            value={stats.totalOrders.toString()}
                            icon={
                                <ShoppingBag className="h-6 w-6 text-blue-500" />
                            }
                            bgColor="bg-blue-500/10"
                            trend="+5.4%"
                            trendColor="text-blue-500"
                        />
                        <StatCard
                            title="Customers"
                            value={stats.totalCustomers.toString()}
                            icon={<Users className="h-6 w-6 text-purple-500" />}
                            bgColor="bg-purple-500/10"
                            trend="+12.1%"
                            trendColor="text-purple-500"
                        />
                        <StatCard
                            title="Low Stock"
                            value={stats.lowStockProducts.toString()}
                            icon={
                                <AlertTriangle className="h-6 w-6 text-amber-500" />
                            }
                            bgColor="bg-amber-500/10"
                            trend={
                                stats.lowStockProducts > 5
                                    ? 'Action Needed'
                                    : 'Healthy'
                            }
                            trendColor={
                                stats.lowStockProducts > 5
                                    ? 'text-amber-500'
                                    : 'text-emerald-500'
                            }
                        />
                    </div>

                    <div className="mb-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {/* Revenue Chart */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="rounded-2xl border border-border bg-card p-8 lg:col-span-2"
                        >
                            <div className="mb-8 flex items-center justify-between">
                                <div>
                                    <h3 className="text-xl font-black text-foreground">
                                        Revenue
                                    </h3>
                                    <p className="text-sm font-medium text-muted-foreground">
                                        Monthly performance
                                    </p>
                                </div>
                                <select className="rounded-lg border border-border bg-background px-3 py-2 text-sm font-bold text-foreground">
                                    <option>Last 6 Months</option>
                                    <option>Last 12 Months</option>
                                </select>
                            </div>

                            <div className="flex h-80 items-end gap-3 px-4 lg:gap-6">
                                {monthlyRevenue.map((item, i) => (
                                    <div
                                        key={i}
                                        className="group flex flex-1 flex-col items-center gap-4"
                                    >
                                        <div className="relative flex w-full flex-col items-center">
                                            <div className="pointer-events-none absolute -top-10 z-10 rounded bg-foreground px-2 py-1 text-[10px] font-bold whitespace-nowrap text-background opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                                                {formatPHP(item.revenue)}
                                            </div>
                                            <div
                                                className="w-full max-w-[40px] rounded-t-lg bg-gradient-to-t from-primary to-primary/60 shadow-sm transition-all duration-500 group-hover:from-primary/80 group-hover:to-primary/40"
                                                style={{
                                                    height: `${(item.revenue / maxRevenue) * 200}px`,
                                                }}
                                            ></div>
                                        </div>
                                        <span className="text-[11px] font-bold tracking-tighter text-muted-foreground uppercase">
                                            {new Date(
                                                item.month + '-01',
                                            ).toLocaleString('default', {
                                                month: 'short',
                                            })}
                                        </span>
                                    </div>
                                ))}
                                {monthlyRevenue.length === 0 && (
                                    <div className="flex h-full w-full flex-col items-center justify-center gap-4 text-muted-foreground">
                                        <div className="rounded-full bg-background p-4">
                                            <TrendingUp className="h-8 w-8" />
                                        </div>
                                        <p className="font-bold">
                                            No revenue data yet.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </motion.div>

                        {/* Top Products */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="rounded-2xl border border-border bg-card p-8"
                        >
                            <div className="mb-8 flex items-center justify-between">
                                <h3 className="text-xl font-black text-foreground">
                                    Top Sellers
                                </h3>
                                <Link
                                    href="/admin/products"
                                    className="text-xs font-black tracking-widest text-primary uppercase hover:text-primary/80"
                                >
                                    View All
                                </Link>
                            </div>

                            <div className="space-y-6">
                                {topProducts.map((product, index) => (
                                    <motion.div
                                        key={product.id}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{
                                            delay: 0.4 + index * 0.1,
                                        }}
                                        className="group flex cursor-pointer items-center gap-4"
                                    >
                                        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-background">
                                            <Package className="h-6 w-6 text-muted-foreground transition-colors group-hover:text-primary" />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h4 className="truncate text-sm font-black text-foreground transition-colors group-hover:text-primary">
                                                {product.name}
                                            </h4>
                                            <div className="mt-0.5 flex items-center gap-2">
                                                <span className="text-xs font-bold text-muted-foreground">
                                                    {product.order_items_count}{' '}
                                                    sales
                                                </span>
                                                <span className="h-1 w-1 rounded-full bg-muted-foreground"></span>
                                                <span className="text-xs font-black text-emerald-500">
                                                    {formatPHP(product.price)}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="rounded-lg bg-background p-2 transition-colors group-hover:bg-primary/10">
                                            <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                                        </div>
                                    </motion.div>
                                ))}
                                {topProducts.length === 0 && (
                                    <div className="py-10 text-center">
                                        <p className="font-bold text-muted-foreground italic">
                                            No sales data yet.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>

                    {/* Recent Orders Table */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="overflow-hidden rounded-2xl border border-border bg-card"
                    >
                        <div className="flex items-center justify-between border-b border-border p-8">
                            <div>
                                <h3 className="text-xl font-black text-foreground">
                                    Recent Transactions
                                </h3>
                                <p className="mt-1 text-sm font-medium text-muted-foreground">
                                    Latest orders from customers.
                                </p>
                            </div>
                            <Link
                                href="/admin/orders"
                                className="rounded-xl bg-foreground px-4 py-2 text-xs font-black tracking-widest text-background uppercase transition-opacity hover:opacity-90"
                            >
                                Manage Orders
                            </Link>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-left">
                                <thead>
                                    <tr className="bg-background">
                                        <th className="px-8 py-4 text-[11px] font-black tracking-widest text-muted-foreground uppercase">
                                            Order ID
                                        </th>
                                        <th className="px-8 py-4 text-[11px] font-black tracking-widest text-muted-foreground uppercase">
                                            Customer
                                        </th>
                                        <th className="px-8 py-4 text-[11px] font-black tracking-widest text-muted-foreground uppercase">
                                            Amount
                                        </th>
                                        <th className="px-8 py-4 text-[11px] font-black tracking-widest text-muted-foreground uppercase">
                                            Status
                                        </th>
                                        <th className="px-8 py-4 text-[11px] font-black tracking-widest text-muted-foreground uppercase">
                                            Date
                                        </th>
                                        <th className="px-8 py-4"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {recentOrders.map((order) => (
                                        <tr
                                            key={order.id}
                                            className="group transition-colors hover:bg-accent/50"
                                        >
                                            <td className="px-8 py-5">
                                                <span className="text-sm font-black text-foreground">
                                                    #ORD-
                                                    {order.id
                                                        .toString()
                                                        .padStart(4, '0')}
                                                </span>
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-black text-primary">
                                                        {order.user?.name?.charAt(
                                                            0,
                                                        ) || 'U'}
                                                    </div>
                                                    <span className="text-sm font-bold text-foreground">
                                                        {order.user?.name ||
                                                            'Unknown'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-5">
                                                <span className="text-sm font-black text-foreground">
                                                    {formatPHP(
                                                        order.total_amount,
                                                    )}
                                                </span>
                                            </td>
                                            <td className="px-8 py-5">
                                                <StatusBadge
                                                    status={order.status}
                                                />
                                            </td>
                                            <td className="px-8 py-5 text-sm font-medium text-muted-foreground">
                                                {new Date(
                                                    order.created_at,
                                                ).toLocaleDateString()}
                                            </td>
                                            <td className="px-8 py-5 text-right">
                                                <Link
                                                    href={`/admin/orders/${order.id}`}
                                                    className="text-xs font-black tracking-widest text-primary uppercase hover:text-primary/80"
                                                >
                                                    Details
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                </main>
            </div>
        </div>
    );
}

function StatCard({ title, value, icon, bgColor, trend, trendColor }: any) {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-lg hover:shadow-foreground/5"
        >
            <div className="mb-4 flex items-start justify-between">
                <div className={`${bgColor} rounded-xl p-3`}>{icon}</div>
                <div
                    className={`text-[11px] font-black tracking-tighter uppercase ${trendColor}`}
                >
                    {trend}
                </div>
            </div>
            <div>
                <p className="mb-1 text-xs font-black tracking-widest text-muted-foreground uppercase">
                    {title}
                </p>
                <h3 className="text-2xl font-black tracking-tight text-foreground">
                    {value}
                </h3>
            </div>
        </motion.div>
    );
}

function StatusBadge({ status }: { status: string }) {
    const styles: any = {
        pending: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
        processing: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
        shipped: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
        delivered: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
        cancelled: 'bg-red-500/10 text-red-500 border-red-500/20',
    };

    return (
        <span
            className={`rounded-full border px-3 py-1 text-[10px] font-black tracking-widest uppercase ${styles[status] || styles.pending}`}
        >
            {status}
        </span>
    );
}
