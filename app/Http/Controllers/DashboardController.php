<?php

namespace App\Http\Controllers;

use App\Models\Venda;
use App\Models\Stock;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index()
    {
        try {
            $metrics = [
                'hoje' => (float) Venda::whereDate('created_at', Carbon::today())->sum('total'),
                'vendasMes' => (int) Venda::whereMonth('created_at', Carbon::now()->month)->count(),
                
                // AJUSTE: Agora conta onde a quantidade é menor ou igual ao limite definido no lote
                'stockBaixoCount' => (int) Stock::whereColumn('quantidade', '<=', 'stock_minimo')
                    ->where('quantidade', '>', 0) // Apenas os que ainda têm stock mas estão no limite
                    ->count(),
                
                'vencimentoCount' => (int) Stock::where('data_validade', '<=', Carbon::now()->addDays(30))
                    ->where('data_validade', '>=', Carbon::now())
                    ->where('quantidade', '>', 0)
                    ->count(),
            ];
    
            $chartData = Venda::where('created_at', '>=', Carbon::now()->subDays(6))
                ->select(
                    DB::raw("DATE_FORMAT(created_at, '%d/%m') as date"),
                    DB::raw('SUM(total) as total')
                )
                ->groupBy('date')
                ->orderBy('date', 'ASC')
                ->get();
    
            $alertasValidade = Stock::with('produto')
                ->where('data_validade', '<=', Carbon::now()->addDays(30))
                ->where('quantidade', '>', 0)
                ->orderBy('data_validade', 'ASC')
                ->limit(5)
                ->get();

            // NOVO: Vamos enviar também uma lista de itens com stock baixo para mostrar no Dashboard
            $alertasStockBaixo = Stock::with('produto')
                ->whereColumn('quantidade', '<=', 'stock_minimo')
                ->where('quantidade', '>', 0)
                ->orderBy('quantidade', 'ASC')
                ->limit(5)
                ->get();
    
            $maisVendidos = DB::table('itens_venda') 
                ->join('stocks', 'itens_venda.stock_id', '=', 'stocks.id')
                ->join('produtos', 'stocks.produto_id', '=', 'produtos.id')
                ->select('produtos.nome', DB::raw('SUM(itens_venda.quantidade) as value'))
                ->groupBy('produtos.id', 'produtos.nome')
                ->orderBy('value', 'DESC')
                ->limit(5)
                ->get();
                $topClientes = Venda::join('clientes', 'vendas.cliente_id', '=', 'clientes.id')
                    ->select(
                        'clientes.nome', 
                        DB::raw('SUM(vendas.total) as total_gasto'),
                        DB::raw('COUNT(vendas.id) as total_compras')
                    )
                    ->groupBy('clientes.id', 'clientes.nome')
                    ->orderBy('total_gasto', 'DESC')
                    ->limit(20)
                    ->get()
                    ->map(function ($cliente) {
                        return [
                            'name' => $cliente->nome,
                            'total' => (float) $cliente->total_gasto,
                            'compras' => $cliente->total_compras
                        ];
                    });
    
            return Inertia::render('Dashboard', [
                'metrics' => $metrics,
                'chartData' => $chartData,
                'alertasValidade' => $alertasValidade,
                'alertasStockBaixo' => $alertasStockBaixo, // Enviando a lista detalhada
                'maisVendidos' => $maisVendidos,
                'topClientes' => $topClientes
            ]);
    
        } catch (\Exception $e) {
            return back()->with('error', 'Erro ao carregar dashboard: ' . $e->getMessage());
        }
    }
}