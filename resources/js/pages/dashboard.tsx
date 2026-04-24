import { Head, Link } from '@inertiajs/react';
import { usePage, router } from '@inertiajs/react';
import {
    ShoppingBag,
    Heart,
    Package,
    DollarSign,
    TrendingUp,
    Clock,
    Star,
    Home,
    LogOut,
    Settings,
    ShoppingCart,
    User,
} from 'lucide-react';
import { formatPHP } from '@/lib/utils';
import { motion } from 'framer-motion';
import * as cart_routes from '@/routes/cart';
import * as orders_routes from '@/routes/orders';
import * as wishlist_routes from '@/routes/wishlist';
import { home, login } from '@/routes';
import StoreLayout from '@/layouts/store-layout';

interface Order {
    id: number;
    status: string;
    total_amount: number;
    created_at: string;
    items: Array<{
        product: {
            name: string;
            slug: string;
        };
    }>;
}

interface Props {
    recentOrders: Order[];
    wishlistCount: number;
    stats: {
        totalOrders: number;
        totalSpent: number;
    };
}

export default function Dashboard({
    recentOrders,
    wishlistCount,
    stats,
}: Props) {
    const { auth, cartCount } = usePage().props as any;

    const navItems = [
        {
            title: 'Dashboard',
            href: '/dashboard',
            icon: TrendingUp,
            active: true,
        },
        {
            title: 'My Orders',
            href: orders_routes.index().url,
            icon: ShoppingBag,
        },
        { title: 'Cart', href: cart_routes.index().url, icon: ShoppingCart },
        { title: 'Wishlist', href: wishlist_routes.index().url, icon: Heart },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending':
                return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
            case 'processing':
                return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
            case 'shipped':
                return 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20';
            case 'delivered':
                return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
            case 'cancelled':
                return 'bg-red-500/10 text-red-500 border-red-500/20';
            default:
                return 'bg-muted text-muted-foreground border-border';
        }
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
                <div className="flex h-16 items-center justify-between px-6">
                    <div className="flex items-center gap-4">
                        <Link
                            href={home().url}
                            className="text-xl font-black tracking-[0.3em] text-foreground transition-colors hover:text-primary"
                        >
                            GADJIT
                        </Link>
                        <span className="rounded-lg bg-accent px-2 py-1 text-xs font-bold tracking-widest text-muted-foreground uppercase">
                            My Account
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
                    <div className="mb-6 flex items-center gap-3 px-4 pt-2">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                            <User className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-foreground">
                                {auth.user?.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {auth.user?.email}
                            </p>
                        </div>
                    </div>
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
                        <div className="mt-4 border-t border-border pt-4">
                            <Link
                                href="/settings/profile"
                                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-muted-foreground transition-all hover:bg-accent hover:text-foreground"
                            >
                                <Settings className="h-5 w-5" />
                                Settings
                            </Link>
                        </div>
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1 p-6">
                    {/* Welcome Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center"
                    >
                        <div>
                            <h1 className="text-3xl font-black tracking-tight text-foreground">
                                Welcome back, {auth.user?.name}!
                            </h1>
                            <p className="font-medium text-muted-foreground">
                                Here's what's happening with your account.
                            </p>
                        </div>
                    </motion.div>

                    {/* Stats Cards */}
                    <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="rounded-2xl border border-border bg-card p-6"
                        >
                            <div className="mb-4 flex items-center gap-4">
                                <div className="rounded-xl bg-blue-500/10 p-3">
                                    <ShoppingBag className="h-6 w-6 text-blue-500" />
                                </div>
                            </div>
                            <p className="mb-1 text-xs font-black tracking-widest text-muted-foreground uppercase">
                                Total Orders
                            </p>
                            <h3 className="text-2xl font-black text-foreground">
                                {stats.totalOrders}
                            </h3>
                        </motion.div>
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="rounded-2xl border border-border bg-card p-6"
                        >
                            <div className="mb-4 flex items-center gap-4">
                                <div className="rounded-xl bg-emerald-500/10 p-3">
                                    <DollarSign className="h-6 w-6 text-emerald-500" />
                                </div>
                            </div>
                            <p className="mb-1 text-xs font-black tracking-widest text-muted-foreground uppercase">
                                Total Spent
                            </p>
                            <h3 className="text-2xl font-black text-foreground">
                                {formatPHP(stats.totalSpent)}
                            </h3>
                        </motion.div>
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="rounded-2xl border border-border bg-card p-6"
                        >
                            <div className="mb-4 flex items-center gap-4">
                                <div className="rounded-xl bg-red-500/10 p-3">
                                    <Heart className="h-6 w-6 text-red-500" />
                                </div>
                            </div>
                            <p className="mb-1 text-xs font-black tracking-widest text-muted-foreground uppercase">
                                Wishlist Items
                            </p>
                            <h3 className="text-2xl font-black text-foreground">
                                {wishlistCount}
                            </h3>
                        </motion.div>
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="rounded-2xl border border-border bg-card p-6"
                        >
                            <div className="mb-4 flex items-center gap-4">
                                <div className="rounded-xl bg-purple-500/10 p-3">
                                    <Package className="h-6 w-6 text-purple-500" />
                                </div>
                            </div>
                            <p className="mb-1 text-xs font-black tracking-widest text-muted-foreground uppercase">
                                Cart Items
                            </p>
                            <h3 className="text-2xl font-black text-foreground">
                                {cartCount}
                            </h3>
                        </motion.div>
                    </div>

                    {/* Quick Actions */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3"
                    >
                        <Link
                            href={cart_routes.index().url}
                            className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-blue-500/50"
                        >
                            <div className="flex items-center gap-4">
                                <div className="rounded-xl bg-blue-500/10 p-3 transition-colors group-hover:bg-blue-500/20">
                                    <ShoppingCart className="h-6 w-6 text-blue-500" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-black text-foreground">
                                        Cart
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                        {cartCount} items
                                    </p>
                                </div>
                            </div>
                        </Link>
                        <Link
                            href={wishlist_routes.index().url}
                            className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-red-500/50"
                        >
                            <div className="flex items-center gap-4">
                                <div className="rounded-xl bg-red-500/10 p-3 transition-colors group-hover:bg-red-500/20">
                                    <Heart className="h-6 w-6 text-red-500" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-black text-foreground">
                                        Wishlist
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                        {wishlistCount} items
                                    </p>
                                </div>
                            </div>
                        </Link>
                        <Link
                            href={orders_routes.index().url}
                            className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-emerald-500/50"
                        >
                            <div className="flex items-center gap-4">
                                <div className="rounded-xl bg-emerald-500/10 p-3 transition-colors group-hover:bg-emerald-500/20">
                                    <Package className="h-6 w-6 text-emerald-500" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-black text-foreground">
                                        Orders
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                        View history
                                    </p>
                                </div>
                            </div>
                        </Link>
                    </motion.div>

                    {/* Recent Orders */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="overflow-hidden rounded-2xl border border-border bg-card"
                    >
                        <div className="flex items-center justify-between border-b border-border p-6">
                            <div>
                                <h3 className="text-xl font-black text-foreground">
                                    Recent Orders
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    Your latest orders
                                </p>
                            </div>
                            <Link
                                href={orders_routes.index().url}
                                className="text-sm font-bold text-primary hover:text-primary/80"
                            >
                                View all →
                            </Link>
                        </div>

                        {recentOrders.length > 0 ? (
                            <div className="divide-y divide-border">
                                {recentOrders.map((order, index) => (
                                    <motion.div
                                        key={order.id}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{
                                            delay: 0.4 + index * 0.1,
                                        }}
                                        className="flex items-center justify-between p-6 transition-colors hover:bg-accent/50"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-background">
                                                <Package className="h-6 w-6 text-muted-foreground" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-foreground">
                                                    Order #{order.id}
                                                </p>
                                                <p className="text-sm text-muted-foreground">
                                                    {order.items.length} item
                                                    {order.items.length !== 1
                                                        ? 's'
                                                        : ''}{' '}
                                                    •{' '}
                                                    {formatPHP(
                                                        order.total_amount,
                                                    )}{' '}
                                                    •{' '}
                                                    {new Date(
                                                        order.created_at,
                                                    ).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span
                                                className={`rounded-full border px-3 py-1 text-[10px] font-black tracking-widest uppercase ${getStatusColor(order.status)}`}
                                            >
                                                {order.status}
                                            </span>
                                            <Link
                                                href={
                                                    orders_routes.show(order.id)
                                                        .url
                                                }
                                                className="text-sm font-bold text-primary hover:text-primary/80"
                                            >
                                                View
                                            </Link>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="p-12 text-center">
                                <div className="mb-4 inline-block rounded-full bg-muted p-4">
                                    <Package className="h-8 w-8 text-muted-foreground" />
                                </div>
                                <p className="font-bold text-muted-foreground">
                                    No orders yet
                                </p>
                                <Link
                                    href="/products"
                                    className="mt-4 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:bg-primary/90"
                                >
                                    Start Shopping
                                </Link>
                            </div>
                        )}
                    </motion.div>
                </main>
            </div>
        </div>
    );
}
