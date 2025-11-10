
'use client';

import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { NutriScanIcon } from '@/components/icons';
import { useAuth } from '@/lib/auth';
import { mockUser } from '@/lib/data';

const loginSchema = z.object({
    email: z.string().email('Email inválido.'),
    password: z.string().min(1, 'Senha é obrigatória.'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
    const auth = useAuth();
    const form = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: '', password: '' },
    });
    
    // Mock login function
    const onSubmit = (data: LoginFormValues) => {
        console.log('Login attempt with:', data);
        auth.login(mockUser);
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-muted/40">
            <Card className="mx-auto max-w-sm w-full">
                <CardHeader className="text-center">
                    <Link href="/" className="flex justify-center items-center gap-2 mb-4">
                        <NutriScanIcon className="h-8 w-8 text-primary" />
                        <span className="text-2xl font-headline font-semibold text-foreground">NutriScan</span>
                    </Link>
                    <CardTitle className="text-2xl font-headline">Login</CardTitle>
                    <CardDescription>
                        Entre na sua conta para continuar
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <Button variant="outline" className="w-full">
                                Entrar com Google
                            </Button>
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-background px-2 text-muted-foreground">
                                    Ou continue com
                                    </span>
                                </div>
                            </div>
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input placeholder="seu@email.com" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <div className="flex items-center">
                                            <FormLabel>Senha</FormLabel>
                                            <Link href="#" className="ml-auto inline-block text-sm underline">
                                                Esqueceu sua senha?
                                            </Link>
                                        </div>
                                        <FormControl>
                                            <Input type="password" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" className="w-full">
                                Entrar
                            </Button>
                        </form>
                    </Form>
                    <div className="mt-4 text-center text-sm">
                        Não tem uma conta?{' '}
                        <Link href="/register" className="underline">
                            Cadastre-se
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
