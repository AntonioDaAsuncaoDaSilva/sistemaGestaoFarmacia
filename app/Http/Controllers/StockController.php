<?php

namespace App\Http\Controllers;

use App\Models\Stock;
use App\Models\Produto;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StockController extends Controller
{
    /**
     * Lista todos os lotes em stock, ordenados pela validade (mais próximos de vencer primeiro).
     */
    public function index()
    {
        return Inertia::render('stocks/index', [
            'stocks' => Stock::with('produto')
                ->orderBy('data_validade', 'asc')
                ->get()
        ]);
    }

    /**
     * Formulário para dar entrada de um novo lote.
     */
    public function create()
    {
        return Inertia::render('stocks/create', [
            'produtos' => Produto::orderBy('nome')->get(['id', 'nome'])
        ]);
    }

    /**
     * Regista a entrada do lote no sistema.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'produto_id'    => 'required|exists:produtos,id',
            'numero_lote'   => 'required|string|max:100',
            'quantidade'    => 'required|integer|min:1',
            'data_validade' => 'required|date|after:today',
            'data_entrada'  => 'required|date',
            'preco_custo'   => 'required|numeric|min:0',
            'stock_minimo'  => 'required|integer|min:10'
        ]);

        Stock::create($validated);

        return redirect()->route('stocks.index')
            ->with('success', 'Lote registado e adicionado ao stock!');
    }

    /**
     * Editar informações de um lote (ex: corrigir quantidade ou data).
     */
    public function edit(Stock $stock)
    {
        return Inertia::render('stocks/edit', [
            'stock' => $stock,
            'produtos' => Produto::orderBy('nome')->get(['id', 'nome'])
        ]);
    }

    /**
     * Atualiza os dados do lote.
     */
    public function update(Request $request, Stock $stock)
    {
        $validated = $request->validate([
        'produto_id'    => 'required|exists:produtos,id',
        'numero_lote'   => 'required|string|max:100',
        'quantidade'    => 'required|integer|min:1',
        'data_validade' => 'required|date|after:today',
        'data_entrada'  => 'required|date',
        'preco_custo'   => 'required|numeric|min:0',
        'stock_minimo'  => 'required|integer|min:10'
        ]);

        $stock->update($validated);

        return redirect()->route('stocks.index')
            ->with('success', 'Lote atualizado com sucesso!');
    }

    /**
     * Remove um lote (útil se foi registado por erro ou está estragado).
     */
    public function destroy(Stock $stock)
    {
        $stock->delete();

        return redirect()->route('stocks.index')
            ->with('success', 'Lote removido do sistema.');
    }
}