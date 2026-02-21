import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronLeft, Save } from 'lucide-react';

// Tipagem para a categoria recebida do Laravel
interface Categoria {
    id: number;
    nome: string;
    descricao: string;
}

interface EditProps {
    categoria: Categoria;
}

export default function Edit({ categoria }: EditProps) {
    // 1. Iniciamos o useForm com os dados que vêm do Controller
    const { data, setData, put, processing, errors } = useForm({
        nome: categoria.nome || '',
        descricao: categoria.descricao || '',
    });

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Categorias', href: '/categorias' },
        { title: 'Editar Categoria', href: `/categorias/${categoria.id}/edit` },
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // 2. Usamos 'put' para atualizar o registro existente
        put(`/categorias/${categoria.id}`);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Editar: ${categoria.nome}`} />

            <div className="flex h-full flex-1 flex-col p-4 md:p-8">
                {/* Header */}
                <div className="mb-6 flex items-center justify-between border-b pb-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Editar Categoria</h1>
                        <p className="text-sm text-muted-foreground">
                            Atualize as informações do grupo: <span className="font-semibold text-foreground">{categoria.nome}</span>
                        </p>
                    </div>
                    <Button variant="outline" asChild>
                        <Link href="/categorias">
                            <ChevronLeft className="mr-2 h-4 w-4" /> Voltar
                        </Link>
                    </Button>
                </div>

                {/* Container de Centralização */}
                <div className="flex flex-1 items-start justify-center pt-10 md:items-center md:pt-0">
                    <div className="w-full max-w-2xl rounded-xl border bg-card p-6 shadow-sm">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="nome">Nome da Categoria</Label>
                                <Input
                                    id="nome"
                                    placeholder="Ex: Analgésicos..."
                                    value={data.nome}
                                    onChange={(e) => setData('nome', e.target.value)}
                                    className={errors.nome ? 'border-destructive focus-visible:ring-destructive' : ''}
                                />
                                {errors.nome && (
                                    <p className="text-sm font-medium text-destructive">{errors.nome}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="descricao">Descrição (Opcional)</Label>
                                <textarea
                                    id="descricao"
                                    placeholder="Descreva o uso desta categoria..."
                                    value={data.descricao}
                                    onChange={(e) => setData('descricao', e.target.value)}
                                    rows={4}
                                    className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                {errors.descricao && (
                                    <p className="text-sm font-medium text-destructive">{errors.descricao}</p>
                                )}
                            </div>

                            <div className="flex justify-end border-t pt-4">
                                <Button type="submit" disabled={processing} className="w-full md:w-auto">
                                    <Save className="mr-2 h-4 w-4" />
                                    {processing ? 'A atualizar...' : 'Atualizar Categoria'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}