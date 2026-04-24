import { Form, Head } from '@inertiajs/react';
import { Eye, EyeOff, Lock, Mail, User, Sparkles, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import AuthLayout from '@/layouts/auth-layout';
import { login } from '@/routes';
import { store } from '@/routes/register';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    return (
        <AuthLayout
            title="Join Gadjit"
            description="Create your account to start shopping"
        >
            <Head title="Register" />
            
            <div className={`transition-all duration-700 transform ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                <Form
                    {...store.form()}
                    resetOnSuccess={['password', 'password_confirmation']}
                    disableWhileProcessing
                    className="flex flex-col gap-6"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-5">
                                <div className="grid gap-2 relative group">
                                    <Label htmlFor="name" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground ml-1">Full Name</Label>
                                    <div className="relative">
                                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        <Input
                                            id="name"
                                            type="text"
                                            required
                                            autoFocus
                                            tabIndex={1}
                                            autoComplete="name"
                                            name="name"
                                            placeholder="John Doe"
                                            className="pl-11 py-6 bg-background/50 border border-border rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-foreground placeholder:text-muted-foreground"
                                        />
                                    </div>
                                    <InputError message={errors.name} className="mt-1 ml-1" />
                                </div>

                                <div className="grid gap-2 relative group">
                                    <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground ml-1">Email address</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        <Input
                                            id="email"
                                            type="email"
                                            required
                                            tabIndex={2}
                                            autoComplete="email"
                                            name="email"
                                            placeholder="name@company.com"
                                            className="pl-11 py-6 bg-background/50 border border-border rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-foreground placeholder:text-muted-foreground"
                                        />
                                    </div>
                                    <InputError message={errors.email} className="mt-1 ml-1" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="grid gap-2 relative group">
                                        <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground ml-1">Password</Label>
                                        <div className="relative">
                                            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                            <Input
                                                id="password"
                                                type={showPassword ? "text" : "password"}
                                                required
                                                tabIndex={3}
                                                autoComplete="new-password"
                                                name="password"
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

                                    <div className="grid gap-2 relative group">
                                        <Label htmlFor="password_confirmation" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground ml-1">Confirm</Label>
                                        <div className="relative">
                                            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                            <Input
                                                id="password_confirmation"
                                                type={showPassword ? "text" : "password"}
                                                required
                                                tabIndex={4}
                                                autoComplete="new-password"
                                                name="password_confirmation"
                                                placeholder="••••••••"
                                                className="pl-11 py-6 bg-background/50 border border-border rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-foreground placeholder:text-muted-foreground"
                                            />
                                        </div>
                                        <InputError message={errors.password_confirmation} className="mt-1 ml-1" />
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    className="mt-4 w-full py-6 bg-primary text-primary-foreground rounded-2xl hover:opacity-90 transition-all font-bold uppercase tracking-[0.15em] text-xs shadow-lg shadow-primary/20 group overflow-hidden relative"
                                    tabIndex={5}
                                    data-test="register-user-button"
                                >
                                    <span className="relative flex items-center justify-center gap-2">
                                        {processing ? <Spinner className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
                                        {processing ? 'Creating...' : 'Create Account'}
                                        {!processing && <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />}
                                    </span>
                                </Button>
                            </div>

                            <div className="text-center mt-2">
                                <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                                    Already a member?{' '}
                                    <TextLink href={login()} className="text-primary hover:text-primary/80 ml-1" tabIndex={6}>
                                        Log In
                                    </TextLink>
                                </p>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </AuthLayout>
    );
}

