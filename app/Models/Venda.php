<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Venda extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'cliente_id',
        'data_venda',
        'total',
    ];

    /**
     * Relacionamento: A venda pertence a um utilizador (vendedor)
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Relacionamento: A venda pode pertencer a um cliente
     */
    public function cliente(): BelongsTo
    {
        return $this->belongsTo(Cliente::class);
    }

    /**
     * Relacionamento: Uma venda tem muitos itens
     */
    public function itensVenda(): HasMany
    {
        return $this->hasMany(ItensVenda::class);
    }
}