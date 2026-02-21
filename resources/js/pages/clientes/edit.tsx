import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronLeft, Save, User, Phone, Mail } from 'lucide-react';
import type { BreadcrumbItem } from '@/types';

interface Cliente {
    id: number;
    nome: string;
    telefone: string | null;
    email: string | null;
}

interface EditProps {
    cliente: Cliente;
}

export default function Edit({ cliente }: EditProps) {
    // Inicializamos o formulário com os dados existentes
    const { data, setData, put, processing, errors } = useForm({
        nome: cliente.nome || '',
        telefone: cliente.telefone || '',
        email: cliente.email || '',
    });

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Clientes', href: '/clientes' },
        { title: 'Editar Cliente', href: `/clientes/${cliente.id}/edit` },
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/clientes/${cliente.id}`);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Editar Cliente: ${cliente.nome}`} />

            <div className="flex h-full flex-1 flex-col p-4 md:p-8">
                {/* Header Dinâmico */}
                <div className="mb-8 flex items-center justify-between border-b pb-6">
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <User className="h-6 w-6" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-foreground text-left">Editar Perfil</h1>
                            <p className="text-sm text-muted-foreground text-left">
                                A atualizar informações de <span className="font-semibold text-primary">{cliente.nome}</span>
                            </p>
                        </div>
                    </div>
                    <Button variant="outline" asChild className="rounded-full">
                        <Link href="/clientes">
                            <ChevronLeft className="mr-2 h-4 w-4" /> Voltar
                        </Link>
                    </Button>
                </div>

                {/* Card de Formulário */}
                <div className="flex flex-1 items-start justify-center">
                    <div className="w-full max-w-2xl rounded-2xl border bg-card p-8 shadow-sm">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            
                            {/* Nome Completo */}
                            <div className="space-y-2">
                                <Label htmlFor="nome" className="flex items-center gap-2">
                                    <User className="h-4 w-4 text-muted-foreground" /> Nome Completo
                                </Label>
                                <Input
                                    id="nome"
                                    placeholder="Ex: João Silva"
                                    value={data.nome}
                                    onChange={(e) => setData('nome', e.target.value)}
                                    className={`h-11 rounded-lg ${errors.nome ? 'border-destructive ring-destructive/20' : ''}`}
                                />
                                {errors.nome && <p className="text-sm font-medium text-destructive">{errors.nome}</p>}
                            </div>

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                {/* Telefone */}
                                <div className="space-y-2">
                                    <Label htmlFor="telefone" className="flex items-center gap-2">
                                        <Phone className="h-4 w-4 text-muted-foreground" /> Telefone
                                    </Label>
                                    <Input
                                        id="telefone"
                                        type="tel"
                                        placeholder="+244 000 000 000"
                                        value={data.telefone}
                                        onChange={(e) => setData('telefone', e.target.value)}
                                        className="h-11 rounded-lg"
                                    />
                                    {errors.telefone && <p className="text-sm font-medium text-destructive">{errors.telefone}</p>}
                                </div>

                                {/* Email */}
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="flex items-center gap-2">
                                        <Mail className="h-4 w-4 text-muted-foreground" /> E-mail
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="cliente@email.com"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="h-11 rounded-lg"
                                    />
                                    {errors.email && <p className="text-sm font-medium text-destructive">{errors.email}</p>}
                                </div>
                            </div>

                            {/* Info Box */}
                            <div className="rounded-lg bg-muted/30 p-4">
                                <p className="text-xs text-muted-foreground text-center">
                                    Dica: Manter os dados de contacto atualizados facilita o envio de avisos sobre levantamento de receitas ou promoções.
                                </p>
                            </div>

                            {/* Botões de Ação */}
                            <div className="flex items-center justify-end gap-3 border-t pt-6">
                                <Button 
                                    type="button" 
                                    variant="ghost" 
                                    asChild 
                                    className="rounded-full"
                                >
                                    <Link href="/clientes">Cancelar</Link>
                                </Button>
                                <Button 
                                    type="submit" 
                                    disabled={processing} 
                                    className="h-11 rounded-full px-8 shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
                                >
                                    <Save className="mr-2 h-4 w-4" />
                                    {processing ? 'A guardar...' : 'Confirmar Alterações'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}