import { Link, usePage } from '@inertiajs/react';
import { 
    LayoutGrid, 
    ShoppingBag, 
    Tag, 
    Users, 
    BarChart3, 
    Package, 
    Home,
    History,
    Heart
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { home, dashboard } from '@/routes';
import admin_routes from '@/routes/admin';
import * as orders_routes from '@/routes/orders';
import * as wishlist_routes from '@/routes/wishlist';
import type { NavItem } from '@/types';

export function AppSidebar() {
    const { auth } = usePage().props as any;
    const isAdmin = auth.user?.role === 'admin';

    const adminNavItems: NavItem[] = [
        {
            title: 'Dashboard',
            href: admin_routes.dashboard().url,
            icon: LayoutGrid,
        },
        {
            title: 'Categories',
            href: admin_routes.categories.index().url,
            icon: Tag,
        },
        {
            title: 'Products',
            href: admin_routes.products.index().url,
            icon: Package,
        },
        {
            title: 'Orders',
            href: admin_routes.orders.index().url,
            icon: ShoppingBag,
        },
        {
            title: 'Users',
            href: admin_routes.users.index().url,
            icon: Users,
        },
        {
            title: 'Reports',
            href: admin_routes.reports().url,
            icon: BarChart3,
        },
    ];

    const customerNavItems: NavItem[] = [
        {
            title: 'My Orders',
            href: orders_routes.index().url,
            icon: History,
        },
        {
            title: 'Wishlist',
            href: wishlist_routes.index().url,
            icon: Heart,
        },
        {
            title: 'Back to Shop',
            href: home().url,
            icon: Home,
        },
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={isAdmin ? admin_routes.dashboard().url : dashboard().url} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={isAdmin ? adminNavItems : customerNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
