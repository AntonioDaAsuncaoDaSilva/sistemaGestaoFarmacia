import { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
    ShoppingCart, 
    Plus, 
    Search, 
    Eye,
    User as UserIcon,
    Calendar,
    FileText 
} from 'lucide-react';
import type { BreadcrumbItem } from '@/types';

export default function Index({ vendas, filters }: any) {
    const [search, setSearch] = useState(filters?.search || '');

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Vendas', href: '/vendas' },
    ];

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            router.get('/vendas', 
                { search: search }, 
                { preserveState: true, replace: true }
            );
        }, 300);
        return () => clearTimeout(delayDebounceFn);
    }, [search]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Vendas" />

            <div className="flex h-full flex-1 flex-col p-4 md:p-8 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold flex items-center gap-2">
                        <ShoppingCart className="h-6 w-6 text-blue-600" /> Histórico de Vendas
                    </h1>
                    <Button asChild className="bg-blue-600 hover:bg-blue-700">
                        <Link href="/vendas/create">
                            <Plus className="mr-2 h-4 w-4" /> Nova Venda
                        </Link>
                    </Button>
                </div>

                <div className="relative max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                        placeholder="Buscar por ID ou nome do cliente..." 
                        className="pl-10 h-11"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="bg-card border rounded-xl shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-muted/50 border-b">
                                <tr>
                                    <th className="p-4 text-xs font-semibold uppercase tracking-wider">ID</th>
                                    <th className="p-4 text-xs font-semibold uppercase tracking-wider">Data</th>
                                    <th className="p-4 text-xs font-semibold uppercase tracking-wider">Cliente</th>
                                    <th className="p-4 text-xs font-semibold uppercase tracking-wider">Vendedor</th>
                                    <th className="p-4 text-xs font-semibold uppercase tracking-wider">Total</th>
                                    <th className="p-4 text-xs font-semibold uppercase tracking-wider text-center">Ações</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {vendas.data.length > 0 ? (
                                    vendas.data.map((venda: any) => (
                                        <tr key={venda.id} className="hover:bg-muted/30 transition-colors">
                                            <td className="p-4 text-sm font-mono">#{venda.id}</td>
                                            <td className="p-4 text-sm">
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="h-3 w-3 text-muted-foreground" />
                                                    {new Date(venda.created_at).toLocaleDateString('pt-PT')}
                                                </div>
                                            </td>
                                            <td className="p-4 text-sm font-medium">
                                                {venda.cliente?.nome || 'Consumidor Final'}
                                            </td>
                                            <td className="p-4 text-sm">
                                                <div className="flex items-center gap-2">
                                                    <UserIcon className="h-3 w-3 text-muted-foreground" />
                                                    {venda.user?.name}
                                                </div>
                                            </td>
                                            <td className="p-4 text-sm font-bold text-blue-600">
                                                {Number(venda.total).toLocaleString()} KZ
                                            </td>
                                            <td className="p-4 text-center">
                                                <div className="flex items-center justify-center gap-2">
                                                    <Button variant="ghost" size="sm" asChild>
                                                        <Link href={`/vendas/${venda.id}`}>
                                                            <Eye className="h-4 w-4 mr-1" /> Detalhes
                                                        </Link>
                                                    </Button>
                                                    <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700" asChild>
                                                        <a href={`/vendas/${venda.id}/pdf`} target="_blank">
                                                            <FileText className="h-4 w-4 mr-1" /> Fatura
                                                        </a>
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="p-12 text-center text-muted-foreground italic">
                                            Nenhum resultado encontrado.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}