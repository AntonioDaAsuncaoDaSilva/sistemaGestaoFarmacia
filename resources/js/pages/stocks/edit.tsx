import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
    ChevronLeft, 
    Box, 
    Calendar, 
    Hash, 
    PencilLine, 
    Save,
    AlertTriangle,
    Coins,
    Info,
    AlertCircle
} from 'lucide-react';
import type { BreadcrumbItem } from '@/types';

interface Produto {
    id: number;
    nome: string;
}

interface Stock {
    id: number;
    produto_id: number;
    numero_lote: string;
    quantidade: number;
    data_validade: string;
    data_entrada: string;
    preco_custo: number;
    stock_minimo: number; // Adicionado à interface
}

interface EditProps {
    stock: Stock;
    produtos: Produto[];
}

export default function Edit({ stock, produtos }: EditProps) {
    // Inicializa com todos os campos, incluindo o novo stock_minimo
    const { data, setData, put, processing, errors } = useForm({
        produto_id: stock.produto_id.toString(),
        numero_lote: stock.numero_lote,
        quantidade: stock.quantidade.toString(),
        data_validade: stock.data_validade,
        data_entrada: stock.data_entrada,
        preco_custo: stock.preco_custo.toString(),
        stock_minimo: stock.stock_minimo.toString(), // Inicializa com o valor da BD
    });

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Estoque / Lotes', href: '/stocks' },
        { title: 'Editar Lote', href: `/stocks/${stock.id}/edit` },
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/stocks/${stock.id}`);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Editar Lote de Stock" />

            <div className="flex h-full flex-1 flex-col p-4 md:p-8 text-left animate-in fade-in duration-500 bg-black text-white">
                {/* Header */}
                <div className="mb-8 flex items-center justify-between border-b border-zinc-800 pb-6">
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-400">
                            <PencilLine className="h-6 w-6" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-white">Editar Lote</h1>
                            <p className="text-sm text-zinc-400">
                                Corrija os dados do lote ou ajuste o limite de alerta para este stock.
                            </p>
                        </div>
                    </div>
                    <Button variant="outline" asChild className="rounded-full border-zinc-700 hover:bg-zinc-800 text-zinc-300">
                        <Link href="/stocks">
                            <ChevronLeft className="mr-2 h-4 w-4" /> Voltar
                        </Link>
                    </Button>
                </div>

                <div className="flex flex-1 items-start justify-center">
                    <div className="w-full max-w-4xl rounded-2xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            
                            {/* Medicamento */}
                            <div className="space-y-3">
                                <Label htmlFor="produto_id" className="text-base font-semibold text-zinc-200">Medicamento Associado</Label>
                                <select
                                    id="produto_id"
                                    value={data.produto_id}
                                    onChange={(e) => setData('produto_id', e.target.value)}
                                    className={`flex h-12 w-full rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white focus:ring-2 focus:ring-blue-500 transition-all ${errors.produto_id ? 'border-red-500' : ''}`}
                                >
                                    {produtos.map((p) => (
                                        <option key={p.id} value={p.id} className="bg-black">{p.nome}</option>
                                    ))}
                                </select>
                                {errors.produto_id && <p className="text-sm text-red-500">{errors.produto_id}</p>}
                            </div>

                            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                                {/* Número do Lote */}
                                <div className="space-y-3">
                                    <Label htmlFor="numero_lote" className="flex items-center gap-2 font-semibold text-zinc-200">
                                        <Hash className="h-4 w-4 text-blue-400" /> Número do Lote
                                    </Label>
                                    <Input
                                        id="numero_lote"
                                        value={data.numero_lote}
                                        onChange={(e) => setData('numero_lote', e.target.value)}
                                        className="h-12 bg-black border-zinc-700 text-white font-mono uppercase focus:ring-blue-500"
                                    />
                                </div>

                                {/* Quantidade */}
                                <div className="space-y-3">
                                    <Label htmlFor="quantidade" className="flex items-center gap-2 font-semibold text-zinc-200">
                                        <Box className="h-4 w-4 text-blue-400" /> Quantidade em Stock
                                    </Label>
                                    <Input
                                        id="quantidade"
                                        type="number"
                                        value={data.quantidade}
                                        onChange={(e) => setData('quantidade', e.target.value)}
                                        className="h-12 bg-black border-zinc-700 text-white text-lg font-bold focus:ring-blue-500"
                                    />
                                </div>

                                {/* NOVO: Stock Mínimo (Limite Crítico) */}
                                <div className="space-y-3">
                                    <Label htmlFor="stock_minimo" className="flex items-center gap-2 font-semibold text-orange-400">
                                        <AlertCircle className="h-4 w-4" /> Limite Crítico (Alerta)
                                    </Label>
                                    <Input
                                        id="stock_minimo"
                                        type="number"
                                        value={data.stock_minimo}
                                        onChange={(e) => setData('stock_minimo', e.target.value)}
                                        className="h-12 bg-black border-orange-900/50 text-white focus:ring-orange-500"
                                    />
                                    <p className="text-[11px] text-zinc-500 italic">O dashboard avisará quando este lote baixar de {data.stock_minimo} un.</p>
                                </div>

                                {/* Data de Validade */}
                                <div className="space-y-3">
                                    <Label htmlFor="data_validade" className="flex items-center gap-2 font-semibold text-amber-500">
                                        <Calendar className="h-4 w-4" /> Data de Validade
                                    </Label>
                                    <Input
                                        id="data_validade"
                                        type="date"
                                        value={data.data_validade}
                                        onChange={(e) => setData('data_validade', e.target.value)}
                                        className="h-12 bg-black border-amber-900/50 text-white focus:ring-amber-500"
                                    />
                                </div>

                                {/* Data de Entrada */}
                                <div className="space-y-3">
                                    <Label htmlFor="data_entrada" className="flex items-center gap-2 font-semibold text-zinc-200">
                                        <Calendar className="h-4 w-4 text-blue-400" /> Data de Entrada
                                    </Label>
                                    <Input
                                        id="data_entrada"
                                        type="date"
                                        value={data.data_entrada}
                                        onChange={(e) => setData('data_entrada', e.target.value)}
                                        className="h-12 bg-black border-zinc-700 text-white"
                                    />
                                </div>

                                {/* Preço de Custo */}
                                <div className="space-y-3">
                                    <Label htmlFor="preco_custo" className="flex items-center gap-2 font-semibold text-zinc-200">
                                        <Coins className="h-4 w-4 text-blue-400" /> Preço de Custo (Total)
                                    </Label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-zinc-500">KZ</span>
                                        <Input
                                            id="preco_custo"
                                            type="number"
                                            step="0.01"
                                            value={data.preco_custo}
                                            onChange={(e) => setData('preco_custo', e.target.value)}
                                            className="h-12 pl-12 bg-black border-zinc-700 text-white font-bold text-blue-400"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Alerta de Segurança */}
                            <div className="flex items-start gap-3 rounded-xl bg-zinc-800/50 p-4 border border-zinc-700">
                                <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" />
                                <div className="text-xs text-zinc-300 leading-relaxed">
                                    <span className="font-bold block mb-1 uppercase text-amber-500">Atenção</span>
                                    Alterar dados de um lote existente pode comprometer o histórico de vendas. Certifique-se de que os dados conferem com as caixas físicas.
                                </div>
                            </div>

                            {/* Ações - Estilo Limpo */}
                            <div className="flex items-center justify-end gap-4 border-t border-zinc-800 pt-8">
                                <Button type="button" variant="ghost" asChild className="rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800">
                                    <Link href="/stocks">Cancelar</Link>
                                </Button>
                                <Button 
                                    type="submit" 
                                    disabled={processing} 
                                    className="h-12 rounded-full px-10 bg-blue-600 hover:bg-blue-500 text-white font-bold transition-colors"
                                >
                                    <Save className="mr-2 h-4 w-4" />
                                    {processing ? 'A guardar...' : 'Salvar Alterações'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}