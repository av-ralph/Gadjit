import { Link, router, usePage } from '@inertiajs/react';
import {
    Heart,
    Menu,
    Moon,
    Search,
    ShoppingCart,
    Sun,
    User,
    X,
    LogOut,
    Facebook,
    Twitter,
    Instagram,
    Youtube,
    Send,
    ShieldCheck,
    Loader2,
    ArrowRight,
} from 'lucide-react';
import { useEffect, useMemo, useState, useRef } from 'react';
import type { FormEvent } from 'react';
import Toast from '@/components/toast';
import { Button } from '@/components/ui/button';
import { useAppearance } from '@/hooks/use-appearance';
import { home, login } from '@/routes';
import admin from '@/routes/admin';
import * as cart from '@/routes/cart';
import * as wishlist from '@/routes/wishlist';
import { motion, AnimatePresence } from 'framer-motion';

interface ProductSuggestion {
    id: number;
    name: string;
    slug: string;
    price: number;
    image: string;
}

export default function StoreLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const page = usePage();
    const { auth, cartCount } = page.props as any;
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { resolvedAppearance, updateAppearance } = useAppearance();
    const currentSearch = useMemo(() => {
        const [, query = ''] = page.url.split('?');
        const params = new URLSearchParams(query);
        return params.get('search') ?? '';
    }, [page.url]);
    
    const [search, setSearch] = useState(currentSearch);
    const [suggestions, setSuggestions] = useState<ProductSuggestion[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const userMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const searchRef = useRef<HTMLDivElement>(null);

    const handleUserMenuEnter = () => {
        if (userMenuTimeoutRef.current) {
            clearTimeout(userMenuTimeoutRef.current);
            userMenuTimeoutRef.current = null;
        }
        setShowUserMenu(true);
    };

    const handleUserMenuLeave = () => {
        userMenuTimeoutRef.current = setTimeout(() => {
            setShowUserMenu(false);
        }, 150);
    };

    useEffect(() => {
        setSearch(currentSearch);
    }, [currentSearch]);

    // Close dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Fetch suggestions
    useEffect(() => {
        const fetchSuggestions = async () => {
            if (search.trim().length < 2) {
                setSuggestions([]);
                return;
            }

            setIsSearching(true);
            try {
                const response = await fetch(`/api/products/suggestions?search=${encodeURIComponent(search)}`);
                const data = await response.json();
                setSuggestions(data);
            } catch (error) {
                console.error('Search error:', error);
            } finally {
                setIsSearching(false);
            }
        };

        const timeoutId = setTimeout(fetchSuggestions, 300);
        return () => clearTimeout(timeoutId);
    }, [search]);

    const submitSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const trimmed = search.trim();
        router.get('/products', trimmed ? { search: trimmed } : {}, {
            preserveState: true,
            preserveScroll: true,
        });
        setShowDropdown(false);
        setIsMenuOpen(false);
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-PH', {
            style: 'currency',
            currency: 'PHP',
        }).format(price);
    };

    const getImageSrc = (path: string) => {
        if (!path) return '/images/placeholder.png';
        if (path.startsWith('http')) return path;
        return `/storage/${path}`;
    };

    return (
        <div className="flex min-h-screen w-full flex-col bg-background text-foreground overflow-x-hidden">
            <Toast />
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="sticky top-4 z-50 mx-6 sm:mx-10 lg:mx-14"
            >
                <div className="relative rounded-[2rem] border border-white/20 bg-background/40 px-6 py-2 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-3xl transition-all duration-500 hover:bg-background/60 hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] dark:border-white/10">
                    {/* Subtle Shine Effect Container */}
                    <div className="absolute inset-0 z-0 overflow-hidden rounded-[2rem] pointer-events-none">
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
                            animate={{ x: ['-100%', '100%'] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                        />
                    </div>

                    <div className="relative z-10 mx-auto flex h-14 w-full items-center justify-between">
                        {/* Logo & Nav Links */}
                        <div className="flex items-center gap-12">
                            <Link
                                href={home().url}
                                className="group relative flex items-center gap-2.5 transition-transform hover:scale-105"
                            >
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-primary via-pink-500 to-purple-600 shadow-lg shadow-primary/20">
                                    <span className="text-xl font-black text-white">
                                        G
                                    </span>
                                </div>
                                <span className="text-xl font-black tracking-[0.25em] text-foreground">
                                    GADJIT
                                </span>
                            </Link>
                            
                            <div className="hidden items-center gap-2 lg:flex">
                                {['Shop', 'Electronics', 'Fashion'].map((item) => {
                                    const href =
                                        item === 'Shop'
                                            ? '/products'
                                            : `/products?category=${item.toLowerCase()}`;
                                    
                                    const isActive = page.url === href || (item === 'Shop' && page.url.startsWith('/products') && !page.url.includes('category='));
                                    
                                    return (
                                        <Link
                                            key={item}
                                            href={href}
                                            className={`group relative flex h-10 items-center rounded-full px-5 text-sm font-bold tracking-wide transition-all ${
                                                isActive 
                                                    ? 'bg-primary/10 text-primary' 
                                                    : 'text-muted-foreground/80 hover:bg-primary/5 hover:text-primary'
                                            }`}
                                        >
                                            {item}
                                            {isActive && (
                                                <motion.span
                                                    layoutId="activeNav"
                                                    className="absolute bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary"
                                                />
                                            )}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Search Bar - Extravagant Design */}
                        <div
                            ref={searchRef}
                            className="mx-8 hidden max-w-md flex-1 lg:flex"
                        >
                            <div className="group relative w-full">
                                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 via-pink-500/20 to-purple-600/20 opacity-0 blur-md transition-opacity group-focus-within:opacity-100" />
                                <form onSubmit={submitSearch} className="relative flex items-center">
                                    <Search className="absolute left-4 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                                    <input
                                        type="search"
                                        value={search}
                                        onChange={(e) => {
                                            setSearch(e.target.value);
                                            setShowDropdown(true);
                                        }}
                                        onFocus={() => setShowDropdown(true)}
                                        placeholder="Discover innovations..."
                                        className="w-full rounded-full border border-white/20 bg-muted/20 py-2.5 pr-12 pl-12 text-sm font-medium text-foreground outline-none transition-all placeholder:text-muted-foreground/40 focus:border-primary/30 focus:bg-background/80 focus:ring-4 focus:ring-primary/5 dark:bg-white/5"
                                    />
                                    {isSearching && (
                                        <Loader2 className="absolute right-4 h-4 w-4 animate-spin text-primary" />
                                    )}
                                </form>

                                {/* Search Dropdown */}
                                <AnimatePresence>
                                    {showDropdown && (search.trim().length >= 2 || suggestions.length > 0) && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute top-full mt-4 w-full overflow-hidden rounded-[2rem] border border-white/20 bg-background/80 p-4 shadow-2xl backdrop-blur-3xl dark:border-white/10"
                                        >
                                            <div className="space-y-4">
                                                <div className="flex items-center justify-between px-2">
                                                    <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground">
                                                        {suggestions.length > 0 ? 'Top Results' : 'Searching...'}
                                                    </h3>
                                                    {search.trim() && (
                                                        <Link 
                                                            href={`/products?search=${encodeURIComponent(search)}`}
                                                            onClick={() => setShowDropdown(false)}
                                                            className="text-xs font-bold text-primary hover:underline"
                                                        >
                                                            See all
                                                        </Link>
                                                    )}
                                                </div>

                                                <div className="space-y-1">
                                                    {suggestions.map((product) => (
                                                        <Link
                                                            key={product.id}
                                                            href={`/products/${product.slug}`}
                                                            onClick={() => setShowDropdown(false)}
                                                            className="flex items-center gap-4 rounded-2xl p-2 transition-all hover:bg-primary/10"
                                                        >
                                                            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-muted/50">
                                                                <img
                                                                    src={getImageSrc(product.image)}
                                                                    alt={product.name}
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            </div>
                                                            <div className="flex-1 overflow-hidden">
                                                                <h4 className="truncate text-sm font-bold text-foreground">
                                                                    {product.name}
                                                                </h4>
                                                                <p className="text-xs font-bold text-primary">
                                                                    {formatPrice(product.price)}
                                                                </p>
                                                            </div>
                                                            <ArrowRight className="h-4 w-4 text-muted-foreground/30" />
                                                        </Link>
                                                    ))}

                                                    {!isSearching && suggestions.length === 0 && search.trim().length >= 2 && (
                                                        <div className="py-8 text-center">
                                                            <p className="text-sm text-muted-foreground">No products found for "{search}"</p>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Right Side Icons */}
                        <div className="flex items-center gap-2">
                            {/* Actions Group */}
                            <div className="flex items-center gap-1 rounded-full bg-muted/20 p-1 backdrop-blur-md dark:bg-white/5">
                                {/* Theme Toggle */}
                                <motion.button
                                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(var(--primary), 0.1)' }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() =>
                                        updateAppearance(
                                            resolvedAppearance === 'dark'
                                                ? 'light'
                                                : 'dark',
                                        )
                                    }
                                    className="rounded-full p-2 text-muted-foreground transition-all hover:text-primary"
                                >
                                    {resolvedAppearance === 'dark' ? (
                                        <Sun className="h-4.5 w-4.5" />
                                    ) : (
                                        <Moon className="h-4.5 w-4.5" />
                                    )}
                                </motion.button>

                                {/* Wishlist */}
                                <Link
                                    href={wishlist.index().url}
                                    className="group relative rounded-full p-2 text-muted-foreground transition-all hover:text-primary"
                                >
                                    <Heart className="h-4.5 w-4.5 transition-transform group-hover:scale-110" />
                                </Link>

                                {/* Cart */}
                                <Link
                                    href={cart.index().url}
                                    className="group relative rounded-full p-2 text-muted-foreground transition-all hover:text-primary"
                                >
                                    <ShoppingCart className="h-4.5 w-4.5 transition-transform group-hover:scale-110" />
                                    {cartCount > 0 && (
                                        <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary text-[9px] font-black text-primary-foreground shadow-lg shadow-primary/20">
                                            {cartCount}
                                        </span>
                                    )}
                                </Link>
                            </div>

                            {/* User Menu */}
                            {auth.user ? (
                                <div className="flex items-center gap-2 pl-2">
                                    <div className="group relative">
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            onMouseEnter={handleUserMenuEnter}
                                            onMouseLeave={handleUserMenuLeave}
                                            className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-primary/10 to-purple-600/10 border border-primary/20 font-black text-primary transition-all hover:border-primary/40"
                                        >
                                            {auth.user.name.charAt(0).toUpperCase()}
                                        </motion.button>
                                        
                                        {/* User Dropdown Menu */}
                                        <div 
                                            className={`absolute right-0 top-full mt-2 w-48 transition-all ${showUserMenu ? 'scale-100 opacity-100 pointer-events-auto' : 'scale-95 opacity-0 pointer-events-none'}`}
                                            onMouseEnter={handleUserMenuEnter}
                                            onMouseLeave={handleUserMenuLeave}
                                        >
                                            <div className="rounded-2xl border border-white/20 bg-background/80 p-2 shadow-2xl backdrop-blur-2xl">
                                                <Link href="/dashboard" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-muted-foreground hover:bg-primary/10 hover:text-primary">
                                                    <User className="h-4 w-4" /> Dashboard
                                                </Link>
                                                {auth.user.role === 'admin' && (
                                                    <Link href={admin.dashboard().url} className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-muted-foreground hover:bg-primary/10 hover:text-primary">
                                                        <ShieldCheck className="h-4 w-4" /> Admin
                                                    </Link>
                                                )}
                                                <div className="my-1 border-t border-border/50" />
                                                <button onClick={() => router.post('/logout')} className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-destructive hover:bg-destructive/10">
                                                    <LogOut className="h-4 w-4" /> Logout
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <Link
                                    href={login().url}
                                    className="group relative ml-2 overflow-hidden rounded-full bg-primary px-6 py-2 text-sm font-black text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:scale-105 hover:shadow-primary/30 active:scale-95"
                                >
                                    <span className="relative z-10 flex items-center gap-2">
                                        <User className="h-4 w-4" />
                                        Login
                                    </span>
                                    <motion.div
                                        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                        whileHover={{ x: '100%' }}
                                        transition={{ duration: 0.6 }}
                                    />
                                </Link>
                            )}

                            {/* Mobile Menu Toggle */}
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="ml-1 rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted lg:hidden"
                            >
                                {isMenuOpen ? (
                                    <X className="h-5 w-5" />
                                ) : (
                                    <Menu className="h-5 w-5" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Subtle Shine Effect Container */}
                    <div className="absolute inset-0 z-0 overflow-hidden rounded-[2rem] pointer-events-none">
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
                            animate={{ x: ['-100%', '100%'] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                        />
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="border-t border-border bg-background/95 px-4 py-4 lg:hidden"
                        >
                            <form
                                onSubmit={submitSearch}
                                className="relative mb-4"
                            >
                                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <input
                                    type="search"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search..."
                                    className="w-full rounded-full border-0 bg-muted py-2.5 pr-4 pl-10 text-sm outline-none focus:ring-2 focus:ring-primary/20"
                                />
                            </form>
                            <div className="flex flex-col gap-1">
                                {[
                                    'Shop',
                                    'Electronics',
                                    'Fashion',
                                    'Home & Living',
                                    'Beauty',
                                    'Sports',
                                ].map((item) => {
                                    const href =
                                        item === 'Shop'
                                            ? '/products'
                                            : `/products?category=${item.toLowerCase().replace(' & ', '-').replace(' ', '-')}`;
                                    
                                    const isActive = page.url === href || (item === 'Shop' && page.url.startsWith('/products') && !page.url.includes('category='));

                                    return (
                                        <Link
                                            key={item}
                                            href={href}
                                            className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition-all ${
                                                isActive 
                                                    ? 'bg-primary text-primary-foreground' 
                                                    : 'hover:bg-muted text-foreground'
                                            }`}
                                        >
                                            {item}
                                        </Link>
                                    );
                                })}
                                <div className="my-2 border-t border-border"></div>
                                <Link
                                    href={cart.index().url}
                                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-muted"
                                >
                                    <span>Cart</span>
                                    {cartCount > 0 && (
                                        <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                                            {cartCount}
                                        </span>
                                    )}
                                </Link>
                                <Link
                                    href={wishlist.index().url}
                                    className="rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-muted"
                                >
                                    Wishlist
                                </Link>
                                {auth.user ? (
                                    <>
                                        <Link
                                            href="/dashboard"
                                            className="rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-muted"
                                        >
                                            Dashboard
                                        </Link>
                                        {auth.user?.role === 'admin' && (
                                            <Link
                                                href={admin.dashboard().url}
                                                className="rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-muted"
                                            >
                                                Admin
                                            </Link>
                                        )}
                                        <button
                                            onClick={() =>
                                                router.post('/logout')
                                            }
                                            className="rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-destructive hover:bg-muted"
                                        >
                                            Logout
                                        </button>
                                    </>
                                ) : (
                                    <Link
                                        href={login().url}
                                        className="rounded-lg bg-primary px-3 py-2.5 text-center text-sm font-semibold text-primary-foreground"
                                    >
                                        Login
                                    </Link>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>

            <main className="mx-auto w-full flex-1">
                {children}
            </main>

            <footer className="border-t border-border bg-card/50 backdrop-blur-lg">
                <div className="mx-auto w-full px-6 pt-16 pb-8 sm:px-10 lg:px-14">
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
                        {/* Brand Section */}
                        <div className="space-y-6">
                            <Link
                                href={home().url}
                                className="flex items-center gap-2"
                            >
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-primary to-pink-500 shadow-lg shadow-primary/20">
                                    <span className="text-lg font-black text-white">
                                        G
                                    </span>
                                </div>
                                <span className="text-xl font-black tracking-[0.2em] text-foreground">
                                    GADJIT
                                </span>
                            </Link>
                            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                                Experience the future of tech shopping. Premium
                                products, lightning-fast delivery, and
                                world-class support.
                            </p>
                            <div className="flex gap-4">
                                {[
                                    Facebook,
                                    Twitter,
                                    Instagram,
                                    Youtube,
                                ].map((Icon, i) => (
                                    <motion.a
                                        key={i}
                                        href="#"
                                        whileHover={{
                                            y: -3,
                                            scale: 1.1,
                                            color: 'var(--primary)',
                                        }}
                                        className="rounded-full bg-muted p-2 text-muted-foreground transition-all hover:bg-primary/10"
                                    >
                                        <Icon className="h-4 w-4" />
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        {/* Links Sections */}
                        <div>
                            <h4 className="text-sm font-bold tracking-widest text-foreground uppercase">
                                Shop
                            </h4>
                            <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
                                {[
                                    'All Products',
                                    'New Arrivals',
                                    'Best Sellers',
                                    'Flash Sale',
                                ].map((item) => (
                                    <li key={item}>
                                        <Link
                                            href="/products"
                                            className="transition-colors hover:text-primary"
                                        >
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-sm font-bold tracking-widest text-foreground uppercase">
                                Support
                            </h4>
                            <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
                                {[
                                    'Track Order',
                                    'Shipping Info',
                                    'Returns & Refunds',
                                    'FAQ',
                                ].map((item) => (
                                    <li key={item}>
                                        <Link
                                            href="#"
                                            className="transition-colors hover:text-primary"
                                        >
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Newsletter */}
                        <div className="space-y-6">
                            <h4 className="text-sm font-bold tracking-widest text-foreground uppercase">
                                Join the Newsletter
                            </h4>
                            <p className="text-sm text-muted-foreground">
                                Subscribe to get special offers and once-in-a-lifetime deals.
                            </p>
                            <form className="flex gap-2">
                                <div className="relative flex-1">
                                    <input
                                        type="email"
                                        placeholder="Enter email"
                                        className="w-full rounded-full border border-border bg-muted/30 px-4 py-2.5 text-sm focus:border-primary/50 focus:bg-background focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                                    />
                                </div>
                                <Button
                                    type="button"
                                    size="icon"
                                    className="h-10 w-10 shrink-0 rounded-full"
                                >
                                    <Send className="h-4 w-4" />
                                </Button>
                            </form>
                        </div>
                    </div>

                    <div className="mt-16 border-t border-border pt-8 text-center text-xs text-muted-foreground">
                        <p>© 2026 GADJIT. Built for the future of commerce.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
