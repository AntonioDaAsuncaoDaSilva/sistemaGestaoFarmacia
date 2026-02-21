import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2, Plus, Tag, Inbox } from 'lucide-react';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Categorias', href: '/categorias' },
];

interface Categoria {
    id: number;
    nome: string;
    descricao: string;
}

export default function Index({ categorias }: { categorias: Categoria[] }) {
    const handleDelete = (id: number, nome: string) => {
        if (confirm(`Tem certeza que deseja excluir a categoria "${nome}"?`)) {
            router.delete(`/categorias/${id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Categorias" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4 md:p-8">
                {/* Header com Ações */}
                <div className="flex items-center justify-between border-b pb-6">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Categorias</h1>
                        <p className="text-sm text-muted-foreground">
                            Gerencie os grupos de medicamentos da sua farmácia.
                        </p>
                    </div>
                    <Button asChild shadow-sm>
                        <Link href="/categorias/create">
                            <Plus className="mr-2 h-4 w-4" /> Nova Categoria
                        </Link>
                    </Button>
                </div>

                {/* Tabela de Dados */}
                <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/50 border-b">
                            <tr>
                                {/* Alinhamento text-left explícito para bater com o conteúdo */}
                                <th className="px-6 py-4 text-left font-semibold text-foreground">Nome</th>
                                <th className="px-6 py-4 text-left font-semibold text-foreground">Descrição</th>
                                <th className="px-6 py-4 text-right font-semibold text-foreground">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {categorias.length > 0 ? (
                                categorias.map((cat) => (
                                    <tr
                                        key={cat.id}
                                        className="transition-colors hover:bg-muted/30"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                    <Tag className="h-4 w-4" />
                                                </div>
                                                <span className="font-medium text-foreground">{cat.nome}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-muted-foreground">
                                            <span className="line-clamp-1 max-w-[300px]">
                                                {cat.descricao || '—'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    className="h-8 w-8"
                                                    asChild
                                                >
                                                    <Link href={`/categorias/${cat.id}/edit`}>
                                                        <Pencil className="h-4 w-4 text-blue-600" />
                                                    </Link>
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    className="h-8 w-8 hover:bg-red-50 hover:border-red-200"
                                                    onClick={() => handleDelete(cat.id, cat.nome)}
                                                >
                                                    <Trash2 className="h-4 w-4 text-red-600" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={3} className="px-6 py-12">
                                        <div className="flex flex-col items-center justify-center text-muted-foreground">
                                            <Inbox className="mb-2 h-10 w-10 opacity-20" />
                                            <p>Nenhuma categoria cadastrada.</p>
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