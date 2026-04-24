import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import {
    motion,
    useScroll,
    useTransform,
    useMotionValue,
    useSpring,
} from 'framer-motion';
import {
    ArrowRight,
    CheckCircle2,
    ChevronRight,
    Clock3,
    Headphones,
    ShieldCheck,
    Sparkles,
    Star,
    Store,
    Zap,
    ShoppingBag,
    Truck,
    RefreshCw,
    Heart,
    TrendingUp,
    Users,
    Package,
    MessageSquare,
    Play,
    ChevronDown,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProductCard } from '@/components/ProductCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import StoreLayout from '@/layouts/store-layout';
import { dashboard } from '@/routes';
import { register } from '@/routes';
import * as cart_routes from '@/routes/cart';
import * as wishlist_routes from '@/routes/wishlist';
import { ThreeDBackground } from '@/components/ThreeDBackground';

interface Category {
    id: number;
    name: string;
    slug: string;
    products_count: number;
}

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
    featuredProducts: Product[];
    categories: Category[];
    stats: {
        activeProducts: number;
        categories: number;
        avgDispatchHours: number;
        satisfactionRate: number;
    };
}

const faqItems = [
    {
        question: 'How quickly do orders ship?',
        answer: 'Most confirmed orders are packed within 24 hours and include real-time tracking updates.',
    },
    {
        question: 'Can teams request bulk pricing?',
        answer: 'Yes. The landing form supports business and event inquiries, and we respond with tailored bundles.',
    },
    {
        question: 'Are products quality checked?',
        answer: 'Every active listing is reviewed for stock status, pricing, and product condition before publishing.',
    },
];

const interestOptions = [
    'Personal shopping',
    'Office setup',
    'Gaming bundle',
    'Content creator gear',
    'Bulk purchase',
];

const budgetOptions = [
    'Under PHP 25k',
    'PHP 25k - 75k',
    'PHP 75k - 150k',
    'PHP 150k+',
];

const brands = [
    'TechCorp',
    'GadgetPro',
    'ElectroMax',
    'SmartTech',
    'DigiWorld',
    'NovaTech',
];

const testimonials = [
    {
        name: 'Sarah Chen',
        role: 'Content Creator',
        text: 'Gadjit transformed how I source my tech gear. Fast shipping, quality products, and an amazing shopping experience.',
        rating: 5,
        avatar: 'SC',
    },
    {
        name: 'Marcus Johnson',
        role: 'IT Manager',
        text: 'We ordered 50+ units for our office. The bulk pricing and dedicated support made it seamless.',
        rating: 5,
        avatar: 'MJ',
    },
    {
        name: 'Elena Rodriguez',
        role: 'Gaming Enthusiast',
        text: 'Best prices I found online. The product recommendations are spot-on and delivery was lightning fast.',
        rating: 5,
        avatar: 'ER',
    },
];

export default function Welcome({
    featuredProducts,
    categories,
    stats,
}: Props) {
    const { auth } = usePage().props as any;
    const { data, setData, post, processing, errors, reset } = useForm({
        name: auth.user?.name ?? '',
        email: auth.user?.email ?? '',
        phone: '',
        company: '',
        interest: interestOptions[0],
        budget: budgetOptions[1],
        message: '',
    });

    const { scrollYProgress } = useScroll();
    const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

    // Mouse Parallax
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 150 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    const rotateX = useTransform(springY, [-0.5, 0.5], [15, -15]);
    const rotateY = useTransform(springX, [-0.5, 0.5], [-15, 15]);

    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        mouseX.set(clientX / innerWidth - 0.5);
        mouseY.set(clientY / innerHeight - 0.5);
    };

    const handleAddToCart = (product: Product) => {
        if (!auth.user) {
            router.visit('/login');
            return;
        }

        setAddingToCartId(product.id);
        router.post(
            cart_routes.store().url,
            { product_id: product.id, quantity: 1 },
            {
                preserveScroll: true,
                onFinish: () => setAddingToCartId(null),
            },
        );
    };

    const [addingToCartId, setAddingToCartId] = useState<number | null>(null);

    const handleAddToWishlist = (product: Product) => {
        if (!auth.user) {
            router.visit('/login');
            return;
        }

        router.post(`/wishlist/${product.id}`, {}, { preserveScroll: true });
    };

    const submitInquiry = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        post('/landing/inquiries', {
            preserveScroll: true,
            onSuccess: () =>
                reset('phone', 'company', 'interest', 'budget', 'message'),
        });
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
        },
    };

    const slideLeftVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const },
        },
    };

    const slideRightVariants = {
        hidden: { opacity: 0, x: 50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const },
        },
    };

    const scaleVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
        },
    };

    return (
        <StoreLayout>
            <ThreeDBackground />
            <Head title="Gadjit" />

            {/* Progress bar */}
            <motion.div
                className="fixed top-0 right-0 left-0 z-50 h-1 origin-left bg-gradient-to-r from-orange-500 via-blue-500 to-purple-500"
                style={{ scaleX: scrollYProgress }}
            />

            {/* Hero Section */}
            <section
                className="relative flex min-h-[calc(100vh-64px)] items-center overflow-hidden px-6 py-12 sm:px-10 lg:px-14 xl:py-0"
                onMouseMove={handleMouseMove}
            >
                {/* Extravagant Background Elements */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                    {/* Animated gradient orbs with mouse parallax */}
                    <motion.div
                        className="absolute top-10 left-10 h-80 w-80 rounded-full bg-orange-500/15 blur-[100px]"
                        style={{
                            x: useTransform(springX, [-0.5, 0.5], [40, -40]),
                            y: useTransform(springY, [-0.5, 0.5], [40, -40]),
                        }}
                        animate={{
                            scale: [1, 1.15, 1],
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    />
                    <motion.div
                        className="absolute right-0 bottom-10 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[120px]"
                        style={{
                            x: useTransform(springX, [-0.5, 0.5], [-60, 60]),
                            y: useTransform(springY, [-0.5, 0.5], [-60, 60]),
                        }}
                        animate={{
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: 12,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    />
                </div>

                <motion.div
                    className="relative z-10 mx-auto grid w-full max-w-[1600px] gap-12 lg:grid-cols-2 lg:items-center"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Left Content */}
                    <div className="flex flex-col justify-center space-y-8 lg:pr-10">
                        <motion.div variants={itemVariants}>
                            <Badge className="group relative inline-flex overflow-hidden rounded-full border-none bg-primary/10 px-5 py-2 text-xs font-black tracking-widest text-primary uppercase backdrop-blur-md dark:bg-primary/20">
                                <span className="relative z-10 flex items-center">
                                    <Sparkles className="mr-2 h-3.5 w-3.5 animate-pulse fill-primary" />
                                    Next-Gen Marketplace
                                </span>
                                <motion.div
                                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                    animate={{ x: ['100%', '-100%'] }}
                                    transition={{
                                        duration: 2.5,
                                        repeat: Infinity,
                                        ease: 'linear',
                                    }}
                                />
                            </Badge>
                        </motion.div>

                        <motion.div
                            variants={itemVariants}
                            className="space-y-6"
                        >
                            <h1 className="relative text-5xl font-black tracking-tighter sm:text-7xl xl:text-8xl">
                                <motion.span
                                    className="block text-foreground leading-[1.05]"
                                    style={{
                                        x: useTransform(springX, [-0.5, 0.5], [-8, 8]),
                                    }}
                                >
                                    Elevate Your
                                </motion.span>
                                <motion.span
                                    className="block leading-[1.05]"
                                    style={{
                                        x: useTransform(springX, [-0.5, 0.5], [8, -8]),
                                    }}
                                >
                                    Digital{' '}
                                    <span className="relative inline-block">
                                        <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                                            Lifestyle
                                        </span>
                                        <motion.div
                                            className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 opacity-20 blur-sm"
                                            animate={{
                                                scaleX: [0.9, 1, 0.9],
                                                opacity: [0.15, 0.25, 0.15],
                                            }}
                                            transition={{
                                                duration: 4,
                                                repeat: Infinity,
                                            }}
                                        />
                                    </span>
                                </motion.span>
                            </h1>
                            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground/90 sm:text-xl">
                                Experience a curated marketplace of premium tech and design, built for the digital native.
                            </p>
                        </motion.div>

                        <motion.div
                            variants={itemVariants}
                            className="flex flex-wrap gap-5"
                        >
                            <Button
                                asChild
                                size="lg"
                                className="group h-14 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 px-8 text-base font-black text-white shadow-xl shadow-orange-500/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/30 active:scale-95"
                            >
                                <Link href="/products">
                                    <ShoppingBag className="mr-2 h-5 w-5" />
                                    Start Exploring
                                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Link>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="h-14 rounded-xl border-2 border-foreground/5 px-8 text-base font-black backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-primary/5"
                            >
                                <a href="#inquiry-form">
                                    <Play className="mr-2 h-4 w-4 fill-primary text-primary" />
                                    Watch Intro
                                </a>
                            </Button>
                        </motion.div>

                        {/* Stats with Minimal Design */}
                        <motion.div
                            variants={itemVariants}
                            className="flex flex-wrap gap-10 pt-6"
                        >
                            {[
                                {
                                    val: stats.activeProducts,
                                    label: 'Products',
                                },
                                {
                                    val: stats.satisfactionRate + '%',
                                    label: 'Happiness',
                                },
                                {
                                    val: stats.avgDispatchHours + 'h',
                                    label: 'Dispatch',
                                },
                            ].map((stat, i) => (
                                <div key={i} className="space-y-1">
                                    <p className="text-4xl font-black tracking-tighter text-foreground">
                                        {stat.val}
                                    </p>
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right - 3D Interactive Showcase (Contained) */}
                    <motion.div
                        variants={slideRightVariants}
                        className="relative hidden lg:block perspective-[1500px]"
                        style={{
                            rotateX,
                            rotateY,
                            transformStyle: 'preserve-3d',
                        }}
                    >
                        <div className="relative mx-auto aspect-square w-full max-w-[550px]">
                            {/* Floating Glassmorphic Cards (Scaled to fit) */}
                            <motion.div
                                className="absolute top-[5%] right-0 h-64 w-52 rounded-[2rem] border border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-5 shadow-xl backdrop-blur-xl"
                                style={{
                                    translateZ: 60,
                                    transformStyle: 'preserve-3d',
                                }}
                                animate={{ y: [0, -15, 0] }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                }}
                            >
                                <div className="h-full space-y-4">
                                    <div className="relative h-36 w-full overflow-hidden rounded-2xl bg-gradient-to-tr from-orange-500/25 to-pink-500/25">
                                        <img
                                            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500&auto=format&fit=crop"
                                            alt="Premium Headphones"
                                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                                    </div>
                                    <div className="space-y-2">
                                        <div className="h-3 w-3/4 rounded-full bg-white/20" />
                                        <div className="h-2 w-1/2 rounded-full bg-white/10" />
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                className="absolute bottom-[5%] left-0 h-60 w-48 rounded-[2rem] border border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-5 shadow-xl backdrop-blur-xl"
                                style={{
                                    translateZ: 30,
                                    transformStyle: 'preserve-3d',
                                }}
                                animate={{ y: [0, 15, 0] }}
                                transition={{
                                    duration: 6,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                    delay: 0.5,
                                }}
                            >
                                <div className="h-full space-y-4">
                                    <div className="relative h-32 w-full overflow-hidden rounded-2xl bg-gradient-to-tr from-blue-500/25 to-cyan-500/25">
                                        <img
                                            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500&auto=format&fit=crop"
                                            alt="Smart Watch"
                                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                                    </div>
                                    <div className="space-y-2">
                                        <div className="h-3 w-4/5 rounded-full bg-white/20" />
                                        <div className="h-2 w-1/3 rounded-full bg-white/10" />
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                className="absolute top-1/2 left-1/2 h-[420px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-[2.5rem] border border-white/25 bg-gradient-to-br from-white/15 to-white/5 p-7 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] backdrop-blur-2xl"
                                style={{
                                    translateZ: 100,
                                    transformStyle: 'preserve-3d',
                                }}
                                animate={{ scale: [1, 1.03, 1] }}
                                transition={{ duration: 8, repeat: Infinity }}
                            >
                                <div className="h-full space-y-6">
                                    <div className="relative h-56 w-full overflow-hidden rounded-[1.8rem] bg-gradient-to-tr from-purple-500/35 to-indigo-600/35">
                                        <img
                                            src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop"
                                            alt="Luxury Laptop"
                                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                                        />
                                        <div className="absolute top-4 right-4 rounded-full bg-white/30 px-5 py-2 text-[10px] font-black text-white uppercase backdrop-blur-md tracking-widest">
                                            Exclusive
                                        </div>
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                    </div>
                                    <div className="space-y-3">
                                        <div className="h-3.5 w-full rounded-full bg-white/30" />
                                        <div className="h-3.5 w-2/3 rounded-full bg-white/10" />
                                    </div>
                                    <div className="flex items-center justify-between pt-2">
                                        <div className="h-8 w-24 rounded-full bg-primary/70 shadow-lg shadow-primary/20" />
                                        <div className="h-10 w-10 rounded-full bg-white/20" />
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Extravagant Scroll Indicator */}
                <motion.div
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2 }}
                >
                    <div className="h-12 w-7 rounded-full border-2 border-foreground/20 p-1 flex justify-center">
                        <motion.div
                            className="h-2 w-1.5 rounded-full bg-primary"
                            animate={{ y: [0, 15, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50">
                        Scroll
                    </span>
                </motion.div>
            </section>

            {/* Marquee Brands */}
            <section className="overflow-hidden border-y border-border bg-muted/30 py-16 dark:bg-muted/10">
                <div className="relative flex">
                    <motion.div
                        className="flex items-center gap-20 whitespace-nowrap px-10"
                        animate={{ x: [0, -1000] }}
                        transition={{
                            duration: 30,
                            repeat: Infinity,
                            ease: 'linear',
                        }}
                    >
                        {[...brands, ...brands, ...brands].map((brand, i) => (
                            <div
                                key={i}
                                className="text-3xl font-black tracking-tighter text-muted-foreground/30 transition-colors hover:text-primary/50 sm:text-4xl"
                            >
                                {brand}
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="px-6 py-24 sm:px-10 lg:px-14">
                <motion.div
                    className="mx-auto w-full"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={containerVariants}
                >
                    <motion.div
                        variants={itemVariants}
                        className="mb-16 text-center"
                    >
                        <Badge className="mb-4 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400">
                            Why Choose Gadjit
                        </Badge>
                        <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                            Built for{' '}
                            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                                Modern Shoppers
                            </span>
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
                            Every feature designed to make your shopping
                            experience seamless, fast, and enjoyable.
                        </p>
                    </motion.div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {[
                            {
                                icon: ShieldCheck,
                                title: 'Quality Guaranteed',
                                desc: 'Every product verified and tested before listing',
                                color: 'from-green-500 to-emerald-500',
                            },
                            {
                                icon: Truck,
                                title: 'Fast Delivery',
                                desc: 'Most orders ship within 24 hours with tracking',
                                color: 'from-blue-500 to-cyan-500',
                            },
                            {
                                icon: RefreshCw,
                                title: 'Easy Returns',
                                desc: '30-day hassle-free return policy on all items',
                                color: 'from-purple-500 to-pink-500',
                            },
                            {
                                icon: Headphones,
                                title: '24/7 Support',
                                desc: 'Round-the-clock customer support team',
                                color: 'from-orange-500 to-red-500',
                            },
                        ].map((feature, i) => (
                            <motion.div
                                key={feature.title}
                                variants={itemVariants}
                                whileHover={{ y: -8, scale: 1.02 }}
                                className="group relative"
                            >
                                <Card className="h-full overflow-hidden border-border bg-background transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5 dark:bg-card">
                                    <CardContent className="space-y-4 p-8">
                                        <div
                                            className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} text-white shadow-lg`}
                                        >
                                            <feature.icon className="h-6 w-6" />
                                        </div>
                                        <h3 className="text-xl font-bold">
                                            {feature.title}
                                        </h3>
                                        <p className="text-sm leading-relaxed text-muted-foreground">
                                            {feature.desc}
                                        </p>
                                        <div className="pt-4">
                                            <Link
                                                href="/shop"
                                                className="group/btn inline-flex items-center gap-2 text-sm font-bold text-primary transition-all hover:gap-3"
                                            >
                                                Learn more
                                                <ChevronRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                                            </Link>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* Categories Section */}
            <section className="bg-slate-50 px-6 py-24 sm:px-10 lg:px-14 dark:bg-slate-900/30">
                <motion.div
                    className="mx-auto w-full"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={containerVariants}
                >
                    <motion.div
                        variants={itemVariants}
                        className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between"
                    >
                        <div>
                            <Badge className="mb-4 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                                Browse Categories
                            </Badge>
                            <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                                Shop by{' '}
                                <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                                    Category
                                </span>
                            </h2>
                        </div>
                        <Button
                            asChild
                            variant="outline"
                            className="mt-4 rounded-full sm:mt-0"
                        >
                            <Link href="/shop">
                                View All
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </motion.div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {categories.map((category, i) => (
                            <motion.div
                                key={category.id}
                                variants={itemVariants}
                                whileHover={{ y: -5 }}
                                className="group"
                            >
                                <Link href={`/shop?category=${category.slug}`}>
                                    <Card className="group relative h-full overflow-hidden border-border bg-background transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5 dark:bg-card">
                                        <CardContent className="p-8">
                                            <div className="mb-6 flex items-start justify-between">
                                                <div
                                                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${
                                                        i % 3 === 0
                                                            ? 'from-orange-500 to-pink-500'
                                                            : i % 3 === 1
                                                              ? 'from-blue-500 to-cyan-500'
                                                              : 'from-purple-500 to-indigo-500'
                                                    } text-white shadow-lg shadow-black/5`}
                                                >
                                                    <Package className="h-6 w-6" />
                                                </div>
                                                <Badge
                                                    variant="secondary"
                                                    className="rounded-full bg-muted/50 px-3 py-1 font-bold"
                                                >
                                                    {category.products_count}
                                                </Badge>
                                            </div>
                                            <h3 className="mb-3 text-2xl font-black transition-colors group-hover:text-primary">
                                                {category.name}
                                            </h3>
                                            <p className="text-sm leading-relaxed text-muted-foreground">
                                                Explore our curated collection
                                                of premium {category.name.toLowerCase()} gear.
                                            </p>
                                            <div className="mt-6 flex items-center gap-2 text-sm font-bold text-primary">
                                                Browse Collection
                                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* Featured Products */}
            <section className="px-6 py-24 sm:px-10 lg:px-14">
                <motion.div
                    className="mx-auto w-full"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={containerVariants}
                >
                    <motion.div
                        variants={itemVariants}
                        className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between"
                    >
                        <div>
                            <Badge className="mb-4 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400">
                                <Star className="mr-1 h-3 w-3" />
                                Best Sellers
                            </Badge>
                            <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                                Trending{' '}
                                <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                                    Products
                                </span>
                            </h2>
                        </div>
                        <Button
                            asChild
                            variant="outline"
                            className="mt-4 rounded-full sm:mt-0"
                        >
                            <Link href="/products">
                                View All Products
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                        variants={containerVariants}
                    >
                        {featuredProducts.map((product) => (
                            <motion.div
                                key={product.id}
                                variants={itemVariants}
                                whileHover={{ y: -8 }}
                            >
                                <ProductCard
                                    product={product}
                                    onAddToCart={handleAddToCart}
                                    onAddToWishlist={handleAddToWishlist}
                                    isAddingToCart={addingToCartId === product.id}
                                    className="border border-slate-200 bg-white transition-all duration-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
                                />
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </section>

            {/* Testimonials */}
            <section className="bg-gradient-to-br from-slate-900 to-slate-800 px-6 py-24 text-white sm:px-10 lg:px-14">
                <motion.div
                    className="mx-auto w-full"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={containerVariants}
                >
                    <motion.div
                        variants={itemVariants}
                        className="mb-16 text-center"
                    >
                        <Badge className="mb-4 rounded-full bg-white/10 text-white">
                            <Users className="mr-1 h-3 w-3" />
                            Testimonials
                        </Badge>
                        <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                            Loved by{' '}
                            <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
                                Thousands
                            </span>
                        </h2>
                    </motion.div>

                    <div className="grid gap-8 md:grid-cols-3">
                        {testimonials.map((testimonial, i) => (
                            <motion.div
                                key={testimonial.name}
                                variants={itemVariants}
                                whileHover={{ y: -5 }}
                            >
                                <Card className="h-full border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:bg-white/10">
                                    <CardContent className="space-y-4 p-6">
                                        <div className="flex gap-1">
                                            {Array(testimonial.rating)
                                                .fill(0)
                                                .map((_, j) => (
                                                    <Star
                                                        key={j}
                                                        className="h-4 w-4 fill-orange-400 text-orange-400"
                                                    />
                                                ))}
                                        </div>
                                        <p className="leading-relaxed text-slate-300">
                                            "{testimonial.text}"
                                        </p>
                                        <div className="flex items-center gap-3 pt-2">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-sm font-bold">
                                                {testimonial.avatar}
                                            </div>
                                            <div>
                                                <p className="font-semibold">
                                                    {testimonial.name}
                                                </p>
                                                <p className="text-sm text-slate-400">
                                                    {testimonial.role}
                                                </p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* Inquiry Form */}
            <section className="px-6 py-24 sm:px-10 lg:px-14" id="inquiry-form">
                <motion.div
                    className="mx-auto grid w-full gap-12 lg:grid-cols-2 lg:items-start"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={containerVariants}
                >
                    <motion.div
                        variants={slideLeftVariants}
                        className="space-y-6"
                    >
                        <Badge className="rounded-full bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400">
                            <MessageSquare className="mr-1 h-3 w-3" />
                            Get in Touch
                        </Badge>
                        <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                            Let's Build Your{' '}
                            <span className="bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
                                Perfect Setup
                            </span>
                        </h2>
                        <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                            Whether you need a single item or a bulk order, our
                            team is here to help you find exactly what you need.
                        </p>
                        <div className="space-y-4">
                            {[
                                'Custom bundles and bulk pricing available',
                                'Dedicated account manager for business orders',
                                'Fast response within 24 hours',
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-start gap-3"
                                >
                                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                                    <p className="text-slate-700 dark:text-slate-300">
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div variants={slideRightVariants}>
                        <Card className="border-slate-200 shadow-xl dark:border-slate-800">
                            <CardContent className="p-6 sm:p-8">
                                <form
                                    onSubmit={submitInquiry}
                                    className="grid gap-5 sm:grid-cols-2"
                                >
                                    <Field
                                        label="Full name"
                                        error={errors.name}
                                    >
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(event) =>
                                                setData(
                                                    'name',
                                                    event.target.value,
                                                )
                                            }
                                            className={inputClass(errors.name)}
                                            placeholder="Your full name"
                                            required
                                        />
                                    </Field>
                                    <Field
                                        label="Email address"
                                        error={errors.email}
                                    >
                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={(event) =>
                                                setData(
                                                    'email',
                                                    event.target.value,
                                                )
                                            }
                                            className={inputClass(errors.email)}
                                            placeholder="you@example.com"
                                            required
                                        />
                                    </Field>
                                    <Field
                                        label="Phone number"
                                        error={errors.phone}
                                    >
                                        <input
                                            type="tel"
                                            value={data.phone}
                                            onChange={(event) =>
                                                setData(
                                                    'phone',
                                                    event.target.value,
                                                )
                                            }
                                            className={inputClass(errors.phone)}
                                            placeholder="Optional"
                                        />
                                    </Field>
                                    <Field
                                        label="Company"
                                        error={errors.company}
                                    >
                                        <input
                                            type="text"
                                            value={data.company}
                                            onChange={(event) =>
                                                setData(
                                                    'company',
                                                    event.target.value,
                                                )
                                            }
                                            className={inputClass(
                                                errors.company,
                                            )}
                                            placeholder="Optional"
                                        />
                                    </Field>
                                    <Field
                                        label="What are you shopping for?"
                                        error={errors.interest}
                                    >
                                        <select
                                            value={data.interest}
                                            onChange={(event) =>
                                                setData(
                                                    'interest',
                                                    event.target.value,
                                                )
                                            }
                                            className={inputClass(
                                                errors.interest,
                                            )}
                                            required
                                        >
                                            {interestOptions.map((option) => (
                                                <option
                                                    key={option}
                                                    value={option}
                                                >
                                                    {option}
                                                </option>
                                            ))}
                                        </select>
                                    </Field>
                                    <Field
                                        label="Budget range"
                                        error={errors.budget}
                                    >
                                        <select
                                            value={data.budget}
                                            onChange={(event) =>
                                                setData(
                                                    'budget',
                                                    event.target.value,
                                                )
                                            }
                                            className={inputClass(
                                                errors.budget,
                                            )}
                                            required
                                        >
                                            {budgetOptions.map((option) => (
                                                <option
                                                    key={option}
                                                    value={option}
                                                >
                                                    {option}
                                                </option>
                                            ))}
                                        </select>
                                    </Field>
                                    <Field
                                        label="Project details"
                                        error={errors.message}
                                        className="sm:col-span-2"
                                    >
                                        <textarea
                                            value={data.message}
                                            onChange={(event) =>
                                                setData(
                                                    'message',
                                                    event.target.value,
                                                )
                                            }
                                            className={`${inputClass(errors.message)} min-h-36 resize-y py-4`}
                                            placeholder="Tell us what you need, timeline, preferred products, or any business requirements."
                                            minLength={20}
                                            required
                                        />
                                    </Field>
                                    <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            We typically respond within 24
                                            hours.
                                        </p>
                                        <Button
                                            type="submit"
                                            disabled={processing}
                                            className="h-12 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-7 font-bold text-white shadow-lg shadow-orange-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/30"
                                        >
                                            {processing
                                                ? 'Sending...'
                                                : 'Submit Inquiry'}
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                </motion.div>
            </section>

            {/* FAQ */}
            <section className="bg-slate-50 px-6 py-24 sm:px-10 lg:px-14 dark:bg-slate-900/30">
                <motion.div
                    className="mx-auto max-w-4xl"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={containerVariants}
                >
                    <motion.div
                        variants={itemVariants}
                        className="mb-12 text-center"
                    >
                        <Badge className="mb-4 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400">
                            FAQ
                        </Badge>
                        <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                            Frequently Asked{' '}
                            <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                                Questions
                            </span>
                        </h2>
                    </motion.div>

                    <div className="space-y-4">
                        {faqItems.map((item, i) => (
                            <motion.div
                                key={item.question}
                                variants={itemVariants}
                            >
                                <Card className="border-slate-200 bg-white transition-all duration-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
                                    <CardContent className="p-6">
                                        <h3 className="flex items-start gap-3 text-lg font-bold text-slate-900 dark:text-white">
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-sm font-bold text-white">
                                                {i + 1}
                                            </span>
                                            {item.question}
                                        </h3>
                                        <p className="mt-3 ml-11 leading-relaxed text-slate-600 dark:text-slate-400">
                                            {item.answer}
                                        </p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* CTA Section */}
            <section className="px-6 py-24 sm:px-10 lg:px-14">
                <motion.div
                    className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 p-12 sm:p-16"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Animated background shapes */}
                    <motion.div
                        className="absolute top-0 right-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 4, repeat: Infinity }}
                    />
                    <motion.div
                        className="absolute bottom-0 left-0 h-48 w-48 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/10"
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                    />

                    <div className="relative z-10 space-y-8 text-center text-white">
                        <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                            Ready to Start Shopping?
                        </h2>
                        <p className="mx-auto max-w-2xl text-lg text-white/80">
                            Join thousands of happy customers who trust Gadjit
                            for their tech needs.
                        </p>
                        <div className="flex flex-col justify-center gap-4 sm:flex-row">
                            <Button
                                asChild
                                size="lg"
                                className="h-14 rounded-full bg-white px-8 font-bold text-slate-900 shadow-lg transition-all duration-300 hover:scale-105 hover:bg-slate-100"
                            >
                                <Link
                                    href={
                                        auth.user
                                            ? dashboard().url
                                            : register().url
                                    }
                                >
                                    {auth.user
                                        ? 'Go to Dashboard'
                                        : 'Create Account'}
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="h-14 rounded-full border-2 border-white/50 px-8 font-bold text-white transition-all duration-300 hover:bg-white/10"
                            >
                                <Link href="/products">Browse Shop</Link>
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </section>
        </StoreLayout>
    );
}

function Field({
    label,
    error,
    className,
    children,
}: {
    label: string;
    error?: string;
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <label className={className}>
            <span className="mb-2 block text-sm font-bold text-foreground">
                {label}
            </span>
            {children}
            {error ? (
                <span className="mt-2 block text-sm font-medium text-red-500">
                    {error}
                </span>
            ) : null}
        </label>
    );
}

function inputClass(error?: string) {
    return `w-full rounded-2xl border bg-background px-4 py-3 text-sm text-foreground outline-none transition ${
        error
            ? 'border-red-400 ring-4 ring-red-100'
            : 'border-input focus:border-primary focus:ring-4 focus:ring-primary/20'
    }`;
}
