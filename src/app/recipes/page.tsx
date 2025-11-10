
'use client';

import { useState, useTransition } from 'react';
import Image from 'next/image';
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';
import { generateRecipesAction } from '@/lib/actions';
import type { Recipe } from '@/lib/types';
import { ChefHat, Flame, Loader2, Sparkles } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';

export default function RecipesPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  const handleGenerateRecipes = () => {
    if (!user || user.inventory.length === 0) {
      toast({
        title: 'Inventário Vazio',
        description: 'Adicione itens ao seu inventário para gerar receitas.',
        variant: 'destructive',
      });
      return;
    }

    startTransition(async () => {
      const result = await generateRecipesAction({ inventory: user.inventory });
      if (result.success && result.data?.recipes) {
        const recipesWithImages = result.data.recipes.map((recipe, index) => ({
            ...recipe,
            image: {
                url: PlaceHolderImages[index % PlaceHolderImages.length]?.imageUrl || '',
                hint: PlaceHolderImages[index % PlaceHolderImages.length]?.imageHint || 'food image'
            }
        }));
        setRecipes(recipesWithImages);
        toast({
          title: 'Receitas Geradas!',
          description: 'Bom apetite!',
        });
      } else {
        toast({
          title: 'Erro',
          description: result.error || 'Não foi possível gerar receitas.',
          variant: 'destructive',
        });
      }
    });
  };

  return (
    <AppLayout>
      <PageHeader
        title="Gerador de Receitas"
        description="Crie pratos incríveis com os ingredientes que você já tem."
      >
        <Button onClick={handleGenerateRecipes} disabled={isPending} size="lg">
          {isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Gerar Novas Receitas
        </Button>
      </PageHeader>
      
      {isPending && (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      )}

      {!isPending && recipes.length === 0 && (
        <div className="flex flex-col items-center justify-center h-64 text-center text-muted-foreground border-2 border-dashed rounded-lg">
            <ChefHat className="h-12 w-12 mb-4" />
            <h3 className="text-xl font-semibold">Sua tela de receitas está vazia</h3>
            <p>Clique em "Gerar Novas Receitas" para que a nossa IA crie pratos para você.</p>
        </div>
      )}

      {!isPending && recipes.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <Card className="overflow-hidden cursor-pointer hover:shadow-lg hover:border-primary transition-all">
                  {recipe.image && (
                    <div className="relative aspect-video">
                        <Image
                        src={recipe.image.url}
                        alt={recipe.name}
                        fill
                        className="object-cover"
                        data-ai-hint={recipe.image.hint}
                        />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="font-headline">{recipe.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Flame className='h-4 w-4 text-orange-500' />
                        <span>{recipe.calories} kcal</span>
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="font-headline text-2xl">{recipe.name}</DialogTitle>
                  <DialogDescription>
                    Uma receita deliciosa e nutritiva gerada especialmente para você.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-6 py-4">
                  {recipe.image && (
                    <div className="relative aspect-video rounded-lg overflow-hidden">
                        <Image
                        src={recipe.image.url}
                        alt={recipe.name}
                        fill
                        className="object-cover"
                        data-ai-hint={recipe.image.hint}
                        />
                    </div>
                  )}
                  <div className='flex flex-wrap gap-x-6 gap-y-2 text-sm'>
                        <div className='font-semibold'>Nutrientes:</div>
                        <div className='flex items-center gap-1.5'>
                            <Flame className='h-4 w-4 text-orange-500' /> {recipe.calories} kcal
                        </div>
                        <div className='flex items-center gap-1.5'>
                            <div className='h-3 w-3 bg-green-500 rounded-sm' /> {recipe.protein}g Proteína
                        </div>
                        <div className='flex items-center gap-1.5'>
                            <div className='h-3 w-3 bg-yellow-500 rounded-sm' /> {recipe.carbs}g Carboidratos
                        </div>
                        <div className='flex items-center gap-1.5'>
                            <div className='h-3 w-3 bg-red-500 rounded-sm' /> {recipe.fat}g Gordura
                        </div>
                  </div>
                  <Separator />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-1">
                      <h3 className="font-semibold font-headline mb-2">Ingredientes</h3>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        {recipe.ingredients.map((ing, i) => (
                          <li key={i} className="capitalize">{ing}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="md:col-span-2">
                       <h3 className="font-semibold font-headline mb-2">Modo de Preparo</h3>
                       <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap">
                        {recipe.steps}
                       </div>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      )}
    </AppLayout>
  );
}
