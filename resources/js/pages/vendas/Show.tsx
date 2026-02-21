import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { 
    ChevronLeft, 
    Printer, 
    Calendar, 
    User, 
    Hash,
    PackageCheck,
    CreditCard
} from 'lucide-react';
import type { BreadcrumbItem } from '@/types';

interface ShowProps {
    venda: any;
}

export default function Show({ venda }: ShowProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Vendas', href: '/vendas' },
        { title: `Venda #${venda.id}`, href: `/vendas/${venda.id}` },
    ];

    const imprimirVenda = () => {
        window.print();
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Venda #${venda.id}`} />

            <div className="flex h-full flex-1 flex-col p-4 md:p-8 space-y-6 text-left print:p-0">
                {/* Ações de Topo */}
                <div className="flex items-center justify-between print:hidden">
                    <Button variant="ghost" asChild>
                        <Link href="/vendas">
                            <ChevronLeft className="mr-2 h-4 w-4" /> Voltar
                        </Link>
                    </Button>
                    <Button onClick={imprimirVenda} className="bg-slate-800 hover:bg-slate-900">
                        <Printer className="mr-2 h-4 w-4" /> Imprimir Recibo
                    </Button>
                </div>

                {/* Cartão Principal */}
                <div className="bg-card border rounded-xl shadow-sm overflow-hidden">
                    {/* Cabeçalho do Recibo */}
                    <div className="p-6 border-b bg-muted/20 flex flex-col md:flex-row justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-black flex items-center gap-2">
                                <Hash className="h-5 w-5 text-blue-600" /> VENDA #{venda.id}
                            </h2>
                            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" /> 
                                    {new Date(venda.created_at).toLocaleString('pt-PT')}
                                </span>
                                <span className="flex items-center gap-1">
                                    <User className="h-4 w-4" /> 
                                    Vendedor: {venda.user?.name}
                                </span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-xs font-bold text-muted-foreground uppercase">Estado</p>
                            <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                                Concluída
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 border-b">
                        <div className="p-6 border-r">
                            <h3 className="text-xs font-bold text-muted-foreground uppercase mb-3">Informação do Cliente</h3>
                            <p className="font-bold text-lg">{venda.cliente?.nome || 'Consumidor Final'}</p>
                            {venda.cliente?.nif && <p className="text-sm">NIF: {venda.cliente.nif}</p>}
                        </div>
                        <div className="p-6">
                            <h3 className="text-xs font-bold text-muted-foreground uppercase mb-3">Resumo de Pagamento</h3>
                            <div className="flex items-center gap-2 text-blue-600 font-bold text-xl">
                                <CreditCard className="h-5 w-5" />
                                {Number(venda.total).toLocaleString()} KZ
                            </div>
                        </div>
                    </div>

                    {/* Tabela de Itens */}
                    <div className="p-0">
                        <table className="w-full text-left">
                            <thead className="bg-muted/50 border-b">
                                <tr>
                                    <th className="p-4 text-xs font-bold uppercase">Produto / Lote</th>
                                    <th className="p-4 text-xs font-bold uppercase text-center">Qtd</th>
                                    <th className="p-4 text-xs font-bold uppercase text-right">Preço Unit.</th>
                                    <th className="p-4 text-xs font-bold uppercase text-right">Subtotal</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {venda.itens_venda.map((item: any) => (
                                    <tr key={item.id} className="hover:bg-muted/10 transition-colors">
                                        <td className="p-4 text-sm">
                                            <div className="font-bold">{item.stock?.produto?.nome}</div>
                                            <div className="text-[10px] text-muted-foreground font-mono">
                                                LOTE: {item.stock?.numero_lote}
                                            </div>
                                        </td>
                                        <td className="p-4 text-sm text-center font-medium">
                                            {item.quantidade}
                                        </td>
                                        <td className="p-4 text-sm text-right">
                                            {Number(item.preco_unitario).toLocaleString()} KZ
                                        </td>
                                        <td className="p-4 text-sm text-right font-bold">
                                            {(item.quantidade * item.preco_unitario).toLocaleString()} KZ
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot>
                                <tr className="bg-muted/30">
                                    <td colSpan={3} className="p-4 text-right font-bold text-muted-foreground">TOTAL DA VENDA</td>
                                    <td className="p-4 text-right font-black text-xl text-blue-600">
                                        {Number(venda.total).toLocaleString()} KZ
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>

                {/* Rodapé Interno */}
                <div className="flex items-start gap-4 p-4 border-2 border-dashed rounded-xl text-muted-foreground italic text-sm">
                    <PackageCheck className="h-5 w-5 shrink-0" />
                    <p>Esta venda gerou a saída automática dos lotes acima mencionados. Certifique-se de entregar os medicamentos dentro do prazo de validade indicado.</p>
                </div>
            </div>
        </AppLayout>
    );
}