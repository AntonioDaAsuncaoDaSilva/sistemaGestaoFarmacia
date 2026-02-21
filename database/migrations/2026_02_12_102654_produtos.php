<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        

        // CATEGORIAS
        Schema::create('categorias', function (Blueprint $table) {
            $table->id();
            $table->string('nome')->unique();
            $table->string('descricao')->nullable();
            $table->timestamps();
        });

        // PRODUTOS
        Schema::create('produtos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('categoria_id')
                  ->constrained('categorias')
                  ->cascadeOnDelete();

            $table->string('nome');
            $table->string('codigo_barras')->unique();
            $table->boolean('medicamento_controlado')->default(false);
            $table->text('descricao')->nullable();
            $table->decimal('preco_venda', 10, 2);
            $table->timestamps();
        });

        // STOCK (LOTE)
        Schema::create('stocks', function (Blueprint $table) {
            $table->id();
            $table->foreignId('produto_id')
                  ->constrained('produtos')
                  ->cascadeOnDelete();

            $table->string('numero_lote');
            $table->date('data_entrada');
            $table->date('data_validade');
            $table->integer('quantidade');
            $table->integer('stock_minimo')->default(10);
            $table->decimal('preco_custo', 10, 2);
            $table->unique(['produto_id', 'numero_lote']);

            $table->timestamps();
        });

        // CLIENTES
        Schema::create('clientes', function (Blueprint $table) {
            $table->id();
            $table->string('nome');
            $table->string('telefone')->nullable();
            $table->string('email')->nullable();
            $table->timestamps();
        });

        // VENDAS
        Schema::create('vendas', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')
                  ->constrained('users')
                  ->cascadeOnDelete();
        
            // Alteração aqui: adicionamos nullable()
            $table->foreignId('cliente_id')
                  ->nullable() 
                  ->constrained('clientes')
                  ->nullOnDelete(); // Recomendado: se apagar o cliente, a venda não desaparece
        
            $table->date('data_venda');
            $table->decimal('total', 10, 2);
        
            $table->timestamps();
        });
        // ITENS DE VENDA
        Schema::create('itens_venda', function (Blueprint $table) {
            $table->id();
            $table->foreignId('venda_id')
                  ->constrained('vendas')
                  ->cascadeOnDelete();

            $table->foreignId('stock_id')
                  ->constrained('stocks')
                  ->cascadeOnDelete();

            $table->integer('quantidade');
            $table->decimal('preco_unitario', 10, 2);

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('itens_venda');
        Schema::dropIfExists('vendas');
        Schema::dropIfExists('clientes');
        Schema::dropIfExists('stocks');
        Schema::dropIfExists('produtos');
        Schema::dropIfExists('categorias');
        Schema::dropIfExists('users');
    }
};
