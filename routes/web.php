<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

// Importação dos seus Controllers
use App\Http\Controllers\CategoriaController;
use App\Http\Controllers\ProdutoController;
use App\Http\Controllers\StockController;
use App\Http\Controllers\ClienteController;
use App\Http\Controllers\VendasController;
use App\Http\Controllers\DashboardController;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

// Agrupamento de rotas que exigem login
Route::middleware(['auth', 'verified'])->group(function () {
    
    // Dashboard principal
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    // Rotas da Farmácia (CRUDs completos)
    Route::resource('categorias', CategoriaController::class);
    Route::resource('produtos', ProdutoController::class);
    Route::resource('stocks', StockController::class);
    Route::resource('clientes', ClienteController::class);
    Route::resource('vendas', VendasController::class);
    Route::get('/vendas/{venda}/pdf', [VendasController::class, 'downloadPdf'])->name('vendas.pdf');
    
});

require __DIR__.'/settings.php';