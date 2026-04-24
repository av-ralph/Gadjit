import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center bg-gradient-to-br from-background via-background to-muted dark:from-background p-6 md:p-10 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-primary/5 to-secondary/5 rounded-full blur-[150px]" />
            </div>

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHMtOC4wNTkgMTgtMTggMTggOC4wNTkgMTggMTggMTggOS45NDEgMCAxOC04LjA1OSAxOC0xOC04LjA1OS04LjA1OS0xOC0xOHptMCAzNGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCA4LjA1OSA4LjA1OSAxOCAxOCAxOC04LjA1OSA4LjA1OS0xOC0xOHptMCAzNGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCA4LjA1OSA4LjA1OSAxOCAxOCAxOC04LjA1OSA4LjA1OS0xOC0xOHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvZjwvc3ZnPg==')] opacity-[0.03]" />

            {/* Back Button */}
            <Link
                href={home().url}
                className="absolute left-6 top-6 z-30 flex h-10 items-center gap-2 rounded-full border border-border bg-background/80 px-4 text-sm font-semibold text-foreground backdrop-blur-md transition-all hover:bg-background hover:scale-105"
            >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
            </Link>

            <div className="w-full max-w-[440px] relative z-10">
                <div className="bg-background/80 backdrop-blur-xl rounded-[2.5rem] border border-border shadow-2xl shadow-background/20 p-8 md:p-12">
                    <div className="flex flex-col gap-10">
                        <div className="flex flex-col items-center gap-6">
                            <Link
                                href={home()}
                                className="group transition-all duration-500"
                            >
                                <div className="h-16 w-16 bg-gradient-to-tr from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                                    <AppLogoIcon className="size-10 text-primary-foreground" />
                                </div>
                            </Link>

                            <div className="space-y-2 text-center">
                                <h1 className="text-3xl font-black text-foreground tracking-tight">{title}</h1>
                                <p className="text-center text-sm font-medium text-muted-foreground max-w-[280px] mx-auto leading-relaxed">
                                    {description}
                                </p>
                            </div>
                        </div>
                        {children}
                    </div>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">
                        &copy; 2026 Gadjit • Premium Experience
                    </p>
                </div>
            </div>
        </div>
    );
}
