'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { NutriScanIcon } from '@/components/icons';
import { ArrowRight, ChefHat, Leaf, Refrigerator, Target } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-fridge');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <NutriScanIcon className="h-8 w-8 text-primary" />
          <span className="text-xl font-headline font-semibold text-foreground">NutriScan</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Entrar</Link>
          </Button>
          <Button asChild>
            <Link href="/register">
              Começar Agora <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </nav>
      </header>

      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-foreground">
              Sua Geladeira Inteligente,
              <br />
              <span className="text-primary">Sua Vida Saudável</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Transforme o que você tem em pratos incríveis. Reduza o desperdício, coma melhor e atinja suas metas com a ajuda da nossa IA.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/register">
                  Crie sua conta grátis <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {heroImage && (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="relative aspect-[16/9] md:aspect-[2/1] lg:aspect-[3/1] rounded-2xl overflow-hidden shadow-2xl">
                    <Image
                        src={heroImage.imageUrl}
                        alt={heroImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={heroImage.imageHint}
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                 </div>
            </div>
        )}

        <section id="features" className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Como o NutriScan funciona?</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Três passos simples para uma alimentação mais consciente e saudável.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="p-4 bg-secondary inline-block rounded-full mb-4">
                  <Refrigerator className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-headline font-semibold">1. Escaneie e Organize</h3>
                <p className="mt-2 text-muted-foreground">
                  Use nossa IA para criar um inventário digital da sua geladeira. Adicione ou remova itens com facilidade.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="p-4 bg-secondary inline-block rounded-full mb-4">
                  <ChefHat className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-headline font-semibold">2. Receba Receitas</h3>
                <p className="mt-2 text-muted-foreground">
                  Nossa IA gera receitas deliciosas e criativas com base no que você já tem em casa.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="p-4 bg-secondary inline-block rounded-full mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-headline font-semibold">3. Atinja Suas Metas</h3>
                <p className="mt-2 text-muted-foreground">
                  Defina seus objetivos e receba sugestões de refeições para um plano alimentar personalizado.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} NutriScan. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
