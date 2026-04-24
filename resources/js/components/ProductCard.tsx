import { Link } from '@inertiajs/react';
import { Heart, ShoppingCart, Star, Eye, Plus, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    formatPHP,
    getImageSrc,
    getProductElectronicsImage,
} from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Product {
    id: number;
    name: string;
    slug: string;
    description: string;
    price: number;
    stock_quantity: number;
    image: string;
    category: {
        name: string;
        slug: string;
    };
}

interface ProductCardProps {
    product: Product;
    onAddToCart?: (product: Product) => void;
    onAddToWishlist?: (product: Product) => void;
    showWishlistButton?: boolean;
    isWishlisted?: boolean;
    isAddingToCart?: boolean;
    className?: string;
}

export function ProductCard({
    product,
    onAddToCart,
    onAddToWishlist,
    showWishlistButton = true,
    isWishlisted = false,
    isAddingToCart = false,
    className = '',
}: ProductCardProps) {
    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        onAddToCart?.(product);
    };

    const handleAddToWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        onAddToWishlist?.(product);
    };

    return (
        <motion.div
            whileHover={{ y: -8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="group h-full"
        >
            <Card
                className={`relative h-full overflow-hidden border-border bg-background transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 ${className}`}
            >
                {/* Extravagant Hover Background */}
                <div className="absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-primary/5 blur-3xl" />
                    <div className="absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-purple-500/5 blur-3xl" />
                </div>

                <div className="relative z-10 aspect-square overflow-hidden bg-gradient-to-br from-muted/30 to-muted/10">
                    <Link
                        href={`/products/${product.slug}`}
                        className="block h-full w-full"
                        aria-label={`View ${product.name}`}
                    >
                        <motion.div 
                            className="h-full w-full p-4"
                            whileHover={{ scale: 1.08 }}
                            transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                        >
                            {product.image ? (
                                <img
                                    src={getImageSrc(product.image)}
                                    alt={product.name}
                                    className="h-full w-full object-contain"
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
                                    className="h-full w-full object-contain"
                                    loading="lazy"
                                />
                            )}
                        </motion.div>
                    </Link>

                    {/* Badges - Floating Style */}
                    <div className="pointer-events-none absolute top-4 left-4 flex flex-col gap-2">
                        <Badge className="rounded-full bg-background/80 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-foreground shadow-xl backdrop-blur-md border border-white/20">
                            {product.category.name}
                        </Badge>
                        {product.stock_quantity < 10 && product.stock_quantity > 0 && (
                            <Badge className="rounded-full bg-destructive/90 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white shadow-xl backdrop-blur-md border-none">
                                Only {product.stock_quantity} left
                            </Badge>
                        )}
                        {product.stock_quantity === 0 && (
                            <Badge className="rounded-full bg-muted/90 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-muted-foreground shadow-xl backdrop-blur-md border-none">
                                Sold Out
                            </Badge>
                        )}
                    </div>

                    {/* Quick Actions - Cinematic Overlay */}
                    <div className="absolute top-4 right-4 z-10 flex translate-x-8 flex-col gap-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
                        {showWishlistButton && (
                            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                                <Button
                                    size="icon"
                                    variant="secondary"
                                    className={`h-10 w-10 rounded-xl shadow-2xl backdrop-blur-xl border border-white/10 ${
                                        isWishlisted 
                                            ? 'bg-destructive text-white hover:bg-destructive/80' 
                                            : 'bg-background/90 hover:bg-destructive hover:text-white'
                                    }`}
                                    onClick={handleAddToWishlist}
                                >
                                    <Heart className={`h-4.5 w-4.5 ${isWishlisted ? 'fill-current' : ''}`} />
                                </Button>
                            </motion.div>
                        )}
                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                            <Button
                                size="icon"
                                variant="secondary"
                                className="h-10 w-10 rounded-xl bg-background/90 shadow-2xl backdrop-blur-xl border border-white/10"
                                asChild
                            >
                                <Link href={`/products/${product.slug}`}>
                                    <Eye className="h-4.5 w-4.5" />
                                </Link>
                            </Button>
                        </motion.div>
                    </div>

                    {/* Bottom Action Bar - Appears on Hover */}
                    <div className="absolute inset-x-0 bottom-0 z-20 translate-y-full px-4 pb-4 transition-transform duration-500 group-hover:translate-y-0">
                        <Button
                            onClick={handleAddToCart}
                            disabled={product.stock_quantity === 0 || isAddingToCart}
                            className="w-full rounded-xl bg-primary px-6 py-6 font-black uppercase tracking-[0.2em] text-primary-foreground shadow-2xl shadow-primary/30 transition-all hover:bg-primary/90 active:scale-95 disabled:opacity-50"
                        >
                            {isAddingToCart ? (
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                    className="h-4 w-4"
                                >
                                    <Zap className="h-4 w-4 fill-current" />
                                </motion.div>
                            ) : (
                                <Zap className="mr-2 h-4 w-4 fill-current" />
                            )}
                            Quick Add
                        </Button>
                    </div>
                </div>

                <CardContent className="space-y-4 p-6 relative z-10">
                    <div className="space-y-1">
                        <Link href={`/products/${product.slug}`} className="block">
                            <h4 className="line-clamp-1 text-lg font-black tracking-tight text-foreground transition-colors group-hover:text-primary">
                                {product.name}
                            </h4>
                        </Link>
                        <p className="line-clamp-2 h-9 text-xs leading-relaxed text-muted-foreground/80">
                            {product.description}
                        </p>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                            <div className="flex text-orange-400">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`h-3 w-3 ${i < 4 ? 'fill-current' : 'opacity-30'}`}
                                    />
                                ))}
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">
                                4.9
                            </span>
                        </div>
                        <Badge variant="outline" className="rounded-full border-border/50 text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
                            Gadjit Certified
                        </Badge>
                    </div>

                    <div className="flex items-center justify-between border-t border-border/50 pt-4">
                        <div className="flex flex-col">
                            <span className="text-2xl font-black tracking-tighter text-foreground">
                                {formatPHP(product.price)}
                            </span>
                        </div>
                        <motion.div
                            initial={false}
                            animate={{ opacity: product.stock_quantity > 0 ? 1 : 0.5 }}
                        >
                            <Button
                                size="sm"
                                variant="ghost"
                                className="rounded-full px-0 font-black text-primary hover:bg-transparent hover:text-primary/80"
                                asChild
                            >
                                <Link href={`/products/${product.slug}`} className="flex items-center gap-1">
                                    View Details
                                    <Plus className="h-4 w-4" />
                                </Link>
                            </Button>
                        </motion.div>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}
