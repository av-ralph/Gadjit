import { Link } from '@inertiajs/react';
import { LucideIcon, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface QuickActionCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    href: string;
    iconColor?: string;
    iconBgColor?: string;
    hoverBorderColor?: string;
    className?: string;
}

export function QuickActionCard({
    title,
    description,
    icon: Icon,
    href,
    iconColor = "text-blue-600 dark:text-blue-400",
    iconBgColor = "bg-blue-100 dark:bg-blue-900/20",
    hoverBorderColor = "hover:border-blue-300 dark:hover:border-blue-600",
    className
}: QuickActionCardProps) {
    return (
        <Link href={href}>
            <Card className={cn(
                "group border-0 shadow-sm hover:shadow-md transition-all",
                hoverBorderColor,
                className
            )}>
                <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className={cn("rounded-lg p-3", iconBgColor)}>
                                <Icon className={cn("h-6 w-6", iconColor)} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">
                                    {title}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    {description}
                                </p>
                            </div>
                        </div>
                        <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-current transition-colors" />
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}