import { Head, useForm } from '@inertiajs/react';
import {
    CreditCard,
    Truck,
    ShieldCheck,
    ArrowRight,
    Lock,
    MapPin,
    CheckCircle2,
    ShoppingBag,
} from 'lucide-react';
import { useState } from 'react';
import StoreLayout from '@/layouts/store-layout';
import { formatPHP, getProductElectronicsImage } from '@/lib/utils';
import * as checkout_routes from '@/routes/checkout';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
    cart: any;
    user: any;
}

export default function Index({ cart, user }: Props) {
    const [step, setStep] = useState(1);
    const { data, setData, post, processing, errors } = useForm({
        shipping_address: user.address || '',
        payment_method: 'cod',
    });

    const [validationErrors, setValidationErrors] = useState<{ shipping_address?: string; payment_method?: string }>({});

    const validateStep1 = () => {
        const newErrors: { shipping_address?: string } = {};
        if (!data.shipping_address?.trim()) {
            newErrors.shipping_address = 'Shipping address is required';
        }
        setValidationErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateStep2 = () => {
        const newErrors: { payment_method?: string } = {};
        if (!data.payment_method) {
            newErrors.payment_method = 'Please select a payment method';
        }
        setValidationErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleContinue = () => {
        if (validateStep1()) {
            setStep(2);
        }
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateStep2()) {
            post(checkout_routes.store().url);
        }
    };

    const subtotal = cart.items.reduce(
        (acc: number, item: any) => acc + item.price * item.quantity,
        0,
    );
    const shipping = subtotal > 100 ? 0 : 15;
    const total = subtotal + shipping;

    return (
        <StoreLayout>
            <Head title="Checkout" />

            <div className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-10 lg:px-14">
                <div className="mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row">
                <div className="flex-1 space-y-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-between border-b border-border pb-8"
                    >
                        <h1 className="flex items-center gap-4 text-4xl font-black tracking-widest text-foreground uppercase">
                            <Lock className="h-8 w-8 text-primary" />
                            Checkout
                        </h1>
                        <div className="flex items-center gap-4">
                            <div
                                className={`flex h-10 w-10 items-center justify-center rounded-full font-black ${step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
                            >
                                1
                            </div>
                            <div className="h-0.5 w-12 bg-muted"></div>
                            <div
                                className={`flex h-10 w-10 items-center justify-center rounded-full font-black ${step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
                            >
                                2
                            </div>
                        </div>
                    </motion.div>

                    <form onSubmit={submit} className="space-y-12">
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div
                                    key="step1"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-8"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-xl bg-primary/10 p-3">
                                            <MapPin className="h-6 w-6 text-primary" />
                                        </div>
                                        <h2 className="text-2xl font-black tracking-widest text-foreground uppercase">
                                            Shipping Address
                                        </h2>
                                    </div>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="mb-2 block text-sm font-black tracking-widest text-muted-foreground uppercase">
                                                Detailed Address
                                            </label>
                                            <textarea
                                                value={data.shipping_address}
                                                onChange={(e) => {
                                                    setData('shipping_address', e.target.value);
                                                    setValidationErrors((prev) => ({ ...prev, shipping_address: undefined }));
                                                }}
                                                className={`min-h-[150px] w-full rounded-2xl border bg-background p-4 font-bold text-foreground focus:border-transparent focus:ring-2 focus:ring-primary ${validationErrors.shipping_address ? 'border-destructive' : 'border-border'}`}
                                                placeholder="House No, Street, Barangay, City, Province, Postal Code"
                                            />
                                            {validationErrors.shipping_address && (
                                                <p className="mt-2 text-xs font-bold text-destructive">
                                                    {validationErrors.shipping_address}
                                                </p>
                                            )}
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleContinue}
                                            className="flex w-full items-center justify-center gap-3 rounded-2xl bg-foreground px-8 py-5 font-black tracking-widest text-background uppercase shadow-xl shadow-foreground/10 transition-all hover:opacity-90"
                                        >
                                            Continue to Payment
                                            <ArrowRight className="h-6 w-6" />
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div
                                    key="step2"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-8"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-xl bg-primary/10 p-3">
                                            <CreditCard className="h-6 w-6 text-primary" />
                                        </div>
                                        <h2 className="text-2xl font-black tracking-widest text-foreground uppercase">
                                            Payment Method
                                        </h2>
                                    </div>
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <PaymentOption
                                            id="cod"
                                            title="Cash on Delivery"
                                            description="Pay when your package arrives"
                                            selected={
                                                data.payment_method === 'cod'
                                            }
                                            onClick={() => {
                                                setData('payment_method', 'cod');
                                                setValidationErrors((prev) => ({ ...prev, payment_method: undefined }));
                                            }}
                                        />
                                        <PaymentOption
                                            id="gcash"
                                            title="GCash / Maya"
                                            description="Digital wallet payment"
                                            selected={
                                                data.payment_method === 'gcash'
                                            }
                                            onClick={() => {
                                                setData('payment_method', 'gcash');
                                                setValidationErrors((prev) => ({ ...prev, payment_method: undefined }));
                                            }}
                                        />
                                        <PaymentOption
                                            id="card"
                                            title="Credit / Debit Card"
                                            description="Visa, Mastercard, etc."
                                            selected={
                                                data.payment_method === 'card'
                                            }
                                            onClick={() => {
                                                setData('payment_method', 'card');
                                                setValidationErrors((prev) => ({ ...prev, payment_method: undefined }));
                                            }}
                                        />
                                    </div>
                                    {validationErrors.payment_method && (
                                        <p className="text-xs font-bold text-destructive">
                                            {validationErrors.payment_method}
                                        </p>
                                    )}

                                    <div className="flex flex-col gap-4 border-t border-border pt-8 sm:flex-row">
                                        <button
                                            type="button"
                                            onClick={() => setStep(1)}
                                            className="rounded-2xl px-8 py-5 font-black tracking-widest text-muted-foreground uppercase transition-all hover:bg-accent"
                                        >
                                            Back
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="flex flex-1 items-center justify-center gap-3 rounded-2xl bg-primary px-8 py-5 font-black tracking-widest text-primary-foreground uppercase shadow-xl shadow-primary/20 transition-all hover:bg-primary/90 disabled:opacity-50"
                                        >
                                            Place Order ({formatPHP(total)})
                                            <ShieldCheck className="h-6 w-6" />
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </form>
                </div>

                <motion.aside
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="w-full space-y-8 lg:w-96"
                >
                    <div className="sticky top-24 overflow-hidden rounded-2xl border border-border bg-card">
                        <div className="flex items-center gap-3 border-b border-border p-8">
                            <ShoppingBag className="h-6 w-6 text-primary" />
                            <h3 className="text-xl font-black tracking-widest text-foreground uppercase">
                                Order Summary
                            </h3>
                        </div>
                        <div className="space-y-6 p-8">
                            <div className="custom-scrollbar max-h-[300px] space-y-4 overflow-y-auto pr-2">
                                {cart.items.map((item: any) => (
                                    <motion.div
                                        key={item.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex items-center gap-4"
                                    >
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-border bg-accent">
                                            <img
                                                src={getProductElectronicsImage(
                                                    item.product,
                                                )}
                                                alt={item.product.name}
                                                className="h-full w-full rounded-lg object-contain"
                                                loading="lazy"
                                            />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-bold text-foreground">
                                                {item.product.name}
                                            </p>
                                            <p className="text-xs font-bold text-muted-foreground">
                                                Qty: {item.quantity}
                                            </p>
                                        </div>
                                        <div className="text-sm font-black text-foreground">
                                            {formatPHP(
                                                item.price * item.quantity,
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="space-y-4 border-t border-border pt-6">
                                <div className="flex justify-between text-xs font-bold tracking-widest text-muted-foreground uppercase">
                                    <span>Subtotal</span>
                                    <span>{formatPHP(subtotal)}</span>
                                </div>
                                <div className="flex justify-between text-xs font-bold tracking-widest text-muted-foreground uppercase">
                                    <span>Shipping</span>
                                    <span>
                                        {shipping === 0
                                            ? 'FREE'
                                            : formatPHP(shipping)}
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between border-t border-border pt-6">
                                <span className="text-lg font-black tracking-widest text-foreground uppercase">
                                    Total
                                </span>
                                <span className="text-2xl font-black text-primary">
                                    {formatPHP(total)}
                                </span>
                            </div>

                            <div className="flex items-center gap-2 pt-8 text-xs font-bold tracking-widest text-muted-foreground uppercase">
                                <ShieldCheck className="h-4 w-4 text-green-500" />
                                Secure Checkout Guaranteed
                            </div>
                        </div>
                    </div>
                </motion.aside>
                </div>
            </div>
        </StoreLayout>
    );
}

function PaymentOption({ id, title, description, selected, onClick }: any) {
    return (
        <motion.div
            onClick={onClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`cursor-pointer rounded-2xl border-2 p-6 transition-all ${selected ? 'border-primary bg-primary/10 ring-4 ring-primary/20' : 'border-border hover:border-muted-foreground/30'}`}
        >
            <div className="mb-2 flex items-start justify-between">
                <h4
                    className={`font-black tracking-widest uppercase ${selected ? 'text-primary' : 'text-foreground'}`}
                >
                    {title}
                </h4>
                {selected && <CheckCircle2 className="h-6 w-6 text-primary" />}
            </div>
            <p className="text-sm leading-relaxed font-medium text-muted-foreground">
                {description}
            </p>
        </motion.div>
    );
}
