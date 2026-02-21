import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronLeft, Save, Pill } from 'lucide-react';
import type { BreadcrumbItem } from '@/types';

interface Categoria {
    id: number;
    nome: string;
}

interface Produto {
    id: number;
    categoria_id: number;
    nome: string;
    codigo_barras: string;
    medicamento_controlado: boolean;
    descricao: string | null;
    preco_venda: string | number;
}

interface EditProps {
    produto: Produto;
    categorias: Categoria[];
}

export default function Edit({ produto, categorias }: EditProps) {
    // Inicializamos o formulário com os dados existentes do produto
    const { data, setData, put, processing, errors } = useForm({
        categoria_id: produto.categoria_id || '',
        nome: produto.nome || '',
        codigo_barras: produto.codigo_barras || '',
        medicamento_controlado: !!produto.medicamento_controlado,
        descricao: produto.descricao || '',
        preco_venda: produto.preco_venda || '',
    });

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Produtos', href: '/produtos' },
        { title: 'Editar Produto', href: `/produtos/${produto.id}/edit` },
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Usamos PUT para atualização conforme as rotas Resource do Laravel
        put(`/produtos/${produto.id}`);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Editar: ${produto.nome}`} />

            <div className="flex h-full flex-1 flex-col p-4 md:p-8">
                {/* Header */}
                <div className="mb-6 flex items-center justify-between border-b pb-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <Pill className="h-6 w-6 text-primary" />
                            <h1 className="text-2xl font-bold tracking-tight">Editar Produto</h1>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Atualize os detalhes do item: <span className="font-semibold text-foreground">{produto.nome}</span>
                        </p>
                    </div>
                    <Button variant="outline" asChild>
                        <Link href="/produtos">
                            <ChevronLeft className="mr-2 h-4 w-4" /> Voltar
                        </Link>
                    </Button>
                </div>

                <div className="flex flex-1 items-start justify-center pt-4 md:pt-0">
                    <div className="w-full max-w-3xl rounded-xl border bg-card p-6 shadow-sm">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                {/* Nome do Produto */}
                                <div className="space-y-2">
                                    <Label htmlFor="nome">Nome do Produto</Label>
                                    <Input
                                        id="nome"
                                        value={data.nome}
                                        onChange={(e) => setData('nome', e.target.value)}
                                        className={errors.nome ? 'border-destructive' : ''}
                                    />
                                    {errors.nome && <p className="text-xs text-destructive">{errors.nome}</p>}
                                </div>

                                {/* Categoria */}
                                <div className="space-y-2">
                                    <Label htmlFor="categoria_id">Categoria</Label>
                                    <select
                                        id="categoria_id"
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                                        value={data.categoria_id}
                                        onChange={(e) => setData('categoria_id', e.target.value)}
                                    >
                                        <option value="">Selecione uma categoria</option>
                                        {categorias.map((cat) => (
                                            <option key={cat.id} value={cat.id}>
                                                {cat.nome}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.categoria_id && <p className="text-xs text-destructive">{errors.categoria_id}</p>}
                                </div>

                                {/* Código de Barras */}
                                <div className="space-y-2">
                                    <Label htmlFor="codigo_barras">Código de Barras</Label>
                                    <Input
                                        id="codigo_barras"
                                        value={data.codigo_barras}
                                        onChange={(e) => setData('codigo_barras', e.target.value)}
                                        className={errors.codigo_barras ? 'border-destructive' : ''}
                                    />
                                    {errors.codigo_barras && <p className="text-xs text-destructive">{errors.codigo_barras}</p>}
                                </div>

                                {/* Preço de Venda */}
                                <div className="space-y-2">
                                    <Label htmlFor="preco_venda">Preço de Venda (AOA)</Label>
                                    <Input
                                        id="preco_venda"
                                        type="number"
                                        step="0.01"
                                        value={data.preco_venda}
                                        onChange={(e) => setData('preco_venda', e.target.value)}
                                        className={errors.preco_venda ? 'border-destructive' : ''}
                                    />
                                    {errors.preco_venda && <p className="text-xs text-destructive">{errors.preco_venda}</p>}
                                </div>
                            </div>

                            {/* Medicamento Controlado */}
                            <div className="flex items-center space-x-2 rounded-lg border p-4 bg-muted/20">
                                <input
                                    type="checkbox"
                                    id="medicamento_controlado"
                                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                    checked={data.medicamento_controlado}
                                    onChange={(e) => setData('medicamento_controlado', e.target.checked)}
                                />
                                <div className="grid gap-1.5 leading-none">
                                    <Label htmlFor="medicamento_controlado" className="font-bold">
                                        Medicamento Controlado
                                    </Label>
                                    <p className="text-xs text-muted-foreground">
                                        Este item requer receita médica para ser vendido.
                                    </p>
                                </div>
                            </div>

                            {/* Descrição */}
                            <div className="space-y-2">
                                <Label htmlFor="descricao">Descrição / Composição</Label>
                                <textarea
                                    id="descricao"
                                    value={data.descricao}
                                    onChange={(e) => setData('descricao', e.target.value)}
                                    rows={3}
                                    className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                />
                            </div>

                            <div className="flex justify-end border-t pt-4">
                                <Button type="submit" disabled={processing} className="w-full md:w-auto">
                                    <Save className="mr-2 h-4 w-4" />
                                    {processing ? 'A atualizar...' : 'Atualizar Produto'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}