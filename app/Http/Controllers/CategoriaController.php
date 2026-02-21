<?php

namespace App\Http\Controllers;

use App\Models\Categoria;
use Illuminate\Http\Request;
use Inertia\Inertia; // Importação necessária para o Inertia

class CategoriaController extends Controller
{
    /**
     * Exibe a lista de categorias.
     */
    public function index()
    {
        $categorias = Categoria::all();
        
        // Renderiza resources/js/pages/categoria/index.tsx
        return Inertia::render('categoria/index', [
            'categorias' => $categorias
        ]);
    }

    /**
     * Mostra o formulário para criar uma nova categoria.
     */
    public function create()
    {
        // Renderiza resources/js/pages/categoria/create.tsx
        return Inertia::render('categoria/create');
    }

    /**
     * Salva uma nova categoria no banco de dados.
     */
    public function store(Request $request)
    {
        $request->validate([
            'nome' => 'required|unique:categorias|max:255',
            'descricao' => 'nullable|string',
        ]);

        Categoria::create($request->all());

        // O redirect continua igual, o Inertia lida com isso automaticamente
        return redirect()->route('categorias.index')
                         ->with('success', 'Categoria criada com sucesso!');
    }

    /**
     * Exibe uma categoria específica.
     */
    public function show(Categoria $categoria)
    {
        $categoria->load('produtos');
        
        return Inertia::render('categoria/show', [
            'categoria' => $categoria
        ]);
    }

    /**
     * Mostra o formulário para editar uma categoria.
     */
    public function edit(Categoria $categoria)
    {
        return Inertia::render('categoria/edit', [
            'categoria' => $categoria
        ]);
    }

    /**
     * Atualiza a categoria no banco de dados.
     */
    public function update(Request $request, Categoria $categoria)
    {
        $request->validate([
            'nome' => 'required|max:255|unique:categorias,nome,' . $categoria->id,
            'descricao' => 'nullable|string',
        ]);

        $categoria->update($request->all());

        return redirect()->route('categorias.index')
                         ->with('success', 'Categoria atualizada com sucesso!');
    }

    /**
     * Remove uma categoria do banco de dados.
     */
    public function destroy(Categoria $categoria)
    {
        if ($categoria->produtos()->count() > 0) {
            return redirect()->route('categorias.index')
                             ->with('error', 'Não é possível excluir uma categoria que possui produtos!');
        }

        $categoria->delete();

        return redirect()->route('categorias.index')
                         ->with('success', 'Categoria excluída com sucesso!');
    }
}