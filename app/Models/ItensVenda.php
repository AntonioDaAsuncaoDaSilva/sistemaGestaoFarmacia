<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class ItensVenda extends Model
{
    use HasFactory;
    
    protected $table = 'itens_venda';

    protected $fillable = [
        'venda_id',
        'stock_id',
        'quantidade',
        'preco_unitario',
    ];
    
    public function venda()
    {
        return $this->belongsTo(Venda::class);
    }
    
    // Sugestão: Mudar o nome de 'produto' para 'stock' 
    // para ser fiel ao que o método realmente retorna.
    public function stock()
    {
        return $this->belongsTo(Stock::class, 'stock_id');
    }

    /**
     * Atalho para chegar ao Produto real (Nome, categoria, etc.)
     * através do Stock (Lote).
     */
    public function produto()
    {
        return $this->hasOneThrough(
            Produto::class, 
            Stock::class, 
            'id',          // Chave local em stocks
            'id',          // Chave local em produtos
            'stock_id',    // Chave estrangeira em itens_venda
            'produto_id'   // Chave estrangeira em stocks
        );
    }
}