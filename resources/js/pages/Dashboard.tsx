import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { TrendingUp, AlertTriangle, Package, ShoppingCart, Calendar, Activity } from 'lucide-react';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
    PieChart, Pie, Cell, Legend 
} from 'recharts';

interface DashboardProps {
    metrics: { hoje: number; vendasMes: number; stockBaixoCount: number; vencimentoCount: number };
    chartData: Array<{ date: string; total: number }>;
    alertasValidade: any[];
    maisVendidos: Array<{ nome: string; value: number }>;
}

export default function Dashboard({ metrics, chartData, alertasValidade, maisVendidos }: DashboardProps) {
    const breadcrumbs = [{ title: 'Dashboard', href: '/dashboard' }];
    
    // Cores vibrantes para contrastar com o fundo preto
    const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#a855f7'];

    const formatCurrency = (value: number) =>
        new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA', maximumFractionDigits: 0 }).format(value);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-8 bg-black text-white min-h-screen">
                <header className="flex flex-col gap-1">
                    <h1 className="text-3xl font-black tracking-tight text-white">Dashboard Analítico</h1>
                    <p className="text-zinc-400 text-sm">Monitorização em tempo real do sistema de gestão.</p>
                </header>

                {/* Cards de Métricas (Preto com bordas sutis) */}
                <div className="grid gap-4 md:grid-cols-4">
                    <CardMetric title="Hoje" value={formatCurrency(metrics.hoje)} icon={<TrendingUp className="h-4 w-4 text-emerald-400" />} />
                    <CardMetric title="Vendas/Mês" value={metrics.vendasMes} icon={<ShoppingCart className="h-4 w-4 text-blue-400" />} />
                    <CardMetric title="Stock Crítico" value={metrics.stockBaixoCount} icon={<Package className="h-4 w-4 text-orange-400" />} alert={metrics.stockBaixoCount > 0} />
                    <CardMetric title="Vencimentos" value={metrics.vencimentoCount} icon={<AlertTriangle className="h-4 w-4 text-red-400" />} alert={metrics.vencimentoCount > 0} />
                </div>

                <div className="grid gap-6 md:grid-cols-12">
                    
                    {/* Gráfico 1: Faturamento Semanal */}
                    <div className="col-span-full lg:col-span-8 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                        <div className="flex items-center gap-2 mb-6">
                            <Activity className="h-5 w-5 text-emerald-400" />
                            <h3 className="text-lg font-bold text-zinc-100">Desempenho Semanal</h3>
                        </div>
                        <div className="h-[350px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#71717a', fontSize: 12}} />
                                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#71717a', fontSize: 12}} tickFormatter={(v) => `Kz${v}`} />
                                    <Tooltip 
                                        cursor={false} 
                                        contentStyle={{ backgroundColor: '#18181b', borderRadius: '8px', border: '1px solid #3f3f46', color: '#fff' }}
                                        itemStyle={{ color: '#10b981' }}
                                    />
                                    <Bar dataKey="total" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Gráfico 2: Top Vendas (Donut) */}
                    <div className="col-span-full lg:col-span-4 rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-center">
                        <h3 className="text-lg font-bold mb-6 text-zinc-100">Top 5 Produtos</h3>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={maisVendidos}
                                        innerRadius={65}
                                        outerRadius={85}
                                        paddingAngle={8}
                                        dataKey="value"
                                        nameKey="nome"
                                        stroke="none"
                                    >
                                        {maisVendidos.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46' }} />
                                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Lista de Alertas (Preto e Vermelho) */}
                    <div className="col-span-full rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                        <div className="flex items-center justify-between mb-6 border-b border-zinc-800 pb-4">
                            <div className="flex items-center gap-2">
                                <Calendar className="h-5 w-5 text-red-400" />
                                <h3 className="text-lg font-bold text-zinc-100">Alertas de Stock e Validade</h3>
                            </div>
                        </div>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {alertasValidade.length > 0 ? alertasValidade.map((item, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-zinc-800 bg-black hover:bg-zinc-800/50 transition-colors">
                                    <div className="h-10 w-10 rounded-lg bg-red-950/30 border border-red-900 flex items-center justify-center font-bold text-red-500 shadow-sm">
                                        {item.quantidade}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-bold text-zinc-100 truncate">{item.produto.nome}</p>
                                        <p className="text-xs text-zinc-500 italic">Vence em: {new Date(item.data_validade).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            )) : (
                                <p className="col-span-full text-center py-8 text-zinc-600">Sem alertas críticos no momento.</p>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </AppLayout>
    );
}

function CardMetric({ title, value, icon, alert = false }: any) {
    return (
        <div className={`rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition-all ${alert ? 'border-l-4 border-l-red-500' : ''}`}>
            <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] font-bold uppercase text-zinc-500 tracking-widest">{title}</p>
                <div className="p-1.5 bg-black rounded-md border border-zinc-800">
                    {icon}
                </div>
            </div>
            <p className="text-2xl font-black text-white">{value}</p>
        </div>
    );
}