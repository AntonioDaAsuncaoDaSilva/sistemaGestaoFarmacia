<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Fatura #{{ $venda->id }}</title>
    <style>
        body { font-family: sans-serif; font-size: 12px; }
        .header { text-align: center; margin-bottom: 30px; }
        .details { margin-bottom: 20px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { bg-color: #f2f2f2; }
        .total { text-align: right; margin-top: 20px; font-size: 16px; font-weight: bold; }
    </style>
</head>
<body>
    <div class="header">
        <h1>RECIBO DE VENDA</h1>
        <p>Data: {{ $venda->created_at->format('d/m/Y H:i') }}</p>
    </div>

    <div class="details">
        <p><strong>Venda #:</strong> {{ $venda->id }}</p>
        <p><strong>Cliente:</strong> {{ $venda->cliente->nome ?? 'Consumidor Final' }}</p>
        <p><strong>Vendedor:</strong> {{ $venda->user->name }}</p>
    </div>

    <table>
        <thead>
            <tr>
                <th>Produto</th>
                <th>Lote</th>
                <th>Qtd</th>
                <th>Preço Unit.</th>
                <th>Subtotal</th>
            </tr>
        </thead>
        <tbody>
            @foreach($venda->itensVenda as $item)
            <tr>
                <td>{{ $item->stock->produto->nome }}</td>
                <td>{{ $item->stock->numero_lote }}</td>
                <td>{{ $item->quantidade }}</td>
                <td>{{ number_format($item->preco_unitario, 2) }} KZ</td>
                <td>{{ number_format($item->quantidade * $item->preco_unitario, 2) }} KZ</td>
            </tr>
            @endforeach
        </tbody>
    </table>

    <div class="total">
        TOTAL: {{ number_format($venda->total, 2) }} KZ
    </div>
</body>
</html>