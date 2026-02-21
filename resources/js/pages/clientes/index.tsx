import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { 
    Users, 
    Plus, 
    Pencil, 
    Trash2, 
    Phone, 
    Mail, 
    UserPlus,
    MoreHorizontal
} from 'lucide-react';
import { 
    DropdownMenu, 
    DropdownMenuContent, 
    DropdownMenuItem, 
    DropdownMenuLabel, 
    DropdownMenuSeparator, 
    DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import type { BreadcrumbItem } from '@/types';

interface Cliente {
    id: number;
    nome: string;
    telefone: string | null;
    email: string | null;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Clientes', href: '/clientes' },
];

export default function Index({ clientes }: { clientes: Cliente[] }) {
    
    const confirmDelete = (cliente: Cliente) => {
        if (confirm(`Remover o cliente ${cliente.nome}? As vendas associadas permanecerão no histórico.`)) {
            router.delete(`/clientes/${cliente.id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Clientes" />

            <div className="flex h-full flex-1 flex-col gap-8 p-4 md:p-8 text-left">
                
                {/* Header Retificado: Título e Botão lado a lado */}
                <div className="flex items-end justify-between border-b pb-6">
                    <div className="space-y-1">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/10 p-2 rounded-lg">
                                <Users className="h-6 w-6 text-primary" />
                            </div>
                            <h1 className="text-3xl font-bold tracking-tight text-foreground">Clientes</h1>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Total de <span className="font-semibold text-foreground">{clientes.length}</span> {clientes.length === 1 ? 'cliente registado' : 'clientes registados'}.
                        </p>
                    </div>

                    <Button asChild className="rounded-full px-6 shadow-lg hover:shadow-primary/20 transition-all active:scale-95">
                        <Link href="/clientes/create">
                            <Plus className="mr-2 h-5 w-5" /> Novo Cliente
                        </Link>
                    </Button>
                </div>

                {/* Conteúdo Principal */}
                {clientes.length > 0 ? (
                    <div className="rounded-xl border bg-card shadow-sm overflow-hidden animate-in fade-in duration-500">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-muted/50 border-b">
                                    <tr>
                                        <th className="px-6 py-4 text-left font-bold uppercase tracking-wider text-muted-foreground">Nome do Cliente</th>
                                        <th className="px-6 py-4 text-left font-bold uppercase tracking-wider text-muted-foreground">Contacto</th>
                                        <th className="px-6 py-4 text-left font-bold uppercase tracking-wider text-muted-foreground">E-mail</th>
                                        <th className="px-6 py-4 text-right font-bold uppercase tracking-wider text-muted-foreground">Ações</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {clientes.map((cliente) => (
                                        <tr key={cliente.id} className="group transition-colors hover:bg-muted/40">
                                            <td className="px-6 py-4 text-left">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold uppercase">
                                                        {cliente.nome.substring(0, 2)}
                                                    </div>
                                                    <span className="font-semibold text-foreground">
                                                        {cliente.nome}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-left">
                                                {cliente.telefone ? (
                                                    <a href={`tel:${cliente.telefone}`} className="flex items-center gap-2 hover:text-primary transition-colors">
                                                        <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                                                        {cliente.telefone}
                                                    </a>
                                                ) : (
                                                    <span className="text-xs text-muted-foreground/40 italic">Sem telefone</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-left">
                                                {cliente.email ? (
                                                    <div className="flex items-center gap-2 text-muted-foreground">
                                                        <Mail className="h-3.5 w-3.5" />
                                                        {cliente.email}
                                                    </div>
                                                ) : (
                                                    <span className="text-xs text-muted-foreground/40 italic">Sem e-mail</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                                            <MoreHorizontal className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end" className="w-48">
                                                        <DropdownMenuLabel>Gestão de Cliente</DropdownMenuLabel>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem asChild>
                                                            <Link href={`/clientes/${cliente.id}/edit`} className="cursor-pointer">
                                                                <Pencil className="mr-2 h-4 w-4 text-blue-500" /> Editar Perfil
                                                            </Link>
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem 
                                                            className="text-destructive focus:bg-destructive/10 cursor-pointer"
                                                            onClick={() => confirmDelete(cliente)}
                                                        >
                                                            <Trash2 className="mr-2 h-4 w-4" /> Remover Registo
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    /* Empty State */
                    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-muted bg-muted/5 p-8 text-center animate-in fade-in zoom-in duration-300">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted/50 mb-4 text-muted-foreground">
                            <Users className="h-10 w-10" />
                        </div>
                        <h2 className="text-xl font-bold text-foreground">Nenhum cliente cadastrado</h2>
                        <p className="mb-6 max-w-sm text-muted-foreground mt-2">
                            A sua base de dados de clientes está vazia. Comece a registar agora para gerir melhor as suas vendas.
                        </p>
                        <Button asChild size="lg" className="rounded-full px-8">
                            <Link href="/clientes/create">
                                <UserPlus className="mr-2 h-5 w-5" /> Registar Primeiro Cliente
                            </Link>
                        </Button>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}