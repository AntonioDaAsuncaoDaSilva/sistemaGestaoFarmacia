import { useState, useEffect } from 'react';
import { Head, useForm, Link, usePage } from '@inertiajs/react'; // Adicionado usePage
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
    ShoppingCart, 
    Plus, 
    Trash2, 
    Search, 
    ChevronLeft,
    Package
} from 'lucide-react';
import type { BreadcrumbItem } from '@/types';

// Interfaces (mantidas iguais)
interface Produto { id: number; nome: string; preco_venda: string; }
interface Stock { id: number; numero_lote: string; quantidade: number; data_validade: string; produto: Produto; }
interface Cliente { id: number; nome: string; }
interface CreateProps { clientes: Cliente[]; stocks: Stock[]; }

export default function Create({ clientes, stocks }: CreateProps) {
    // Aceder aos flash messages enviados pelo Laravel (venda_id)
    const { props } = usePage() as any;
    
    const [carrinho, setCarrinho] = useState<any[]>([]);
    const [pesquisa, setPesquisa] = useState('');
    const [qtdInput, setQtdInput] = useState<Record<number, number>>({});

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Vendas', href: '/vendas' },
        { title: 'Nova Venda', href: '/vendas/create' },
    ];

    const { data, setData, post, processing, reset } = useForm({
        cliente_id: '',
        total: 0,
        items: [] as any[],
    });

    useEffect(() => {
        const novoTotal = carrinho.reduce((acc, item) => acc + (item.preco_unitario * item.quantidade), 0);
        setData(prevData => ({
            ...prevData,
            total: novoTotal,
            items: carrinho.map(item => ({
                stock_id: item.stock_id,
                quantidade: item.quantidade,
                preco_unitario: item.preco_unitario
            }))
        }));
    }, [carrinho]);

    const handleQtdInputChange = (loteId: number, valor: string) => {
        const num = parseInt(valor);
        setQtdInput(prev => ({ ...prev, [loteId]: isNaN(num) || num < 1 ? 1 : num }));
    };

    const adicionarAoCarrinho = (lote: Stock) => {
        const quantidadeAAdicionar = qtdInput[lote.id] || 1;
        const itemExistente = carrinho.find(item => item.stock_id === lote.id);
        const qtdNoCarrinho = itemExistente ? itemExistente.quantidade : 0;

        if (qtdNoCarrinho + quantidadeAAdicionar > lote.quantidade) {
            alert(`Stock insuficiente! Disponível: ${lote.quantidade}`);
            return;
        }

        if (itemExistente) {
            setCarrinho(carrinho.map(item => 
                item.stock_id === lote.id 
                ? { ...item, quantidade: item.quantidade + quantidadeAAdicionar } 
                : item
            ));
        } else {
            setCarrinho([...carrinho, {
                stock_id: lote.id,
                nome: lote.produto.nome,
                lote: lote.numero_lote,
                quantidade: quantidadeAAdicionar,
                preco_unitario: parseFloat(lote.produto.preco_venda)
            }]);
        }
        setQtdInput(prev => ({ ...prev, [lote.id]: 1 }));
    };

    const removerDoCarrinho = (stockId: number) => {
        setCarrinho(carrinho.filter(item => item.stock_id !== stockId));
    };

    // --- FUNÇÃO DE SUBMISSÃO ACTUALIZADA ---
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (carrinho.length === 0) {
            alert("O carrinho está vazio!");
            return;
        }

        post('/vendas', {
            onSuccess: (page) => {
                // 1. Limpar carrinho e form
                setCarrinho([]);
                reset();

                // 2. Extrair o ID da venda que o Controller enviou via session
                // Nota: O caminho exato depende do seu HandleInertiaRequests.php
                const flash = page.props.flash as any;
                const vendaId = flash?.venda_id;

                if (vendaId) {
                    // Abre o PDF numa nova aba automaticamente
                    window.open(`/vendas/${vendaId}/pdf`, '_blank');
                }
            },
            onError: (errors) => {
                const msg = Object.values(errors).join('\n');
                alert("Erro ao finalizar venda:\n" + msg);
            },
            preserveScroll: true,
        });
    };

    const stocksFiltrados = stocks.filter(s => 
        s.produto.nome.toLowerCase().includes(pesquisa.toLowerCase()) || 
        s.numero_lote.toLowerCase().includes(pesquisa.toLowerCase())
    );

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Nova Venda" />
            
            <div className="flex h-full flex-1 flex-col p-4 md:p-8 space-y-6 text-left">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold flex items-center gap-2 text-foreground">
                        <ShoppingCart className="h-6 w-6 text-blue-600" /> Registar Venda
                    </h1>
                    <Button variant="ghost" asChild>
                        <Link href="/vendas"><ChevronLeft className="mr-2 h-4 w-4" /> Voltar</Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* SELEÇÃO DE PRODUTOS */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-card border rounded-xl p-6 shadow-sm">
                            <div className="relative mb-6">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input 
                                    placeholder="Pesquisar medicamento..." 
                                    className="pl-10 h-12 rounded-lg"
                                    value={pesquisa}
                                    onChange={(e) => setPesquisa(e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto pr-2">
                                {stocksFiltrados.map((lote) => (
                                    <div key={lote.id} className="border rounded-lg p-4 bg-background hover:border-blue-200 transition-all flex flex-col justify-between">
                                        <div className="mb-4">
                                            <div className="flex justify-between items-start">
                                                <p className="font-bold text-base leading-tight">{lote.produto.nome}</p>
                                                <span className="text-blue-600 font-bold ml-2 text-right">
                                                    {Number(lote.produto.preco_venda).toLocaleString()} KZ
                                                </span>
                                            </div>
                                            <p className="text-[10px] text-muted-foreground font-mono mt-1 uppercase">
                                                LOTE: {lote.numero_lote} | VAL: {lote.data_validade}
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="flex items-center border rounded-md px-2 h-9 bg-muted/10">
                                                <span className="text-[10px] font-bold text-muted-foreground mr-1">QTD</span>
                                                <input 
                                                    type="number"
                                                    min="1"
                                                    value={qtdInput[lote.id] || 1}
                                                    onChange={(e) => handleQtdInputChange(lote.id, e.target.value)}
                                                    className="w-10 bg-transparent text-sm font-bold text-center focus:outline-none"
                                                />
                                            </div>

                                            <Button 
                                                variant="ghost"
                                                size="sm" 
                                                onClick={() => adicionarAoCarrinho(lote)}
                                                disabled={lote.quantidade === 0}
                                                className="flex-1 text-blue-600 hover:text-blue-700 hover:bg-blue-50 font-bold h-9"
                                            >
                                                <Plus className="h-4 w-4 mr-1" /> Adicionar
                                            </Button>
                                        </div>

                                        <div className="mt-3 text-[11px]">
                                            <span className={lote.quantidade < 10 ? 'text-red-500 font-medium' : 'text-green-600'}>
                                                Stock disponível: {lote.quantidade}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* CARRINHO / RESUMO */}
                    <div className="space-y-6">
                        <form onSubmit={handleSubmit} className="bg-card border rounded-xl p-6 shadow-sm sticky top-8">
                            <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                                <Package className="h-5 w-5 text-muted-foreground" /> Carrinho
                            </h2>
                            
                            <div className="mb-6 space-y-2">
                                <Label htmlFor="cliente" className="text-xs font-bold text-muted-foreground uppercase">Cliente</Label>
                                <select 
                                    id="cliente"
                                    className="w-full h-11 rounded-lg border bg-background px-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={data.cliente_id}
                                    onChange={(e) => setData('cliente_id', e.target.value)}
                                >
                                    <option value="">Consumidor Final</option>
                                    {clientes.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
                                </select>
                            </div>

                            <div className="space-y-3 mb-8 max-h-[350px] overflow-y-auto">
                                {carrinho.length === 0 ? (
                                    <div className="py-10 border-2 border-dashed rounded-xl text-center">
                                        <p className="text-sm text-muted-foreground italic">Nenhum item adicionado</p>
                                    </div>
                                ) : (
                                    carrinho.map((item) => (
                                        <div key={item.stock_id} className="flex justify-between items-center bg-muted/20 p-3 rounded-lg group">
                                            <div className="flex-1">
                                                <p className="font-bold text-sm leading-none mb-1">{item.nome}</p>
                                                <p className="text-[10px] text-muted-foreground uppercase">
                                                    {item.quantidade} UN x {item.preco_unitario.toLocaleString()} KZ
                                                </p>
                                            </div>
                                            <Button 
                                                type="button" 
                                                variant="ghost" 
                                                size="sm" 
                                                className="h-8 w-8 text-destructive hover:bg-red-50"
                                                onClick={() => removerDoCarrinho(item.stock_id)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    ))
                                )}
                            </div>

                            <div className="border-t pt-6 space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-muted-foreground font-bold">TOTAL</span>
                                    <span className="text-2xl font-black text-blue-600">
                                        {data.total.toLocaleString()} KZ
                                    </span>
                                </div>

                                <Button 
                                    type="submit"
                                    className="w-full h-12 rounded-xl text-lg font-bold bg-green-600 hover:bg-green-700 shadow-lg"
                                    disabled={carrinho.length === 0 || processing}
                                >
                                    {processing ? 'A processar...' : 'Finalizar Venda'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}