import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import {
    ShoppingCart,
    Trash2,
    ArrowRight,
    Minus,
    Plus,
    ArrowLeft,
    AlertCircle,
    CheckCircle2,
} from 'lucide-react';
import StoreLayout from '@/layouts/store-layout';
import { getImageSrc, getProductElectronicsImage } from '@/lib/utils';
import { formatPHP } from '@/lib/utils';
import { home } from '@/routes';
import * as cart_routes from '@/routes/cart';
import * as checkout_routes from '@/routes/checkout';
import * as products_routes from '@/routes/products';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface Props {
    cart: any;
}

export default function Index({ cart }: Props) {
    const pageProps = usePage().props as { error?: string; success?: string };
    const [promoCode, setPromoCode] = useState('');
    const [promoError, setPromoError] = useState('');
    const [promoSuccess, setPromoSuccess] = useState('');

    const updateQuantity = (itemId: number, newQuantity: number) => {
        if (newQuantity < 1) return;
        if (newQuantity > 99) return;

        router.patch(cart_routes.update(itemId).url, {
            quantity: newQuantity,
        }, { replace: true, preserveScroll: true });
    };

    const removeItem = (itemId: number) => {
        router.delete(cart_routes.destroy(itemId).url, {
            replace: true,
            preserveScroll: true,
        });
    };

    const applyPromoCode = () => {
        if (!promoCode.trim()) {
            setPromoError('Please enter a promo code');
            setPromoSuccess('');
            return;
        }
        setPromoError('');
        setPromoSuccess('Invalid promo code');
    };

    const subtotal =
        cart?.items?.reduce((acc: number, item: any) => {
            return acc + item.price * item.quantity;
        }, 0) || 0;

    const shipping = subtotal > 500 ? 0 : 49;
    const discount = 0;
    const total = subtotal + shipping - discount;

    const itemCount =
        cart?.items?.reduce(
            (acc: number, item: any) => acc + item.quantity,
            0,
        ) || 0;

    return (
        <StoreLayout>
            <Head title="Shopping Cart" />

            <div className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-10 lg:px-14">
                <div className="flex flex-col gap-8 lg:flex-row">
                    <div className="flex-1 space-y-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center justify-between"
                        >
                            <h1 className="flex items-center gap-3 text-2xl font-black tracking-wider text-foreground">
                                <ShoppingCart className="h-6 w-6 text-primary" />
                                Your Cart
                            </h1>
                            <span className="text-sm font-semibold text-muted-foreground">
                                {itemCount} {itemCount === 1 ? 'item' : 'items'}
                            </span>
                        </motion.div>

                        {pageProps.error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-500"
                            >
                                <AlertCircle className="h-5 w-5 shrink-0" />
                                <span className="text-sm font-medium">
                                    {pageProps.error}
                                </span>
                            </motion.div>
                        )}

                        {pageProps.success && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-emerald-500"
                            >
                                <CheckCircle2 className="h-5 w-5 shrink-0" />
                                <span className="text-sm font-medium">
                                    {pageProps.success}
                                </span>
                            </motion.div>
                        )}

                        {cart?.items?.length === 0 ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-12 text-center backdrop-blur-sm"
                            >
                                <div className="mb-6 rounded-full bg-primary/10 p-6">
                                    <ShoppingCart className="h-12 w-12 text-primary" />
                                </div>
                                <h3 className="mb-2 text-xl font-bold text-foreground">
                                    Your cart is empty
                                </h3>
                                <p className="mb-6 text-sm text-muted-foreground">
                                    Add some items to get started
                                </p>
                                <Link
                                    href={home().url}
                                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-blue-500 px-6 py-3 font-semibold text-white transition-all hover:opacity-90"
                                >
                                    <ArrowLeft className="h-4 w-4" />
                                    Start Shopping
                                </Link>
                            </motion.div>
                        ) : (
                            <div className="space-y-4">
                                {cart?.items?.map((item: any, index: number) => (
                                    <motion.div
                                        key={item.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm sm:flex-row sm:items-center sm:p-6"
                                    >
                                        <Link
                                            href={products_routes.show(item.product.slug).url}
                                            className="shrink-0"
                                        >
                                            <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/5">
                                                {item.product.image ? (
                                                    <img
                                                        src={getImageSrc(item.product.image)}
                                                        alt={item.product.name}
                                                        className="h-full w-full object-contain"
                                                        loading="lazy"
                                                        onError={(e) => {
                                                            (e.target as HTMLImageElement).src =
                                                                getProductElectronicsImage(item.product);
                                                        }}
                                                    />
                                                ) : (
                                                    <img
                                                        src={getProductElectronicsImage(item.product)}
                                                        alt={item.product.name}
                                                        className="h-full w-full object-contain"
                                                        loading="lazy"
                                                    />
                                                )}
                                            </div>
                                        </Link>

                                        <div className="min-w-0 flex-1">
                                            <Link href={products_routes.show(item.product.slug).url}>
                                                <h3 className="truncate font-semibold text-foreground">
                                                    {item.product.name}
                                                </h3>
                                            </Link>
                                            <p className="text-sm text-muted-foreground">
                                                {formatPHP(item.price)} each
                                            </p>
                                            {item.product.stock_quantity < item.quantity && (
                                                <p className="flex items-center gap-1 text-xs font-medium text-red-500">
                                                    <AlertCircle className="h-3 w-3" />
                                                    Out of stock
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="flex items-center rounded-full border border-white/10 bg-white/5">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    disabled={item.quantity <= 1}
                                                    className="p-2 text-muted-foreground hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    <Minus className="h-4 w-4" />
                                                </button>
                                                <span className="min-w-[32px] px-2 text-center text-sm font-semibold text-foreground">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    disabled={item.quantity >= Math.min(99, item.product.stock_quantity)}
                                                    className="p-2 text-muted-foreground hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    <Plus className="h-4 w-4" />
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="p-2 text-muted-foreground hover:text-red-500 disabled:opacity-50"
                                            >
                                                <Trash2 className="h-5 w-5" />
                                            </button>
                                        </div>

                                        <div className="shrink-0 text-right">
                                            <p className="text-lg font-bold text-foreground">
                                                {formatPHP(item.price * item.quantity)}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>

                    <aside className="w-full space-y-6 lg:w-96">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="sticky top-24"
                        >
                            <h2 className="mb-4 text-xl font-bold text-foreground">
                                Order Summary
                            </h2>
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                                <div className="space-y-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Subtotal</span>
                                        <span className="font-semibold text-foreground">
                                            {formatPHP(subtotal)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Shipping</span>
                                        <span className="font-semibold text-foreground">
                                            {shipping === 0 ? 'FREE' : formatPHP(shipping)}
                                        </span>
                                    </div>
                                    {discount > 0 && (
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Discount</span>
                                            <span className="font-semibold text-emerald-500">
                                                -{formatPHP(discount)}
                                            </span>
                                        </div>
                                    )}
                                    <div className="flex justify-between border-t border-white/10 pt-4">
                                        <span className="font-semibold text-foreground">Total</span>
                                        <span className="text-xl font-bold text-primary">
                                            {formatPHP(total)}
                                        </span>
                                    </div>
                                </div>

                                {subtotal < 500 && (
                                    <div className="mt-4 rounded-xl border border-orange-500/20 bg-orange-500/10 p-3">
                                        <p className="text-xs font-medium text-orange-400">
                                            Add {formatPHP(500 - subtotal)} more for FREE shipping!
                                        </p>
                                    </div>
                                )}

                                <div className="mt-6 space-y-3">
                                    <Link
                                        href={checkout_routes.index().url}
                                        className={`flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-blue-500 px-6 py-4 font-semibold text-white transition-all hover:opacity-90 ${!cart || !cart.items || cart.items.length === 0 ? 'pointer-events-none opacity-50' : ''}`}
                                    >
                                        Checkout
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>

                                    <Link
                                        href={home().url}
                                        className="flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
                                    >
                                        <ArrowLeft className="h-4 w-4" />
                                        Continue Shopping
                                    </Link>
                                </div>
                            </div>

                            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                                <h4 className="mb-4 text-sm font-semibold text-foreground">
                                    Promo Code
                                </h4>
                                <div className="space-y-3">
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={promoCode}
                                            onChange={(e) => setPromoCode(e.target.value)}
                                            placeholder="Enter code"
                                            className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20"
                                        />
                                        <button
                                            onClick={applyPromoCode}
                                            className="rounded-xl bg-gradient-to-r from-orange-500 to-blue-500 px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                                        >
                                            Apply
                                        </button>
                                    </div>
                                    <AnimatePresence>
                                        {promoError && (
                                            <motion.p
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0 }}
                                                className="text-xs font-medium text-red-500"
                                            >
                                                {promoError}
                                            </motion.p>
                                        )}
                                        {promoSuccess && (
                                            <motion.p
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0 }}
                                                className="text-xs font-medium text-emerald-500"
                                            >
                                                {promoSuccess}
                                            </motion.p>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </motion.div>
                    </aside>
                </div>
            </div>
        </StoreLayout>
    );
}