import { Head, Link } from '@inertiajs/react';
import {
    Package,
    Truck,
    ArrowLeft,
    CheckCircle2,
    Clock,
    XCircle,
    ShoppingBag,
    MapPin,
    CreditCard,
    Circle,
} from 'lucide-react';
import StoreLayout from '@/layouts/store-layout';
import { getImageSrc, getProductElectronicsImage } from '@/lib/utils';
import { formatPHP } from '@/lib/utils';
import * as orders_routes from '@/routes/orders';
import { motion } from 'framer-motion';

interface Props {
    order: any;
}

const STATUS_PROGRESS = ['pending', 'processing', 'shipped', 'delivered'];

export default function Show({ order }: Props) {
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
                return <Clock className="h-6 w-6" />;
            case 'processing':
                return <Clock className="h-6 w-6" />;
            case 'shipped':
                return <Truck className="h-6 w-6" />;
            case 'delivered':
                return <CheckCircle2 className="h-6 w-6" />;
            case 'cancelled':
                return <XCircle className="h-6 w-6" />;
            default:
                return null;
        }
    };

    const currentStatusIndex = STATUS_PROGRESS.indexOf(order.status);
    const isCancelled = order.status === 'cancelled';

    return (
        <StoreLayout>
            <Head title={`Order #ORD-${order.id}`} />

            <div className="mx-auto max-w-4xl space-y-12 pb-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-start justify-between gap-6 border-b border-border pb-8 sm:flex-row sm:items-center"
                >
                    <div className="space-y-2">
                        <Link
                            href={orders_routes.index().url}
                            className="flex items-center gap-2 text-xs font-black tracking-widest text-muted-foreground uppercase transition-colors hover:text-primary"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            My Orders
                        </Link>
                        <h1 className="text-4xl font-black tracking-widest text-foreground uppercase">
                            Order #ORD-{order.id}
                        </h1>
                        <p className="font-bold text-muted-foreground italic">
                            Placed on{' '}
                            {new Date(order.created_at).toLocaleDateString()}
                        </p>
                    </div>
                    <div
                        className={`inline-flex items-center gap-2 rounded-2xl border px-6 py-3 text-sm font-black tracking-widest uppercase shadow-sm ${getStatusStyle(order.status)}`}
                    >
                        {getStatusIcon(order.status)}
                        {order.status}
                    </div>
                </motion.div>

                {!isCancelled && order.status !== 'delivered' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="overflow-hidden rounded-3xl border border-border bg-card"
                    >
                        <div className="flex items-center gap-3 border-b border-border p-8">
                            <Package className="h-6 w-6 text-primary" />
                            <h3 className="text-xl font-black tracking-widest text-foreground uppercase">
                                Order Progress
                            </h3>
                        </div>
                        <div className="flex items-center justify-between p-8">
                            <div className="flex w-full items-center justify-between">
                                {STATUS_PROGRESS.map((status, index) => {
                                    const isCompleted = index <= currentStatusIndex;
                                    const isCurrent = index === currentStatusIndex;
                                    return (
                                        <div key={status} className="flex flex-1 items-center">
                                            <div className="flex flex-col items-center">
                                                <div
                                                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 ${
                                                        isCompleted
                                                            ? 'border-primary bg-primary text-primary-foreground'
                                                            : 'border-border bg-muted text-muted-foreground'
                                                    }`}
                                                >
                                                    {isCompleted ? (
                                                        <CheckCircle2 className="h-6 w-6" />
                                                    ) : (
                                                        <Circle className="h-4 w-4" />
                                                    )}
                                                </div>
                                                <span
                                                    className={`mt-3 text-xs font-black tracking-widest uppercase ${
                                                        isCurrent
                                                            ? 'text-primary'
                                                            : isCompleted
                                                            ? 'text-foreground'
                                                            : 'text-muted-foreground'
                                                    }`}
                                                >
                                                    {status}
                                                </span>
                                            </div>
                                            {index < STATUS_PROGRESS.length - 1 && (
                                                <div
                                                    className={`flex-1 h-1 mx-4 ${
                                                        index < currentStatusIndex
                                                            ? 'bg-primary'
                                                            : 'bg-border'
                                                    }`}
                                                />
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                )}

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="overflow-hidden rounded-3xl border border-border bg-card md:col-span-2"
                    >
                        <div className="flex items-center gap-3 border-b border-border p-8">
                            <ShoppingBag className="h-6 w-6 text-primary" />
                            <h3 className="text-xl font-black tracking-widest text-foreground uppercase">
                                Order Items
                            </h3>
                        </div>
                        <div className="divide-y divide-border">
                            {order.items.map((item: any) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="group flex items-center gap-6 p-8 transition-colors hover:bg-accent/50"
                                >
                                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-accent">
                                        {item.product.image ? (
                                            <img
                                                src={getImageSrc(
                                                    item.product.image,
                                                )}
                                                alt={item.product.name}
                                                className="h-full w-full rounded-xl object-contain"
                                                loading="lazy"
                                            />
                                        ) : (
                                            <img
                                                src={getProductElectronicsImage(
                                                    item.product,
                                                )}
                                                alt={item.product.name}
                                                className="h-full w-full rounded-xl object-contain"
                                                loading="lazy"
                                            />
                                        )}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h4 className="truncate text-lg font-black text-foreground">
                                            {item.product.name}
                                        </h4>
                                        <p className="text-sm font-bold tracking-widest text-muted-foreground uppercase">
                                            Qty: {item.quantity} x{' '}
                                            {formatPHP(item.price)}
                                        </p>
                                    </div>
                                    <div className="text-xl font-black text-foreground">
                                        {formatPHP(item.quantity * item.price)}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        <div className="flex items-center justify-between bg-foreground p-8 text-background">
                            <span className="text-lg font-black tracking-widest uppercase">
                                Total Paid
                            </span>
                            <span className="text-3xl font-black">
                                {formatPHP(order.total_amount)}
                            </span>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-4 overflow-hidden rounded-3xl border border-border bg-card p-8"
                    >
                        <div className="flex items-center gap-3 text-primary">
                            <MapPin className="h-6 w-6" />
                            <h3 className="text-lg font-black tracking-widest uppercase">
                                Shipping Address
                            </h3>
                        </div>
                        <p className="leading-relaxed font-medium text-muted-foreground italic">
                            {order.shipping_address}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-4 overflow-hidden rounded-3xl border border-border bg-card p-8"
                    >
                        <div className="flex items-center gap-3 text-primary">
                            <CreditCard className="h-6 w-6" />
                            <h3 className="text-lg font-black tracking-widest uppercase">
                                Payment Details
                            </h3>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <p className="mb-1 text-xs font-black tracking-widest text-muted-foreground uppercase">
                                    Method
                                </p>
                                <p className="text-lg font-black tracking-widest text-foreground uppercase">
                                    {order.payment_method}
                                </p>
                            </div>
                            <div>
                                <p className="mb-1 text-xs font-black tracking-widest text-muted-foreground uppercase">
                                    Status
                                </p>
                                <span
                                    className={`inline-flex rounded-full px-3 py-1 text-xs font-black tracking-widest uppercase ${order.payment_status === 'paid' ? 'border border-green-500/20 bg-green-500/10 text-green-600' : 'border border-amber-500/20 bg-amber-500/10 text-amber-600'}`}
                                >
                                    {order.payment_status}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="relative space-y-6 overflow-hidden rounded-3xl bg-primary p-12 text-center text-primary-foreground shadow-2xl shadow-primary/20"
                >
                    <div className="relative z-10 space-y-4">
                        <Truck className="mx-auto h-16 w-16 opacity-50" />
                        <h2 className="text-3xl font-black tracking-widest uppercase">
                            Tracking Info
                        </h2>
                        <p className="mx-auto max-w-md font-bold italic opacity-80">
                            Your order is currently in the{' '}
                            <span className="underline">{order.status}</span>{' '}
                            stage. We'll notify you once there's an update!
                        </p>
                    </div>
                    <div className="absolute top-0 right-0 -mt-16 -mr-16 h-64 w-64 opacity-20 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 -mb-16 -ml-16 h-64 w-64 opacity-20 blur-3xl"></div>
                </motion.div>
            </div>
        </StoreLayout>
    );
}
