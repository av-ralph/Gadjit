import { Head, Link, router } from '@inertiajs/react';
import {
    motion,
    useScroll,
    useTransform,
    useMotionValue,
    useSpring,
    AnimatePresence,
} from 'framer-motion';
import {
    ShoppingCart,
    Filter,
    Grid3X3,
    List,
    Search,
    ArrowUpDown,
    Star,
    Heart,
    Eye,
    X,
    Menu,
    Sparkles,
    ChevronDown,
    ChevronRight,
    Zap,
    TrendingUp,
    Layers,
} from 'lucide-react';
import { useState, useMemo } from 'react';
import { EmptyState } from '@/components/EmptyState';
import { Pagination } from '@/components/Pagination';
import { ProductCard } from '@/components/ProductCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import StoreLayout from '@/layouts/store-layout';
import { ThreeDBackground } from '@/components/ThreeDBackground';
import * as wishlist_routes from '@/routes/wishlist';
import * as cart_routes from '@/routes/cart';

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

interface Props {
    products: {
        data: Product[];
        links: any[];
        current_page: number;
        last_page: number;
    };
    categories: Array<{
        id: number;
        name: string;
        slug: string;
    }>;
    filters: {
        search?: string;
        category?: string;
        sort?: string;
    };
    wishlistProductIds: number[];
}

export default function ShopIndex({ products, categories, filters, wishlistProductIds = [] }: Props) {
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
    const [isSortOpen, setIsSortOpen] = useState(false);
    
    const activeCategory = filters.category ?? '';
    const activeSort = filters.sort ?? 'latest';
    const [addingToCartId, setAddingToCartId] = useState<number | null>(null);

    const { scrollYProgress } = useScroll();
    const heroY = useTransform(scrollYProgress, [0, 1], [0, -100]);

    // Mouse Parallax
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 150 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        mouseX.set(clientX / innerWidth - 0.5);
        mouseY.set(clientY / innerHeight - 0.5);
    };

    const handleAddToCart = (product: Product) => {
        setAddingToCartId(product.id);
        router.post(cart_routes.store().url, {
            product_id: product.id,
            quantity: 1,
            preserveScroll: true,
            onFinish: () => setAddingToCartId(null),
        });
    };

    const handleAddToWishlist = (product: Product) => {
        router.post(wishlist_routes.store(product.id).url, {}, {
            preserveScroll: true,
            onError: () => router.visit('/login'),
        });
    };

    const sortOptions = [
        { value: 'latest', label: 'Newest Arrivals' },
        { value: 'price_asc', label: 'Price: Low to High' },
        { value: 'price_desc', label: 'Price: High to Low' },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.05 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    };

    return (
        <StoreLayout>
            <Head title="Shop - Gadjit" />
            <ThreeDBackground />

            {/* Cinematic Hero Section */}
            <motion.section
                className="relative mx-6 mt-6 min-h-[500px] flex items-center overflow-hidden rounded-[3rem] border border-white/20 bg-background/40 backdrop-blur-xl"
                onMouseMove={handleMouseMove}
                style={{ y: heroY }}
            >
                {/* Extravagant Background */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                    <motion.div
                        className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-primary/10 blur-[150px]"
                        style={{
                            x: useTransform(springX, [-0.5, 0.5], [150, -150]),
                            y: useTransform(springY, [-0.5, 0.5], [150, -150]),
                        }}
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 10, repeat: Infinity }}
                    />
                    <motion.div
                        className="absolute -bottom-20 -left-20 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[120px]"
                        style={{
                            x: useTransform(springX, [-0.5, 0.5], [-80, 80]),
                            y: useTransform(springY, [-0.5, 0.5], [-80, 80]),
                        }}
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ duration: 12, repeat: Infinity }}
                    />
                    <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:50px_50px]" />
                </div>

                <div className="relative z-10 grid w-full gap-12 px-10 py-24 lg:grid-cols-2 lg:items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-10"
                    >
                        <Badge className="group relative overflow-hidden rounded-full border-none bg-primary/10 px-6 py-2 text-xs font-black uppercase tracking-[0.3em] text-primary backdrop-blur-md">
                            <span className="relative z-10 flex items-center">
                                <Sparkles className="mr-2 h-4 w-4 fill-primary animate-pulse" />
                                Future Collections
                            </span>
                            <motion.div 
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                                animate={{ x: ['-100%', '100%'] }}
                                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                            />
                        </Badge>
                        
                        <div className="space-y-4">
                            <h1 className="text-6xl font-black leading-[1.05] tracking-tight text-foreground sm:text-8xl">
                                Discover<br />
                                <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                                    Innovations
                                </span>
                            </h1>
                            <p className="max-w-xl text-xl font-medium leading-relaxed text-muted-foreground/80 sm:text-2xl">
                                Curated next-generation essentials designed for the digital avant-garde.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-12 pt-4">
                            {[
                                { label: 'Active Listings', value: '250+', icon: Layers },
                                { label: 'Verified Tech', value: '100%', icon: Zap },
                                { label: 'Global Reach', value: '24/7', icon: TrendingUp },
                            ].map((stat, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 border border-white/10 shadow-inner">
                                        <stat.icon className="h-6 w-6 text-primary" />
                                    </div>
                                    <div className="space-y-0.5">
                                        <p className="text-3xl font-black tracking-tighter text-foreground">
                                            {stat.value}
                                        </p>
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
                                            {stat.label}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative aspect-square w-full max-w-[500px] ml-auto overflow-hidden rounded-[4rem] border border-white/20 bg-background/40 p-8 shadow-2xl backdrop-blur-2xl">
                            <motion.div 
                                className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-purple-500/10"
                                animate={{ opacity: [0.3, 0.6, 0.3] }}
                                transition={{ duration: 5, repeat: Infinity }}
                            />
                            <img
                                src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?q=80&w=1000&auto=format&fit=crop"
                                alt="Modern Smartphone"
                                className="relative z-10 h-full w-full object-contain transition-transform duration-700 hover:scale-110"
                            />
                            {/* Floating UI Elements */}
                            <motion.div 
                                className="absolute top-10 right-10 z-20 rounded-2xl border border-white/20 bg-background/80 p-4 shadow-xl backdrop-blur-md"
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-foreground">In Stock</span>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* Main Content Grid */}
            <div className="relative z-10 mt-20 flex flex-col gap-12 px-6 pb-32 sm:px-10 lg:px-14 lg:flex-row">
                {/* Sidebar - Extravagant Glassmorphism */}
                <motion.aside
                    className={`w-full shrink-0 space-y-10 lg:w-80 ${mobileFiltersOpen ? 'block' : 'hidden lg:block'}`}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    <div className="sticky top-28 space-y-10">
                        <Card className="overflow-hidden border border-white/20 bg-background/40 shadow-2xl backdrop-blur-3xl">
                            <CardContent className="p-8 space-y-10">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-inner border border-primary/20">
                                            <Filter className="h-6 w-6" />
                                        </div>
                                        <h2 className="text-2xl font-black tracking-tight text-foreground">
                                            Filters
                                        </h2>
                                    </div>
                                    <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileFiltersOpen(false)}>
                                        <X className="h-5 w-5" />
                                    </Button>
                                </div>

                                {/* Search Inside Filter */}
                                <div className="space-y-4">
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">
                                        Quick Find
                                    </h3>
                                    <div className="relative group">
                                        <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        <input
                                            type="text"
                                            defaultValue={filters.search}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    router.visit(buildShopUrl(e.currentTarget.value, activeCategory, activeSort));
                                                }
                                            }}
                                            placeholder="Search items..."
                                            className="w-full rounded-2xl border border-white/10 bg-white/5 py-4 pl-12 pr-4 text-sm font-bold outline-none ring-primary/20 transition-all focus:ring-4 focus:bg-white/10"
                                        />
                                    </div>
                                </div>

                                {/* Categories */}
                                <div className="space-y-4">
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">
                                        Collections
                                    </h3>
                                    <div className="grid grid-cols-1 gap-2">
                                        <FilterLink
                                            active={!activeCategory}
                                            href="/products"
                                            label="All Innovations"
                                        />
                                        {categories.map((category) => (
                                            <FilterLink
                                                key={category.id}
                                                active={activeCategory === category.slug}
                                                href={buildShopUrl(filters.search, category.slug, activeSort)}
                                                label={category.name}
                                            />
                                        ))}
                                    </div>
                                </div>

                                {/* Sort Options (Sidebar version) */}
                                <div className="space-y-4">
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">
                                        Sequence
                                    </h3>
                                    <div className="grid grid-cols-1 gap-2">
                                        {sortOptions.map((option) => (
                                            <Link
                                                key={option.value}
                                                href={buildShopUrl(filters.search, activeCategory, option.value)}
                                                className={`group relative flex items-center justify-between overflow-hidden rounded-2xl px-5 py-4 text-sm font-black transition-all ${
                                                    activeSort === option.value
                                                        ? 'bg-primary text-primary-foreground shadow-xl shadow-primary/20'
                                                        : 'bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground'
                                                }`}
                                            >
                                                <span className="relative z-10">{option.label}</span>
                                                <ArrowUpDown className={`relative z-10 h-4 w-4 opacity-40 group-hover:opacity-100 transition-opacity ${activeSort === option.value ? 'opacity-100' : ''}`} />
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Promo Spotlight */}
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="group relative overflow-hidden rounded-[3rem] border border-white/20 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-10 text-white shadow-2xl"
                        >
                            <div className="relative z-10 space-y-6">
                                <Badge className="bg-white/20 font-black text-white backdrop-blur-md border-none px-4 py-1.5 uppercase tracking-widest text-[10px]">
                                    Spotlight
                                </Badge>
                                <div className="space-y-2">
                                    <h3 className="text-4xl font-black leading-none tracking-tighter">
                                        Flash<br />Sale
                                    </h3>
                                    <p className="text-sm font-bold text-white/80 uppercase tracking-widest">
                                        Limited Time
                                    </p>
                                </div>
                                <p className="text-sm font-medium text-white/70">
                                    Get up to 30% off on all next-gen wearables.
                                </p>
                                <Button
                                    asChild
                                    variant="secondary"
                                    className="h-14 w-full rounded-2xl font-black uppercase tracking-widest shadow-xl transition-all group-hover:scale-105"
                                >
                                    <Link href="/products">Explore Now</Link>
                                </Button>
                            </div>
                            <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-white/10 blur-[100px] transition-transform group-hover:scale-150" />
                        </motion.div>
                    </div>
                </motion.aside>

                {/* Products Section */}
                <div className="flex-1 space-y-10">
                    {/* Header Controls */}
                    <motion.div
                        className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="space-y-3">
                            <h2 className="text-5xl font-black tracking-tight text-foreground uppercase sm:text-6xl">
                                {activeCategory 
                                    ? categories.find(c => c.slug === activeCategory)?.name 
                                    : 'Innovations'}
                            </h2>
                            <div className="flex items-center gap-3">
                                <div className="h-2 w-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
                                <p className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground/40">
                                    {filters.search
                                        ? `Search: "${filters.search}"`
                                        : `${products.data.length} Units Available`}
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                            {/* View Toggle */}
                            <div className="flex items-center gap-1 rounded-2xl border border-white/20 bg-background/40 p-1.5 backdrop-blur-xl shadow-xl">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`relative flex h-12 w-12 items-center justify-center rounded-xl transition-all ${
                                        viewMode === 'grid' 
                                            ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' 
                                            : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
                                    }`}
                                >
                                    <Grid3X3 className="h-5 w-5" />
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`relative flex h-12 w-12 items-center justify-center rounded-xl transition-all ${
                                        viewMode === 'list' 
                                            ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' 
                                            : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
                                    }`}
                                >
                                    <List className="h-5 w-5" />
                                </button>
                            </div>
                            
                            {/* Mobile Filter Trigger */}
                            <Button
                                variant="outline"
                                className="h-14 rounded-2xl border-white/20 bg-background/40 px-8 font-black uppercase tracking-widest backdrop-blur-xl shadow-xl lg:hidden"
                                onClick={() => setMobileFiltersOpen(true)}
                            >
                                <Filter className="mr-3 h-4 w-4" />
                                Filter
                            </Button>
                        </div>
                    </motion.div>

                    {/* Grid */}
                    {products.data.length ? (
                        <motion.div
                            className={`grid gap-10 ${
                                viewMode === 'grid'
                                    ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
                                    : 'grid-cols-1'
                            }`}
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {products.data.map((product) => (
                                <motion.div
                                    key={product.id}
                                    variants={itemVariants}
                                >
                                    <ProductCard
                                        product={product}
                                        onAddToCart={handleAddToCart}
                                        onAddToWishlist={handleAddToWishlist}
                                        isWishlisted={wishlistProductIds.includes(product.id)}
                                        isAddingToCart={addingToCartId === product.id}
                                        className="border border-white/20 bg-background/40 shadow-2xl backdrop-blur-3xl"
                                    />
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex flex-col items-center justify-center py-32 rounded-[3rem] border-2 border-dashed border-white/10 bg-white/5"
                        >
                            <div className="h-24 w-24 rounded-[2rem] bg-primary/10 flex items-center justify-center mb-8">
                                <Search className="h-10 w-10 text-primary" />
                            </div>
                            <h3 className="text-3xl font-black text-foreground mb-4 uppercase tracking-tight">No Results Found</h3>
                            <p className="text-muted-foreground font-medium mb-10 text-center max-w-sm">
                                We couldn't find any products matching your current criteria. Try adjusting your filters.
                            </p>
                            <Button asChild className="h-14 rounded-2xl px-10 font-black uppercase tracking-widest shadow-xl">
                                <Link href="/products">Clear All Filters</Link>
                            </Button>
                        </motion.div>
                    )}

                    {/* Pagination */}
                    {products.last_page > 1 && (
                        <motion.div
                            className="mt-24 flex justify-center"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                        >
                            <div className="rounded-[2.5rem] border border-white/20 bg-background/40 p-3 shadow-2xl backdrop-blur-3xl">
                                <Pagination
                                    links={products.links}
                                    currentPage={products.current_page}
                                    lastPage={products.last_page}
                                />
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </StoreLayout>
    );
}

function buildShopUrl(search?: string, category?: string, sort?: string) {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (category) params.set('category', category);
    if (sort) params.set('sort', sort);
    const query = params.toString();
    return query ? `/products?${query}` : '/products';
}

function FilterLink({
    active,
    href,
    label,
}: {
    active: boolean;
    href: string;
    label: string;
}) {
    return (
        <Link
            href={href}
            className={`group relative flex items-center justify-between overflow-hidden rounded-2xl px-5 py-4 text-sm font-black transition-all ${
                active
                    ? 'bg-primary text-primary-foreground shadow-xl shadow-primary/20'
                    : 'bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground'
            }`}
        >
            <span className="relative z-10">{label}</span>
            {active ? (
                <motion.div layoutId="activeFilter" className="absolute inset-0 bg-primary" />
            ) : (
                <ChevronRight className="relative z-10 h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-40 group-hover:translate-x-0 transition-all" />
            )}
        </Link>
    );
}
