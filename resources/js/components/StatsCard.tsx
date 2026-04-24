import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatsCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    iconColor?: string;
    iconBgColor?: string;
    className?: string;
}

export function StatsCard({
    title,
    value,
    icon: Icon,
    iconColor = "text-blue-600 dark:text-blue-400",
    iconBgColor = "bg-blue-100 dark:bg-blue-900/20",
    className
}: StatsCardProps) {
    return (
        <Card className={cn("border-0 shadow-sm", className)}>
            <CardContent className="p-6">
                <div className="flex items-center gap-4">
                    <div className={cn("rounded-lg p-3", iconBgColor)}>
                        <Icon className={cn("h-6 w-6", iconColor)} />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            {title}
                        </p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                            {value}
                        </p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}