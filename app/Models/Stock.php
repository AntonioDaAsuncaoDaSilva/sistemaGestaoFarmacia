<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Stock extends Model
{
    use HasFactory;

    // Define explicitamente o nome da tabela
    protected $table = 'stocks';

    protected $fillable = [
        'produto_id',
        'numero_lote',
        'data_entrada',
        'data_validade',
        'quantidade',
        'preco_custo',
        'stock_minimo'
    ];

    /**
     * Relacionamento: O lote pertence a um produto.
     */
    public function produto()
    {
        return $this->belongsTo(Produto::class);
    }

    /**
     * Relacionamento: Um lote de stock pode estar em vários itens de venda.
     */
    public function itensVenda()
    {
        return $this->hasMany(ItensVenda::class);
    }
}
