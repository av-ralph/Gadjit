import { Head, Link, router } from '@inertiajs/react';
import {
    ShoppingCart,
    Heart,
    Star,
    Package,
    ShieldCheck,
    Truck,
    ArrowLeft,
    Plus,
    Minus,
    Zap,
    Sparkles,
    ChevronRight,
} from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import StoreLayout from '@/layouts/store-layout';
import { getImageSrc, getProductElectronicsImage } from '@/lib/utils';
import { formatPHP } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ThreeDBackground } from '@/components/ThreeDBackground';
import * as cart_routes from '@/routes/cart';
import * as wishlist_routes from '@/routes/wishlist';

interface Props {
    product: any;
}

export default function Show({ product }: Props) {
    const [quantity, setQuantity] = useState(1);
    const [isAdding, setIsAdding] = useState(false);

    // Mouse Parallax for Image
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 150 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    const rotateX = useTransform(springY, [-0.5, 0.5], [10, -10]);
    const rotateY = useTransform(springX, [-0.5, 0.5], [-10, 10]);

    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        mouseX.set(clientX / innerWidth - 0.5);
        mouseY.set(clientY / innerHeight - 0.5);
    };

    const addToCart = (e: React.FormEvent) => {
        e.preventDefault();
        setIsAdding(true);
        router.post(cart_routes.store().url, {
            product_id: product.id,
            quantity: quantity,
            preserveScroll: true,
            onFinish: () => setIsAdding(false),
        });
    };

    const handleAddToWishlist = () => {
        router.post(wishlist_routes.store(product.id).url, {}, { preserveScroll: true });
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <StoreLayout>
            <Head title={`${product.name} - Gadjit`} />
            <ThreeDBackground />

            <div className="relative z-10 mx-auto w-full px-6 py-10 sm:px-10 lg:px-14">
                {/* Breadcrumbs */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-10 flex items-center gap-4 text-sm"
                >
                    <Link
                        href="/products"
                        className="group flex items-center gap-2 font-bold text-muted-foreground transition-all hover:text-primary"
                    >
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted/50 transition-all group-hover:bg-primary/10 group-hover:text-primary">
                            <ArrowLeft className="h-4 w-4" />
                        </div>
                        Back to Shop
                    </Link>
                    <div className="h-1 w-1 rounded-full bg-muted-foreground/30" />
                    <span className="font-bold text-muted-foreground/60 uppercase tracking-widest">
                        {product.category.name}
                    </span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground/30" />
                    <span className="font-black text-foreground uppercase tracking-widest">
                        {product.name}
                    </span>
                </motion.div>

                <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-start">
                    {/* Product Image Section */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="relative"
                        onMouseMove={handleMouseMove}
                    >
                        <motion.div
                            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                            className="relative aspect-square overflow-hidden rounded-[3rem] border border-white/20 bg-background/40 shadow-2xl backdrop-blur-3xl"
                        >
                            {/* Inner Glow */}
                            <div className="absolute inset-0 z-0 bg-gradient-to-tr from-primary/5 via-transparent to-purple-500/5" />
                            
                            <motion.div 
                                className="relative z-10 flex h-full w-full items-center justify-center p-12"
                                style={{ translateZ: 50 }}
                            >
                                {product.image ? (
                                    <img
                                        src={getImageSrc(product.image)}
                                        alt={product.name}
                                        className="max-h-full max-w-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
                                        loading="lazy"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src =
                                                getProductElectronicsImage(product);
                                        }}
                                    />
                                ) : (
                                    <img
                                        src={getProductElectronicsImage(product)}
                                        alt={product.name}
                                        className="max-h-full max-w-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
                                        loading="lazy"
                                    />
                                )}
                            </motion.div>

                            {/* Floating Badge */}
                            <div className="absolute bottom-8 left-8 z-20">
                                <Badge className="rounded-2xl bg-primary/20 px-6 py-3 text-xs font-black uppercase tracking-[0.2em] text-primary border-none backdrop-blur-xl">
                                    <Sparkles className="mr-2 h-4 w-4 fill-primary" />
                                    Premium Grade
                                </Badge>
                            </div>
                        </motion.div>

                        {/* Background Decoration */}
                        <div className="absolute -top-10 -right-10 -z-10 h-64 w-64 rounded-full bg-primary/10 blur-[100px]" />
                        <div className="absolute -bottom-10 -left-10 -z-10 h-64 w-64 rounded-full bg-purple-500/10 blur-[100px]" />
                    </motion.div>

                    {/* Product Info Section */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="flex flex-col space-y-10"
                    >
                        <div className="space-y-6">
                            <motion.div variants={itemVariants} className="flex items-center justify-between">
                                <Badge className="rounded-full bg-primary/10 px-4 py-1.5 text-[10px] font-black tracking-[0.2em] text-primary uppercase border-none">
                                    {product.category.name}
                                </Badge>
                                <div className="flex items-center gap-2">
                                    <div className="flex text-orange-400">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className={`h-4 w-4 ${i < 4 ? 'fill-current' : 'opacity-30'}`}
                                            />
                                        ))}
                                    </div>
                                    <span className="text-sm font-black text-foreground">
                                        4.9
                                    </span>
                                    <span className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest">
                                        (128 Reviews)
                                    </span>
                                </div>
                            </motion.div>

                            <motion.h1 
                                variants={itemVariants}
                                className="text-5xl font-black tracking-tight text-foreground sm:text-6xl"
                            >
                                {product.name}
                            </motion.h1>

                            <motion.div variants={itemVariants} className="flex items-baseline gap-4">
                                <p className="text-4xl font-black tracking-tighter text-foreground">
                                    {formatPHP(product.price)}
                                </p>
                                <p className="text-sm font-bold text-muted-foreground/60 line-through">
                                    {formatPHP(product.price * 1.2)}
                                </p>
                                <Badge className="bg-green-500/10 text-green-500 border-none font-black text-[10px] uppercase tracking-widest">
                                    Save 20%
                                </Badge>
                            </motion.div>

                            <motion.p 
                                variants={itemVariants}
                                className="text-lg leading-relaxed text-muted-foreground/80"
                            >
                                {product.description}
                            </motion.p>
                        </div>

                        <motion.div variants={itemVariants} className="space-y-8 rounded-[2.5rem] border border-white/20 bg-background/40 p-8 shadow-2xl backdrop-blur-3xl">
                            <div className="flex flex-wrap items-center gap-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
                                        Quantity
                                    </label>
                                    <div className="flex items-center overflow-hidden rounded-2xl border border-white/20 bg-background/50 shadow-inner">
                                        <button
                                            onClick={() =>
                                                setQuantity(Math.max(1, quantity - 1))
                                            }
                                            className="p-4 text-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                                        >
                                            <Minus className="h-5 w-5" />
                                        </button>
                                        <span className="min-w-[60px] px-4 text-center text-xl font-black text-foreground">
                                            {quantity}
                                        </span>
                                        <button
                                            onClick={() =>
                                                setQuantity(
                                                    Math.min(
                                                        product.stock_quantity,
                                                        quantity + 1,
                                                    ),
                                                )
                                            }
                                            className="p-4 text-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                                        >
                                            <Plus className="h-5 w-5" />
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
                                        Availability
                                    </label>
                                    <div className="flex flex-col">
                                        <span className={`text-lg font-black ${product.stock_quantity < 10 ? 'text-destructive' : 'text-green-500'}`}>
                                            {product.stock_quantity > 0 ? `${product.stock_quantity} In Stock` : 'Out of Stock'}
                                        </span>
                                        <span className="text-xs font-bold text-muted-foreground/60">
                                            Ready for immediate dispatch
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-4 sm:flex-row">
                                <Button
                                    onClick={addToCart}
                                    disabled={
                                        isAdding || product.stock_quantity === 0
                                    }
                                    className="group relative h-16 flex-1 overflow-hidden rounded-2xl bg-primary px-8 text-lg font-black tracking-[0.2em] text-primary-foreground uppercase shadow-2xl shadow-primary/30 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-3">
                                        {isAdding ? (
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                            >
                                                <Zap className="h-6 w-6 fill-current" />
                                            </motion.div>
                                        ) : (
                                            <Zap className="h-6 w-6 fill-current" />
                                        )}
                                        {isAdding ? 'Adding...' : 'Add to Cart'}
                                    </span>
                                    <motion.div
                                        className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                        animate={{ x: ['-100%', '100%'] }}
                                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                                    />
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={handleAddToWishlist}
                                    className="h-16 w-16 rounded-2xl border-2 border-white/20 bg-background/50 text-foreground transition-all hover:border-destructive hover:bg-destructive hover:text-white"
                                >
                                    <Heart className="h-6 w-6" />
                                </Button>
                            </div>
                        </motion.div>

                        {/* Features - Extravagant Style */}
                        <motion.div 
                            variants={itemVariants}
                            className="grid grid-cols-1 gap-6 sm:grid-cols-3"
                        >
                            {[
                                { icon: ShieldCheck, color: 'text-green-500', bg: 'bg-green-500/10', title: '1 Year Warranty', desc: 'Official brand cover' },
                                { icon: Truck, color: 'text-blue-500', bg: 'bg-blue-500/10', title: 'Free Shipping', desc: 'On all premium orders' },
                                { icon: Package, color: 'text-purple-500', bg: 'bg-purple-500/10', title: 'Easy Returns', desc: '30-day window' },
                            ].map((feature, i) => (
                                <div key={i} className="flex flex-col items-center gap-3 rounded-[2rem] border border-white/10 bg-background/20 p-6 text-center backdrop-blur-md transition-all hover:bg-background/40">
                                    <div className={`rounded-2xl ${feature.bg} p-4`}>
                                        <feature.icon className={`h-6 w-6 ${feature.color}`} />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-black text-foreground uppercase tracking-wider">
                                            {feature.title}
                                        </p>
                                        <p className="text-[10px] font-bold text-muted-foreground/60 uppercase">
                                            {feature.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>

                {/* Reviews Section - Cinematic Style */}
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-32 space-y-16"
                >
                    <div className="flex flex-col items-center justify-between gap-6 border-b border-white/10 pb-10 md:flex-row">
                        <div className="space-y-2">
                            <h2 className="text-4xl font-black tracking-tight text-foreground uppercase sm:text-5xl">
                                Customer Experience
                            </h2>
                            <p className="text-muted-foreground/60 font-bold uppercase tracking-widest">
                                Authenticated reviews from verified owners
                            </p>
                        </div>
                        <div className="flex items-center gap-6 rounded-[2rem] border border-white/20 bg-background/40 p-6 shadow-xl backdrop-blur-3xl">
                            <div className="space-y-1">
                                <div className="flex items-center gap-1 text-orange-400">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="h-6 w-6 fill-current" />
                                    ))}
                                </div>
                                <p className="text-center text-sm font-black text-foreground">
                                    Based on 128 reviews
                                </p>
                            </div>
                            <div className="h-12 w-px bg-white/20" />
                            <div className="text-center">
                                <p className="text-5xl font-black tracking-tighter text-foreground">
                                    4.9
                                </p>
                                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">
                                    Overall Rating
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                        {product.reviews.map((review: any, i: number) => (
                            <motion.div
                                key={review.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="overflow-hidden border border-white/10 bg-background/40 p-8 shadow-2xl backdrop-blur-3xl transition-all hover:border-primary/30">
                                    <CardContent className="p-0 space-y-6">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-primary/20 to-purple-500/20 font-black text-primary shadow-inner border border-primary/20">
                                                    {review.user.name.charAt(0).toUpperCase()}
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-base font-black text-foreground">
                                                        {review.user.name}
                                                    </span>
                                                    <span className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest">
                                                        Verified Purchaser
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex text-orange-400">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        className={`h-4 w-4 ${i < review.rating ? 'fill-current' : 'opacity-20'}`}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                        <p className="text-lg leading-relaxed text-muted-foreground italic">
                                            "{review.comment}"
                                        </p>
                                        <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground/40">
                                            <span>Helpful? Yes (12) / No (2)</span>
                                            <span>{new Date(review.created_at).toLocaleDateString()}</span>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </StoreLayout>
    );
}