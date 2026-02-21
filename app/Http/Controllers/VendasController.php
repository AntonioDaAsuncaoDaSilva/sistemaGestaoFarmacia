<?php

namespace App\Http\Controllers;
use App\Models\Venda;
use App\Models\Stock;
use App\Models\Cliente;
use App\Models\ItensVenda;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Barryvdh\DomPDF\Facade\Pdf;
class VendasController extends Controller
{
    public function index(Request $request)
    {
        $query = Venda::with(['cliente', 'user']);
    
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('id', 'like', "%{$search}%")
                  ->orWhereHas('cliente', function($q) use ($search) {
                      $q->where('nome', 'like', "%{$search}%");
                  });
            });
        }
    
        $vendas = $query->orderBy('created_at', 'desc')->paginate(15)->withQueryString();
    
        return Inertia::render('vendas/Index', [
            'vendas' => $vendas,
            'filters' => $request->only(['search']) // Devolvemos o filtro para o Input não apagar
        ]);
    }
    public function create()
    {
        return Inertia::render('vendas/Create', [
            'clientes' => Cliente::all(),
            // Carregamos o stock com o produto para o utilizador saber o que está a vender
            'stocks' => Stock::with('produto')
                ->where('quantidade', '>', 0)
                ->where('data_validade', '>', now()) // Apenas produtos não vencidos
                ->get()
        ]);
    }

    public function store(Request $request)
    {
        // ... (mantenha sua validação igual)
    
        try {
            // Criamos uma variável fora da transação para capturá-la dentro
            $vendaCriada = DB::transaction(function () use ($request) {
                $venda = Venda::create([
                    'user_id' => auth()->id(),
                    'cliente_id' => $request->cliente_id,
                    'data_venda' => now(),
                    'total' => $request->total,
                ]);
    
                foreach ($request->items as $item) {
                    $lote = Stock::lockForUpdate()->find($item['stock_id']);
                    
                    if ($lote->quantidade < $item['quantidade']) {
                        throw new \Exception("Stock insuficiente para o lote {$lote->numero_lote}");
                    }
    
                    $venda->itensVenda()->create([ // Certifique-se que o nome da relação está correto
                        'stock_id' => $item['stock_id'],
                        'quantidade' => $item['quantidade'],
                        'preco_unitario' => $item['preco_unitario'],
                    ]);
    
                    $lote->decrement('quantidade', $item['quantidade']);
                }
    
                return $venda; // Retorna a instância criada
            });
    
            // Adicionamos o 'venda_id' ao 'with' para o React capturar
            return redirect()->route('vendas.index')
                ->with('success', 'Venda realizada com sucesso!')
                ->with('venda_id', $vendaCriada->id);
    
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Falha ao processar venda: ' . $e->getMessage()]);
        }
    }
    public function show(Venda $venda)
    {
        $venda->load(['cliente', 'user', 'itensVenda.stock.produto']);
    
        return Inertia::render('vendas/Show', [
            'venda' => $venda
        ]);
    }
    public function downloadPdf(Venda $venda)
    {
        $venda->load(['cliente', 'user', 'itensVenda.stock.produto']);
    
        $pdf = Pdf::loadView('pdf.fatura', compact('venda'));
    
        return $pdf->download("fatura-venda-{$venda->id}.pdf");
    }
}