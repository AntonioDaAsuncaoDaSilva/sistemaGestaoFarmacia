import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { 
    Pencil, 
    Trash2, 
    Plus, 
    Pill, 
    AlertCircle, 
    Barcode, 
    Inbox,
    Tag
} from 'lucide-react';
import { Badge } from '@/components/ui/badge'; // Assumindo que tens este componente UI
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Produtos', href: '/produtos' },
];

interface Categoria {
    id: number;
    nome: string;
}

interface Produto {
    id: number;
    nome: string;
    codigo_barras: string;
    preco_venda: string | number;
    medicamento_controlado: boolean;
    categoria?: Categoria;
    descricao?: string;
}

export default function Index({ produtos }: { produtos: Produto[] }) {
    
    const handleDelete = (id: number, nome: string) => {
        if (confirm(`Tens a certeza que desejas eliminar o produto "${nome}"?`)) {
            router.delete(`/produtos/${id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Produtos" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4 md:p-8">
                {/* Header Profissional */}
                <div className="flex items-center justify-between border-b pb-6">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-foreground">Produtos</h1>
                        <p className="text-sm text-muted-foreground">
                            Gestão do catálogo de medicamentos e produtos de venda.
                        </p>
                    </div>
                    <Button asChild className="bg-primary shadow-sm">
                        <Link href="/produtos/create">
                            <Plus className="mr-2 h-4 w-4" /> Novo Produto
                        </Link>
                    </Button>
                </div>

                {/* Tabela de Produtos */}
                <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/50 border-b">
                            <tr>
                                <th className="px-6 py-4 text-left font-semibold">Produto</th>
                                <th className="px-6 py-4 text-left font-semibold">Categoria</th>
                                <th className="px-6 py-4 text-center font-semibold">Código</th>
                                <th className="px-6 py-4 text-center font-semibold">Preço Venda</th>
                                <th className="px-6 py-4 text-right font-semibold">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {produtos.length > 0 ? (
                                produtos.map((prod) => (
                                    <tr key={prod.id} className="transition-colors hover:bg-muted/30">
                                        {/* Informação Principal */}
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${prod.medicamento_controlado ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                                                    <Pill className="h-5 w-5" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-foreground">{prod.nome}</span>
                                                    {prod.medicamento_controlado && (
                                                        <span className="flex items-center text-[10px] font-bold uppercase tracking-wider text-red-500">
                                                            <AlertCircle className="mr-1 h-3 w-3" /> Controlado
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </td>

                                        {/* Categoria */}
                                        <td className="px-6 py-4 text-left">
                                            <div className="flex items-center text-muted-foreground">
                                                <Tag className="mr-2 h-3 w-3" />
                                                {prod.categoria?.nome || 'Sem Categoria'}
                                            </div>
                                        </td>

                                        {/* Código de Barras */}
                                        <td className="px-6 py-4 text-center font-mono text-xs text-muted-foreground">
                                            <div className="flex items-center justify-center gap-1">
                                                <Barcode className="h-3 w-3" />
                                                {prod.codigo_barras}
                                            </div>
                                        </td>

                                        {/* Preço formatado */}
                                        <td className="px-6 py-4 text-center">
                                            <span className="font-semibold text-foreground">
                                                {new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'AOA' }).format(Number(prod.preco_venda))}
                                            </span>
                                        </td>

                                        {/* Ações */}
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button variant="outline" size="icon" className="h-8 w-8" asChild>
                                                    <Link href={`/produtos/${prod.id}/edit`}>
                                                        <Pencil className="h-4 w-4 text-blue-600" />
                                                    </Link>
                                                </Button>
                                                <Button 
                                                    variant="outline" 
                                                    size="icon" 
                                                    className="h-8 w-8 hover:bg-red-50 hover:border-red-200"
                                                    onClick={() => handleDelete(prod.id, prod.nome)}
                                                >
                                                    <Trash2 className="h-4 w-4 text-red-600" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-16 text-center text-muted-foreground">
                                        <div className="flex flex-col items-center justify-center gap-2">
                                            <Inbox className="h-10 w-10 opacity-20" />
                                            <p>Nenhum produto encontrado no catálogo.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}