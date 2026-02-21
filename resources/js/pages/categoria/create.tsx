import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronLeft, Save } from 'lucide-react';

const breadcrumbs = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Categorias', href: '/categorias' },
    { title: 'Nova Categoria', href: '/categorias/create' },
];

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        nome: '',
        descricao: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/categorias');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Nova Categoria" />

            <div className="flex h-full flex-1 flex-col p-4 md:p-8">
                {/* Header fixo no topo */}
                <div className="mb-6 flex items-center justify-between border-b pb-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Nova Categoria</h1>
                        <p className="text-sm text-muted-foreground">
                            Crie um novo agrupamento para os seus medicamentos.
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
                    <div className="w-full max-w-2xl rounded-md border bg-card p-6 shadow-sm">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="nome">Nome da Categoria</Label>
                                <Input
                                    id="nome"
                                    placeholder="Ex: Analgésicos, Antibióticos..."
                                    value={data.nome}
                                    onChange={(e) => setData('nome', e.target.value)}
                                    className={errors.nome ? 'border-red-500' : ''}
                                />
                                {errors.nome && (
                                    <p className="text-sm font-medium text-red-500">{errors.nome}</p>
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
                                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                {errors.descricao && (
                                    <p className="text-sm font-medium text-red-500">{errors.descricao}</p>
                                )}
                            </div>

                            <div className="flex justify-end border-t pt-4">
                                <Button type="submit" disabled={processing} className="w-full md:w-auto">
                                    <Save className="mr-2 h-4 w-4" />
                                    {processing ? 'A guardar...' : 'Guardar Categoria'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}