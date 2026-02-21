import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { 
    PackageSearch, 
    Plus, 
    Pencil, 
    Trash2, 
    AlertTriangle, 
    Calendar,
    Box,
    MoreHorizontal,
    Search,
    Filter
} from 'lucide-react';
import { 
    DropdownMenu, 
    DropdownMenuContent, 
    DropdownMenuItem, 
    DropdownMenuLabel, 
    DropdownMenuSeparator, 
    DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import type { BreadcrumbItem } from '@/types';
import { format, isBefore, addMonths, parseISO } from 'date-fns';
import { useState } from 'react';

interface Stock {
    id: number;
    produto_id: number;
    numero_lote: string;
    quantidade: number;
    data_validade: string;
    produto: {
        id: number;
        nome: string;
    };
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Estoque / Lotes', href: '/stocks' },
];

export default function Index({ stocks }: { stocks: Stock[] }) {
    const [search, setSearch] = useState('');
    
    const confirmDelete = (stock: Stock) => {
        if (confirm(`Remover o lote ${stock.numero_lote} do produto ${stock.produto.nome}?`)) {
            router.delete(`/stocks/${stock.id}`);
        }
    };

    const getStatus = (validade: string, qtd: number) => {
        const dataVenc = parseISO(validade);
        const hoje = new Date();
        const alertaVencimento = addMonths(hoje, 3);

        if (isBefore(dataVenc, hoje)) return { label: 'Expirado', color: 'bg-red-500/10 text-red-600 border-red-200' };
        if (qtd <= 0) return { label: 'Esgotado', color: 'bg-slate-500/10 text-slate-600 border-slate-200' };
        if (isBefore(dataVenc, alertaVencimento)) return { label: 'Vence em breve', color: 'bg-amber-500/10 text-amber-600 border-amber-200' };
        
        return { label: 'Em Dia', color: 'bg-emerald-500/10 text-emerald-600 border-emerald-200' };
    };

    // Filtro em tempo real
    const filteredStocks = stocks.filter(item => 
        item.produto.nome.toLowerCase().includes(search.toLowerCase()) ||
        item.numero_lote.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Gestão de Stock" />

            <div className="flex h-full flex-1 flex-col gap-8 p-4 md:p-8 text-left">
                
                {/* Header Retificado */}
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b pb-6">
                    <div className="space-y-1">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/10 p-2 rounded-lg">
                                <PackageSearch className="h-6 w-6 text-primary" />
                            </div>
                            <h1 className="text-3xl font-bold tracking-tight text-foreground">Stock / Lotes</h1>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Controlo de <span className="font-bold text-foreground">{stocks.length} lotes</span> registados no inventário.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative w-64">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input 
                                placeholder="Procurar medicamento ou lote..." 
                                className="pl-9 rounded-full bg-muted/50 focus:bg-background transition-all"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <Button asChild className="rounded-full px-6 shadow-lg hover:shadow-primary/20 transition-all active:scale-95">
                            <Link href="/stocks/create">
                                <Plus className="mr-2 h-5 w-5" /> Nova Entrada
                            </Link>
                        </Button>
                    </div>
                </div>

                {filteredStocks.length > 0 ? (
                    <div className="rounded-xl border bg-card shadow-sm overflow-hidden animate-in fade-in duration-500">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-muted/50 border-b">
                                    <tr>
                                        <th className="px-6 py-4 text-left font-bold uppercase tracking-wider text-muted-foreground">Medicamento / Lote</th>
                                        <th className="px-6 py-4 text-left font-bold uppercase tracking-wider text-muted-foreground">Qtd. Disponível</th>
                                        <th className="px-6 py-4 text-left font-bold uppercase tracking-wider text-muted-foreground">Validade</th>
                                        <th className="px-6 py-4 text-left font-bold uppercase tracking-wider text-muted-foreground">Status</th>
                                        <th className="px-6 py-4 text-right font-bold uppercase tracking-wider text-muted-foreground">Ações</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {filteredStocks.map((item) => {
                                        const status = getStatus(item.data_validade, item.quantidade);
                                        return (
                                            <tr key={item.id} className="group transition-colors hover:bg-muted/40">
                                                <td className="px-6 py-4">
                                                    <div className="flex flex-col">
                                                        <span className="font-bold text-foreground group-hover:text-primary transition-colors">{item.produto.nome}</span>
                                                        <span className="text-xs text-muted-foreground font-mono bg-muted w-fit px-1.5 rounded mt-1">
                                                            Lote: {item.numero_lote}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-left">
                                                    <div className="flex items-center gap-2 font-medium">
                                                        <Box className="h-4 w-4 text-muted-foreground" />
                                                        <span className={item.quantidade <= 5 ? "text-red-600 font-bold" : ""}>
                                                            {item.quantidade} un.
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-left">
                                                    <div className="flex items-center gap-2">
                                                        <Calendar className="h-4 w-4 text-muted-foreground" />
                                                        {format(parseISO(item.data_validade), 'dd/MM/yyyy')}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-left">
                                                    <Badge className={`rounded-full px-3 font-medium border ${status.color}`} variant="outline">
                                                        {status.label}
                                                    </Badge>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end" className="w-48">
                                                            <DropdownMenuLabel>Gestão de Lote</DropdownMenuLabel>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem asChild>
                                                                <Link href={`/stocks/${item.id}/edit`} className="cursor-pointer">
                                                                    <Pencil className="mr-2 h-4 w-4 text-blue-500" /> Corrigir Dados
                                                                </Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem 
                                                                className="text-destructive focus:bg-destructive/10 cursor-pointer"
                                                                onClick={() => confirmDelete(item)}
                                                            >
                                                                <Trash2 className="mr-2 h-4 w-4" /> Remover Lote
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-muted bg-muted/5 p-8 text-center animate-in fade-in zoom-in duration-300">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted/50 mb-4 text-muted-foreground">
                            {search ? <Search className="h-10 w-10" /> : <AlertTriangle className="h-10 w-10" />}
                        </div>
                        <h2 className="text-xl font-bold text-foreground">
                            {search ? 'Nenhum resultado encontrado' : 'Stock Vazio'}
                        </h2>
                        <p className="mb-6 max-w-sm text-muted-foreground mt-2">
                            {search ? `Não encontrámos nada para "${search}". Tente outro termo.` : 'Ainda não deu entrada de nenhum lote. Registe os produtos recebidos.'}
                        </p>
                        {!search && (
                            <Button asChild size="lg" className="rounded-full px-8">
                                <Link href="/stocks/create">
                                    <Plus className="mr-2 h-5 w-5" /> Dar Entrada de Medicamentos
                                </Link>
                            </Button>
                        )}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}