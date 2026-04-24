import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginationProps {
    links: PaginationLink[];
    currentPage: number;
    lastPage: number;
    className?: string;
}

export function Pagination({ links, currentPage, lastPage, className }: PaginationProps) {
    if (lastPage <= 1) return null;

    return (
        <div className={cn("flex justify-center items-center space-x-2", className)}>
            {links.map((link, index) => {
                const isPrevious = link.label.includes('Previous') || link.label.includes('&laquo;');
                const isNext = link.label.includes('Next') || link.label.includes('&raquo;');

                if (isPrevious) {
                    return (
                        <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            asChild={!!link.url}
                            disabled={!link.url}
                            className="flex items-center gap-1"
                        >
                            {link.url ? (
                                <Link href={link.url}>
                                    <ChevronLeft className="h-4 w-4" />
                                    Previous
                                </Link>
                            ) : (
                                <>
                                    <ChevronLeft className="h-4 w-4" />
                                    Previous
                                </>
                            )}
                        </Button>
                    );
                }

                if (isNext) {
                    return (
                        <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            asChild={!!link.url}
                            disabled={!link.url}
                            className="flex items-center gap-1"
                        >
                            {link.url ? (
                                <Link href={link.url}>
                                    Next
                                    <ChevronRight className="h-4 w-4" />
                                </Link>
                            ) : (
                                <>
                                    Next
                                    <ChevronRight className="h-4 w-4" />
                                </>
                            )}
                        </Button>
                    );
                }

                const pageNumber = link.label.replace(/&laquo;|&raquo;/g, '').trim();

                return (
                    <Button
                        key={index}
                        variant={link.active ? "default" : "outline"}
                        size="sm"
                        asChild={!!link.url}
                        disabled={!link.url}
                        className={cn(
                            "min-w-[40px]",
                            link.active && "pointer-events-none"
                        )}
                    >
                        {link.url ? (
                            <Link href={link.url}>
                                {pageNumber}
                            </Link>
                        ) : (
                            pageNumber
                        )}
                    </Button>
                );
            })}
        </div>
    );
}