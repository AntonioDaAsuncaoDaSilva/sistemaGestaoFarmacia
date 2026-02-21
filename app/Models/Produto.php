<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Produto extends Model
{
    use HasFactory;


    protected $table = 'produtos';

    protected $fillable = [
        'categoria_id',
        'nome',
        'codigo_barras',
        'medicamento_controlado',
        'descricao',
        'preco_venda',
    ];

    
    public function categoria()
    {
        return $this->belongsTo(Categoria::class);
    }


    public function stocks()
    {
        return $this->hasMany(Stock::class);
    }

    public function quantidadeTotal()
    {
        return $this->stocks()->sum('quantidade');
    }
}