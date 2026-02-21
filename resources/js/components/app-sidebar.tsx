import { Link } from '@inertiajs/react';
import { 
    LayoutGrid, 
    Tags, 
    Pill, 
    PackageSearch, 
    Users, 
    ShoppingCart 
} from 'lucide-react';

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
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard', // Link direto para evitar conflitos de geração de tipos
        icon: LayoutGrid,
    },
    {
        title: 'Categorias',
        href: '/categorias',
        icon: Tags,
    },
    {
        title: 'Produtos',
        href: '/produtos',
        icon: Pill,
    },
    {
        title: 'Estoque / Lotes',
        href: '/stocks',
        icon: PackageSearch,
    },
    {
        title: 'Clientes',
        href: '/clientes',
        icon: Users,
    },
    {
        title: 'Vendas',
        href: '/vendas',
        icon: ShoppingCart,
    },
];

export function AppSidebar() {
    // Tentamos pegar a URL gerada, ou usamos o padrão /dashboard
    const dashboardUrl = typeof dashboard === 'function' ? dashboard().url : '/dashboard';

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboardUrl} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}