
'use client';

import { useState, useTransition } from 'react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';
import { suggestMealsAction, updateUserGoals } from '@/lib/actions';
import type { Meal } from '@/lib/types';
import { Flame, Loader2, Sparkles, UtensilsCrossed } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const goalsFormSchema = z.object({
  goal: z.enum(['emagrecer', 'manter peso', 'ganhar massa'], {
    required_error: 'Por favor, selecione um objetivo.',
  }),
  caloriesTarget: z.coerce
    .number({ invalid_type_error: 'Deve ser um número' })
    .min(1000, 'O alvo de calorias deve ser no mínimo 1000.')
    .max(10000, 'O alvo de calorias deve ser no máximo 10000.'),
});

type GoalsFormValues = z.infer<typeof goalsFormSchema>;

export default function GoalsPage() {
  const { user, updateUser } = useAuth();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [isSuggesting, startSuggestionTransition] = useTransition();
  const [suggestedMeals, setSuggestedMeals] = useState<Meal[]>([]);
  
  const form = useForm<GoalsFormValues>({
    resolver: zodResolver(goalsFormSchema),
    defaultValues: {
      goal: user?.goal || 'manter peso',
      caloriesTarget: user?.caloriesTarget || 2000,
    },
  });

  function onSubmit(data: GoalsFormValues) {
    startTransition(async () => {
      const result = await updateUserGoals(data);
      if (result.success) {
        updateUser(data);
        toast({
          title: 'Sucesso!',
          description: 'Suas metas nutricionais foram atualizadas.',
        });
      } else {
        toast({
          title: 'Erro',
          description: 'Não foi possível atualizar suas metas.',
          variant: 'destructive',
        });
      }
    });
  }

  function handleSuggestMeals() {
    startSuggestionTransition(async () => {
      if (!user) return;
      const result = await suggestMealsAction({
        goal: user.goal || 'manter peso',
        caloriesTarget: user.caloriesTarget || 2000,
        inventory: user.inventory,
      });

      if (result.success && result.data?.suggestedMeals) {
        setSuggestedMeals(result.data.suggestedMeals);
        toast({
          title: 'Refeições Sugeridas!',
          description: 'Aqui estão algumas ideias para seu dia.',
        });
      } else {
        toast({
          title: 'Erro',
          description: result.error || 'Não foi possível sugerir refeições.',
          variant: 'destructive',
        });
      }
    });
  }

  return (
    <AppLayout>
      <PageHeader
        title="Minhas Metas"
        description="Defina seus objetivos para receber sugestões personalizadas."
      />
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <Card>
                <CardHeader>
                  <CardTitle>Metas Nutricionais</CardTitle>
                  <CardDescription>
                    Ajuste seu objetivo e alvo diário de calorias.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="goal"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Objetivo Principal</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione seu objetivo" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="emagrecer">Emagrecer</SelectItem>
                            <SelectItem value="manter peso">Manter Peso</SelectItem>
                            <SelectItem value="ganhar massa">Ganhar Massa Muscular</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="caloriesTarget"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Alvo de Calorias Diário (kcal)</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="Ex: 2200" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
                <CardFooter>
                  <Button type="submit" disabled={isPending}>
                    {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Salvar Metas
                  </Button>
                </CardFooter>
              </Card>
            </form>
          </Form>
        </div>
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <div className='flex justify-between items-start'>
                        <div>
                            <CardTitle>Sugestões do Dia</CardTitle>
                            <CardDescription>
                            Refeições geradas por IA com base em suas metas e inventário.
                            </CardDescription>
                        </div>
                        <Button onClick={handleSuggestMeals} disabled={isSuggesting}>
                            {isSuggesting ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <Sparkles className="mr-2 h-4 w-4" />
                            )}
                            Sugerir Refeições
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    {isSuggesting && (
                        <div className="flex items-center justify-center h-40">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    )}
                    {!isSuggesting && suggestedMeals.length === 0 && (
                        <div className="flex flex-col items-center justify-center h-40 text-center text-muted-foreground border-2 border-dashed rounded-lg">
                            <UtensilsCrossed className="h-8 w-8 mb-2" />
                            <p>Clique em "Sugerir Refeições" para começar.</p>
                            <p className="text-xs">A IA usará seus alimentos para criar um plano.</p>
                        </div>
                    )}
                    {!isSuggesting && suggestedMeals.length > 0 && (
                        <div className='space-y-6'>
                            {suggestedMeals.map((meal, index) => (
                                <div key={index}>
                                    <h3 className='font-semibold font-headline mb-2'>{meal.name}</h3>
                                    <p className='text-sm text-muted-foreground mb-3'>
                                        <span className='font-medium text-foreground'>Ingredientes:</span> {meal.ingredients.join(', ')}
                                    </p>
                                    <div className='flex flex-wrap gap-4 text-sm'>
                                        <div className='flex items-center gap-1.5'>
                                            <Flame className='h-4 w-4 text-orange-500' />
                                            <div>
                                                <div className='font-semibold'>{meal.calories}</div>
                                                <div className='text-xs text-muted-foreground'>kcal</div>
                                            </div>
                                        </div>
                                         <div className='flex items-center gap-1.5'>
                                            <div className='h-4 w-4 bg-green-500 rounded-sm' />
                                            <div>
                                                <div className='font-semibold'>{meal.protein}g</div>
                                                <div className='text-xs text-muted-foreground'>Proteína</div>
                                            </div>
                                        </div>
                                         <div className='flex items-center gap-1.5'>
                                            <div className='h-4 w-4 bg-yellow-500 rounded-sm' />
                                            <div>
                                                <div className='font-semibold'>{meal.carbs}g</div>
                                                <div className='text-xs text-muted-foreground'>Carbs</div>
                                            </div>
                                        </div>
                                         <div className='flex items-center gap-1.5'>
                                            <div className='h-4 w-4 bg-red-500 rounded-sm' />
                                            <div>
                                                <div className='font-semibold'>{meal.fat}g</div>
                                                <div className='text-xs text-muted-foreground'>Gordura</div>
                                            </div>
                                        </div>
                                    </div>
                                    {index < suggestedMeals.length - 1 && <Separator className='mt-6' />}
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
                 <CardFooter className='flex justify-between items-center text-sm text-muted-foreground'>
                    <Badge variant="outline">Recurso Premium (Mock)</Badge>
                    <p>Total de calorias: {suggestedMeals.reduce((acc, meal) => acc + meal.calories, 0)} kcal</p>
                </CardFooter>
            </Card>
        </div>
      </div>
    </AppLayout>
  );
}
