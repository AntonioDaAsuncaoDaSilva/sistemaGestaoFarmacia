import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronLeft, UserPlus, Phone, Mail, Save } from 'lucide-react';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Clientes', href: '/clientes' },
    { title: 'Novo Cliente', href: '/clientes/create' },
];

export default function Create() {
    // Formulário começa vazio
    const { data, setData, post, processing, errors } = useForm({
        nome: '',
        telefone: '',
        email: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/clientes');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Novo Cliente" />

            <div className="flex h-full flex-1 flex-col p-4 md:p-8 text-left">
                {/* Header */}
                <div className="mb-8 flex items-center justify-between border-b pb-6">
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <UserPlus className="h-6 w-6" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-foreground">Novo Cliente</h1>
                            <p className="text-sm text-muted-foreground">
                                Registe os dados básicos para o histórico de vendas.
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
                                    Nome do Cliente <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    id="nome"
                                    placeholder="Nome completo do cliente"
                                    value={data.nome}
                                    onChange={(e) => setData('nome', e.target.value)}
                                    className={`h-11 rounded-lg ${errors.nome ? 'border-destructive ring-destructive/20' : ''}`}
                                    autoFocus
                                />
                                {errors.nome && <p className="text-sm font-medium text-destructive">{errors.nome}</p>}
                            </div>

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 text-left">
                                {/* Telefone */}
                                <div className="space-y-2">
                                    <Label htmlFor="telefone" className="flex items-center gap-2">
                                        <Phone className="h-4 w-4 text-muted-foreground" /> Telefone
                                    </Label>
                                    <Input
                                        id="telefone"
                                        type="tel"
                                        placeholder="Ex: 923 000 000"
                                        value={data.telefone}
                                        onChange={(e) => setData('telefone', e.target.value)}
                                        className="h-11 rounded-lg"
                                    />
                                    {errors.telefone && <p className="text-sm font-medium text-destructive">{errors.telefone}</p>}
                                </div>

                                {/* Email */}
                                <div className="space-y-2 text-left">
                                    <Label htmlFor="email" className="flex items-center gap-2">
                                        <Mail className="h-4 w-4 text-muted-foreground" /> E-mail
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="exemplo@gmail.com"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="h-11 rounded-lg"
                                    />
                                    {errors.email && <p className="text-sm font-medium text-destructive">{errors.email}</p>}
                                </div>
                            </div>

                            {/* Alerta de campo obrigatório */}
                            <p className="text-[11px] text-muted-foreground italic">
                                * Campos de preenchimento obrigatório para o registo.
                            </p>

                            {/* Botões de Ação */}
                            <div className="flex items-center justify-end gap-3 border-t pt-6">
                                <Button 
                                    type="submit" 
                                    disabled={processing} 
                                    className="h-11 w-full md:w-auto rounded-full px-10 shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
                                >
                                    <Save className="mr-2 h-4 w-4" />
                                    {processing ? 'A guardar...' : 'Registar Cliente'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}