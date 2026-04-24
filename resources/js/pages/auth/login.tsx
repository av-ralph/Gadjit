import { Form, Head } from '@inertiajs/react';
import { Eye, EyeOff, Lock, Mail, ArrowRight, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import AuthLayout from '@/layouts/auth-layout';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
    canRegister: boolean;
};

export default function Login({
    status,
    canResetPassword,
    canRegister,
}: Props) {
    const [showPassword, setShowPassword] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    return (
        <AuthLayout
            title="Welcome Back"
            description="Enter your credentials to access your account"
        >
            <Head title="Log in" />

            <div className={`transition-all duration-700 transform ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                <Form
                    {...store.form()}
                    resetOnSuccess={['password']}
                    className="flex flex-col gap-6"
                >
                    {({ processing, errors, data, setData }) => (
                        <>
                            <div className="grid gap-5">
                                <div className="grid gap-2 relative group">
                                    <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground ml-1">Email address</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            autoFocus
                                            tabIndex={1}
                                            autoComplete="email"
                                            placeholder="name@company.com"
                                            className="pl-11 py-6 bg-background/50 border border-border rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-foreground placeholder:text-muted-foreground"
                                        />
                                    </div>
                                    <InputError message={errors.email} className="mt-1 ml-1" />
                                </div>

                                <div className="grid gap-2 relative group">
                                    <div className="flex items-center justify-between ml-1">
                                        <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Password</Label>
                                        {canResetPassword && (
                                            <TextLink
                                                href={request()}
                                                className="text-[10px] font-semibold uppercase tracking-widest text-primary hover:text-primary/80 transition-colors"
                                                tabIndex={5}
                                            >
                                                Forgot?
                                            </TextLink>
                                        )}
                                    </div>
                                    <div className="relative">
                                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        <Input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            required
                                            tabIndex={2}
                                            autoComplete="current-password"
                                            placeholder="••••••••"
                                            className="pl-11 pr-11 py-6 bg-background/50 border border-border rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-foreground placeholder:text-muted-foreground"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1"
                                        >
                                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </button>
                                    </div>
                                    <InputError message={errors.password} className="mt-1 ml-1" />
                                </div>

                                <div className="flex items-center justify-between px-1">
                                    <div className="flex items-center space-x-2.5">
                                        <Checkbox
                                            id="remember"
                                            name="remember"
                                            tabIndex={3}
                                            className="rounded-md border-border text-primary focus:ring-primary focus:ring-offset-background h-4 w-4 bg-transparent"
                                        />
                                        <Label htmlFor="remember" className="text-xs font-semibold text-muted-foreground cursor-pointer">Stay logged in</Label>
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    className="mt-2 w-full py-6 bg-primary text-primary-foreground rounded-2xl hover:opacity-90 transition-all font-bold uppercase tracking-[0.15em] text-xs shadow-lg shadow-primary/20 group overflow-hidden relative"
                                    tabIndex={4}
                                    disabled={processing}
                                    data-test="login-button"
                                >
                                    <span className="relative flex items-center justify-center gap-2">
                                        {processing ? <Spinner className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
                                        {processing ? 'Authorizing...' : 'Enter Dashboard'}
                                        {!processing && <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />}
                                    </span>
                                </Button>
                            </div>

                            {canRegister && (
                                <div className="text-center mt-2">
                                    <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                                        New here?{' '}
                                        <TextLink href={register()} className="text-primary hover:text-primary/80 ml-1" tabIndex={5}>
                                            Create Account
                                        </TextLink>
                                    </p>
                                </div>
                            )}
                        </>
                    )}
                </Form>
            </div>

            {status && (
                <div className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-center text-xs font-semibold text-emerald-400 tracking-tight animate-in fade-in slide-in-from-top-2">
                    {status}
                </div>
            )}
        </AuthLayout>
    );
}

