
'use client';

import { useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { AppLayout } from '@/components/app-layout';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { useAuth } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';
import { updateUserProfile } from '@/lib/actions';
import { Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


const profileFormSchema = z.object({
  name: z.string().min(2, 'O nome deve ter pelo menos 2 caracteres.'),
  email: z.string().email('Email inválido.'),
  age: z.coerce.number().min(1, 'Idade inválida.').optional(),
  height: z.coerce.number().min(1, 'Altura inválida em cm.').optional(),
  weight: z.coerce.number().min(1, 'Peso inválido em kg.').optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      age: user?.age || undefined,
      height: user?.height || undefined,
      weight: user?.weight || undefined,
    },
  });

  function onSubmit(data: ProfileFormValues) {
    startTransition(async () => {
      const result = await updateUserProfile(data);
      if (result.success) {
        updateUser(data);
        toast({
          title: 'Sucesso!',
          description: 'Seu perfil foi atualizado.',
        });
      } else {
        toast({
            title: 'Erro',
            description: 'Não foi possível atualizar seu perfil.',
            variant: 'destructive',
        });
      }
    });
  }
  
  if (!user) return null;
  const initials = user.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U';

  return (
    <AppLayout>
      <PageHeader
        title="Meu Perfil"
        description="Gerencie suas informações pessoais."
      />
      <div className="max-w-2xl mx-auto">
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <Card>
                    <CardHeader>
                        <div className='flex items-center gap-4'>
                             <Avatar className="h-16 w-16">
                                <AvatarImage src={`https://avatar.vercel.sh/${user.email}.png`} alt={user.name} />
                                <AvatarFallback className="text-2xl">{initials}</AvatarFallback>
                            </Avatar>
                            <div>
                                <CardTitle>Informações Pessoais</CardTitle>
                                <CardDescription>Mantenha seus dados atualizados.</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Nome Completo</FormLabel>
                                <FormControl>
                                <Input placeholder="Seu nome" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                <Input placeholder="seu@email.com" {...field} disabled />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <div className="grid grid-cols-3 gap-4">
                            <FormField
                                control={form.control}
                                name="age"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Idade</FormLabel>
                                    <FormControl>
                                    <Input type="number" placeholder="30" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="height"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Altura (cm)</FormLabel>
                                    <FormControl>
                                    <Input type="number" placeholder="180" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="weight"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Peso (kg)</FormLabel>
                                    <FormControl>
                                    <Input type="number" placeholder="75" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" disabled={isPending}>
                            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Salvar Alterações
                        </Button>
                    </CardFooter>
                </Card>
            </form>
        </Form>
      </div>
    </AppLayout>
  );
}
