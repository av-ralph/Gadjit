import { Head, Link } from '@inertiajs/react';
import {
    Package,
    Truck,
    ArrowRight,
    ShoppingBag,
    Clock,
    CheckCircle2,
    XCircle,
    Search,
    ArrowLeft,
} from 'lucide-react';
import StoreLayout from '@/layouts/store-layout';
import { formatPHP } from '@/lib/utils';
import { home } from '@/routes';
import * as orders_routes from '@/routes/orders';
import { motion } from 'framer-motion';

interface Props {
    orders: any[];
}

export default function Index({ orders }: Props) {
    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'pending':
                return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
            case 'processing':
                return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
            case 'shipped':
                return 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20';
            case 'delivered':
                return 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20';
            case 'cancelled':
                return 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20';
            default:
                return 'bg-muted text-muted-foreground border-border';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'pending':
                return <Clock className="h-4 w-4" />;
            case 'processing':
                return <Clock className="h-4 w-4" />;
            case 'shipped':
                return <Truck className="h-4 w-4" />;
            case 'delivered':
                return <CheckCircle2 className="h-4 w-4" />;
            case 'cancelled':
                return <XCircle className="h-4 w-4" />;
            default:
                return null;
        }
    };

    return (
        <StoreLayout>
            <Head title="My Orders" />

            <div className="mx-auto max-w-5xl space-y-12 pb-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-start justify-between gap-6 border-b border-border pb-8 sm:flex-row sm:items-center"
                >
                    <h1 className="flex items-center gap-4 text-4xl font-black tracking-widest text-foreground uppercase">
                        <ShoppingBag className="h-10 w-10 text-primary" />
                        My Orders
                    </h1>
                    <div className="flex items-center gap-4 font-bold text-muted-foreground italic">
                        {orders.length} orders placed so far
                    </div>
                </motion.div>

                <div className="space-y-6">
                    {orders.map((order, index) => (
                        <motion.div
                            key={order.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="group overflow-hidden rounded-3xl border border-border bg-card transition-all hover:border-primary/30"
                        >
                            <div className="flex flex-col justify-between gap-6 border-b border-border bg-accent/30 p-8 transition-colors group-hover:bg-primary/5 md:flex-row md:items-center">
                                <div className="flex items-center gap-6">
                                    <div className="flex flex-col">
                                        <span className="mb-1 text-[10px] font-black tracking-widest text-muted-foreground uppercase">
                                            Order Date
                                        </span>
                                        <span className="text-sm font-black text-foreground">
                                            {new Date(
                                                order.created_at,
                                            ).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <div className="h-8 w-px bg-border"></div>
                                    <div className="flex flex-col">
                                        <span className="mb-1 text-[10px] font-black tracking-widest text-muted-foreground uppercase">
                                            Total Amount
                                        </span>
                                        <span className="text-sm font-black text-primary">
                                            {formatPHP(order.total_amount)}
                                        </span>
                                    </div>
                                    <div className="hidden h-8 w-px bg-border sm:block"></div>
                                    <div className="flex hidden flex-col sm:flex">
                                        <span className="mb-1 text-[10px] font-black tracking-widest text-muted-foreground uppercase">
                                            Order ID
                                        </span>
                                        <span className="text-sm font-black text-foreground">
                                            #ORD-{order.id}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span
                                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-black tracking-widest uppercase shadow-sm ${getStatusStyle(order.status)}`}
                                    >
                                        {getStatusIcon(order.status)}
                                        {order.status}
                                    </span>
                                    <Link
                                        href={orders_routes.show(order.id).url}
                                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-2 text-xs font-black tracking-widest text-primary uppercase shadow-sm transition-all hover:bg-primary hover:text-primary-foreground"
                                    >
                                        Order Details
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </div>
                            </div>
                            <div className="flex items-center justify-between gap-4 p-8">
                                <div className="flex items-center gap-4">
                                    <div className="flex -space-x-4">
                                        {[...Array(Math.min(3, 1))].map(
                                            (_, i) => (
                                                <div
                                                    key={i}
                                                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-card bg-card shadow-sm"
                                                >
                                                    <Package className="h-6 w-6 text-muted-foreground" />
                                                </div>
                                            ),
                                        )}
                                    </div>
                                    <p className="text-sm font-bold text-muted-foreground italic">
                                        Standard shipping to{' '}
                                        {order.shipping_address
                                            .split(',')
                                            .pop()
                                            ?.trim() || 'your address'}
                                    </p>
                                </div>
                                <div className="flex flex-col items-end">
                                    <span className="mb-1 text-[10px] font-black tracking-widest text-muted-foreground uppercase">
                                        Payment Status
                                    </span>
                                    <span
                                        className={`text-xs font-black tracking-widest uppercase ${order.payment_status === 'paid' ? 'text-green-500' : 'text-amber-500'}`}
                                    >
                                        {order.payment_status}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}

                    {orders.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="group relative space-y-8 overflow-hidden rounded-3xl border border-border bg-card py-24 text-center"
                        >
                            <div className="relative z-10 space-y-6">
                                <div className="inline-block rounded-full bg-primary/10 p-8">
                                    <Search className="h-20 w-20 text-primary/50 transition-transform duration-500 group-hover:scale-110" />
                                </div>
                                <div className="space-y-2">
                                    <h2 className="text-3xl font-black tracking-widest text-foreground uppercase">
                                        No orders found
                                    </h2>
                                    <p className="mx-auto max-w-md text-lg leading-relaxed font-bold text-muted-foreground italic">
                                        It looks like you haven't placed any
                                        orders yet. Start exploring our amazing
                                        collection!
                                    </p>
                                </div>
                                <Link
                                    href={home().url}
                                    className="inline-flex items-center gap-3 rounded-2xl bg-primary px-10 py-5 font-black tracking-widest text-primary-foreground uppercase shadow-2xl shadow-primary/20 transition-all hover:bg-primary/90"
                                >
                                    Explore Shop
                                    <ArrowRight className="h-6 w-6" />
                                </Link>
                            </div>
                            <div className="absolute top-0 right-0 -mt-20 -mr-20 h-80 w-80 rounded-full bg-primary/10 opacity-30 blur-3xl"></div>
                            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 h-80 w-80 rounded-full bg-blue-500/10 opacity-30 blur-3xl"></div>
                        </motion.div>
                    )}
                </div>
            </div>
        </StoreLayout>
    );
}
