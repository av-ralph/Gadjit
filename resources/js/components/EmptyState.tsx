import { Link } from '@inertiajs/react';
import { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
    icon: LucideIcon;
    title: string;
    description: string;
    action?: {
        label: string;
        href: string;
        icon?: LucideIcon;
    };
    className?: string;
}

export function EmptyState({
    icon: Icon,
    title,
    description,
    action,
    className = ""
}: EmptyStateProps) {
    return (
        <div className={`text-center py-12 ${className}`}>
            <Icon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                {title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
                {description}
            </p>
            {action && (
                <Button asChild>
                    <Link href={action.href} className="inline-flex items-center gap-2">
                        {action.icon && <action.icon className="h-4 w-4" />}
                        {action.label}
                    </Link>
                </Button>
            )}
        </div>
    );
}