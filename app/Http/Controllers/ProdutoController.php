<?php

namespace App\Http\Controllers;

use App\Models\Produto;
use App\Models\Categoria;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProdutoController extends Controller
{
    /**
     * Lista os produtos trazendo junto a categoria (Eager Loading)
     */
    public function index()
    {
        // Usamos with('categoria') para evitar o problema de N+1 consultas
        $produtos = Produto::with('categoria')->latest()->get();

        return Inertia::render('produtos/index', [
            'produtos' => $produtos
        ]);
    }

    /**
     * Abre o formulário de criação e envia as categorias para o Select
     */
    public function create()
    {
        return Inertia::render('produtos/create', [
            'categorias' => Categoria::orderBy('nome')->get(['id', 'nome'])
        ]);
    }

    /**
     * Salva o produto conforme a sua migration
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'categoria_id'           => 'required|exists:categorias,id',
            'nome'                   => 'required|string|max:255',
            'codigo_barras'          => 'required|string|unique:produtos,codigo_barras',
            'medicamento_controlado' => 'required|boolean',
            'descricao'              => 'nullable|string',
            'preco_venda'            => 'required|numeric|min:0',
        ]);

        Produto::create($validated);

        return redirect()->route('produtos.index')
            ->with('success', 'Produto registado com sucesso!');
    }

    /**
     * Abre o formulário de edição com os dados atuais
     */
    public function edit(Produto $produto)
    {
        return Inertia::render('produtos/edit', [
            'produto' => $produto,
            'categorias' => Categoria::orderBy('nome')->get(['id', 'nome'])
        ]);
    }

    /**
     * Atualiza o produto
     */
    public function update(Request $request, Produto $produto)
    {
        $validated = $request->validate([
            'categoria_id'           => 'required|exists:categorias,id',
            'nome'                   => 'required|string|max:255',
            // Validação de unique ignorando o ID do próprio produto que estamos editando
            'codigo_barras'          => 'required|string|unique:produtos,codigo_barras,' . $produto->id,
            'medicamento_controlado' => 'required|boolean',
            'descricao'              => 'nullable|string',
            'preco_venda'            => 'required|numeric|min:0',
        ]);

        $produto->update($validated);

        return redirect()->route('produtos.index')
            ->with('success', 'Produto atualizado com sucesso!');
    }

    /**
     * Remove o produto do sistema
     */
    public function destroy(Produto $produto)
    {
        $produto->delete();

        return redirect()->route('produtos.index')
            ->with('success', 'Produto removido com sucesso!');
    }
}