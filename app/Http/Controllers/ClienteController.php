<?php

namespace App\Http\Controllers;

use App\Models\Cliente;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClienteController extends Controller
{
    /**
     * Lista todos os clientes por ordem alfabética.
     */
    public function index()
    {
        return Inertia::render('clientes/index', [
            'clientes' => Cliente::orderBy('nome')->get()
        ]);
    }

    /**
     * Formulário para novo cliente.
     */
    public function create()
    {
        return Inertia::render('clientes/create');
    }

    /**
     * Guarda o cliente (lembrando que telefone/email podem ser nulos).
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nome'     => 'required|string|max:255',
            'telefone' => 'nullable|string|max:20',
            'email'    => 'nullable|email|max:255',
        ]);

        Cliente::create($validated);

        return redirect()->route('clientes.index')
            ->with('success', 'Cliente registado com sucesso!');
    }

    /**
     * Abre formulário de edição.
     */
    public function edit(Cliente $cliente)
    {
        return Inertia::render('clientes/edit', [
            'cliente' => $cliente
        ]);
    }

    /**
     * Atualiza os dados do cliente.
     */
    public function update(Request $request, Cliente $cliente)
    {
        $validated = $request->validate([
            'nome'     => 'required|string|max:255',
            'telefone' => 'nullable|string|max:20',
            'email'    => 'nullable|email|max:255',
        ]);

        $cliente->update($validated);

        return redirect()->route('clientes.index')
            ->with('success', 'Dados do cliente atualizados!');
    }

    /**
     * Remove o cliente.
     */
    public function destroy(Cliente $cliente)
    {
        // Nota: Como usamos nullOnDelete na migration de vendas,
        // o histórico de vendas não será apagado.
        $cliente->delete();

        return redirect()->route('clientes.index')
            ->with('success', 'Cliente removido com sucesso!');
    }
}