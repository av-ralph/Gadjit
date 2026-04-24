import { Head, Link, useForm } from '@inertiajs/react';
import {
    Heart,
    ShoppingCart,
    Trash2,
    ArrowRight,
    ShoppingBag,
    Package,
    ArrowLeft,
} from 'lucide-react';
import StoreLayout from '@/layouts/store-layout';
import { getImageSrc, getProductElectronicsImage } from '@/lib/utils';
import { formatPHP } from '@/lib/utils';
import { home } from '@/routes';
import * as cart_routes from '@/routes/cart';
import * as products_routes from '@/routes/products';
import * as wishlist_routes from '@/routes/wishlist';
import { motion } from 'framer-motion';

interface Props {
    wishlist: any[];
}

export default function Index({ wishlist }: Props) {
    const { post, delete: destroy, processing } = useForm();

    const removeFromWishlist = (productId: number) => {
        post(wishlist_routes.store(productId).url, {
            preserveScroll: true,
        });
    };

    const addToCart = (productId: number) => {
        post(cart_routes.store().url, {
            product_id: productId,
            quantity: 1,
            preserveScroll: true,
        });
    };

    return (
        <StoreLayout>
            <Head title="My Wishlist" />

            <div className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-10 lg:px-14 space-y-12 pb-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-start justify-between gap-6 border-b border-border pb-8 sm:flex-row sm:items-center"
                >
                    <h1 className="flex items-center gap-4 text-4xl font-black tracking-widest text-foreground uppercase">
                        <Heart className="h-10 w-10 fill-current text-destructive" />
                        My Wishlist
                    </h1>
                    <div className="flex items-center gap-4 text-xs font-bold tracking-widest text-muted-foreground uppercase italic">
                        {wishlist.length} Items Saved
                    </div>
                </motion.div>

                {wishlist.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-12 text-center"
                    >
                        <div className="mb-6 rounded-full bg-destructive/10 p-6">
                            <Heart className="h-12 w-12 text-destructive" />
                        </div>
                        <h3 className="mb-2 text-xl font-bold text-foreground">
                            Your wishlist is empty
                        </h3>
                        <p className="mb-6 text-sm text-muted-foreground">
                            Save items you love by clicking the heart icon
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
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {wishlist.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all hover:border-primary/30"
                            >
                                <div className="relative aspect-square shrink-0 overflow-hidden bg-gradient-to-br from-muted/30 to-muted/10">
                                    <Link href={products_routes.show(item.product.slug).url} className="block h-full w-full">
                                        {item.product.image ? (
                                            <img
                                                src={getImageSrc(item.product.image)}
                                                alt={item.product.name}
                                                className="h-full w-full object-contain p-4"
                                                loading="lazy"
                                            />
                                        ) : (
                                            <img
                                                src={getProductElectronicsImage(item.product)}
                                                alt={item.product.name}
                                                className="h-full w-full object-contain p-4"
                                                loading="lazy"
                                            />
                                        )}
                                    </Link>
                                    <button
                                        onClick={() => removeFromWishlist(item.product_id)}
                                        className="absolute top-3 right-3 rounded-full bg-background/80 p-2 text-destructive shadow-xl transition-all hover:bg-destructive hover:text-white"
                                        title="Remove from wishlist"
                                    >
                                        <Trash2 className="h-5 w-5" />
                                    </button>
                                </div>

                                <div className="flex flex-1 flex-col space-y-2 p-4">
                                    <Link href={products_routes.show(item.product.slug).url}>
                                        <h3 className="line-clamp-1 text-lg font-black text-foreground transition-colors group-hover:text-primary">
                                            {item.product.name}
                                        </h3>
                                    </Link>
                                    <p className="text-xs text-muted-foreground line-clamp-2">
                                        {item.product.description?.substring(0, 60)}...
                                    </p>
                                    <div className="mt-auto flex items-center justify-between">
                                        <span className="text-xl font-black text-foreground">
                                            {formatPHP(item.product.price)}
                                        </span>
                                        <button
                                            onClick={() => addToCart(item.product_id)}
                                            disabled={processing || item.product.stock_quantity === 0}
                                            className="rounded-xl bg-primary px-4 py-2 text-sm font-black text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 active:scale-95 disabled:opacity-50"
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </StoreLayout>
    );
}