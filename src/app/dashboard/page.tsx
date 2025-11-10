
'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  ArrowRight,
  ChefHat,
  Leaf,
  Refrigerator,
  Sparkles,
  Target,
} from 'lucide-react';
import { AppLayout } from '@/components/app-layout';
import { PageHeader } from '@/components/page-header';
import { useAuth } from '@/lib/auth';

export default function DashboardPage() {
    const { user } = useAuth();

    if (!user) return null;

  const navItems = [
    {
      title: 'Escanear Geladeira',
      description: 'Identifique seus alimentos e atualize seu inventário.',
      href: '/inventory',
      icon: Refrigerator,
    },
    {
      title: 'Ver Receitas',
      description: 'Descubra pratos com os ingredientes que você tem.',
      href: '/recipes',
      icon: ChefHat,
    },
    {
      title: 'Minhas Metas',
      description: 'Defina e acompanhe seus objetivos nutricionais.',
      href: '/goals',
      icon: Target,
    },
  ];

  return (
    <AppLayout>
      <PageHeader
        title={`Bem-vindo(a) de volta, ${user.name.split(' ')[0]}!`}
        description="Aqui está um resumo da sua jornada saudável."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Alimentos Salvos</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{user.savedStats.foodSavedKg} kg</div>
            <p className="text-xs text-muted-foreground">de comida não desperdiçada</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Dias Sustentáveis</CardTitle>
            <Sparkles className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{user.savedStats.sustainableDays} dias</div>
            <p className="text-xs text-muted-foreground">de alimentação consciente</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Receitas Geradas</CardTitle>
            <ChefHat className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{user.savedStats.recipesGenerated}</div>
            <p className="text-xs text-muted-foreground">pratos criativos descobertos</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Alimentos no Radar</CardTitle>
            <Refrigerator className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{user.savedStats.foodsRecognized}</div>
            <p className="text-xs text-muted-foreground">itens já identificados</p>
          </CardContent>
        </Card>
      </div>
      <div className="mt-8">
        <h2 className="text-2xl font-bold font-headline tracking-tight mb-4">O que vamos fazer hoje?</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {navItems.map((item) => (
            <Link href={item.href} key={item.href} className="group">
              <Card className="h-full hover:border-primary transition-colors">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="p-3 bg-secondary inline-block rounded-full mb-4">
                                <item.icon className="h-6 w-6 text-primary" />
                            </div>
                            <CardTitle className="font-headline">{item.title}</CardTitle>
                            <CardDescription className="mt-1">{item.description}</CardDescription>
                        </div>
                        <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
