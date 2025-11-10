
'use client';

import { useState, useTransition, useRef } from 'react';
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
import { Input } from '@/components/ui/input';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';
import { Camera, Loader2, Plus, Sparkles, Trash2, X } from 'lucide-react';
import { mockedScanResult } from '@/lib/data';
import { updateUserInventory } from '@/lib/actions';

export default function InventoryPage() {
  const { user, updateUser } = useAuth();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [isScanning, setIsScanning] = useState(false);
  const [newItem, setNewItem] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!user) return null;

  const handleUpdateInventory = (newInventory: string[]) => {
    startTransition(async () => {
        updateUser({ inventory: newInventory }); // Optimistic update
        const result = await updateUserInventory(newInventory);
        if (result.success) {
            toast({
                title: 'Inventário Atualizado!',
                description: 'Sua lista de alimentos foi salva.',
            });
        } else {
            updateUser({ inventory: user.inventory }); // Revert on failure
            toast({
                title: 'Erro',
                description: 'Não foi possível salvar o inventário.',
                variant: 'destructive',
            });
        }
    });
  }

  const handleAddItem = () => {
    if (newItem && !user.inventory.includes(newItem.toLowerCase())) {
      const newInventory = [...user.inventory, newItem.toLowerCase()];
      handleUpdateInventory(newInventory);
      setNewItem('');
    }
  };

  const handleRemoveItem = (itemToRemove: string) => {
    const newInventory = user.inventory.filter(item => item !== itemToRemove);
    handleUpdateInventory(newInventory);
  };
  
  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
        const newItems = mockedScanResult.filter(item => !user.inventory.includes(item));
        if (newItems.length > 0) {
            const newInventory = [...user.inventory, ...newItems];
            handleUpdateInventory(newInventory);
        }
        setIsScanning(false);
        toast({
            title: "Escaneamento concluído!",
            description: `${newItems.length} novos itens adicionados ao seu inventário.`
        })
    }, 2000);
  }

  return (
    <AppLayout>
      <PageHeader
        title="Meu Inventário"
        description="Gerencie os alimentos que você tem em casa."
      />
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
            <Card className='sticky top-24'>
                <CardHeader>
                    <CardTitle>Escanear Geladeira (Mock)</CardTitle>
                    <CardDescription>
                        Simule um escaneamento por IA para adicionar itens automaticamente.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <input type="file" ref={fileInputRef} className="hidden" accept="image/*" />
                    <Button onClick={() => fileInputRef.current?.click()} className='w-full' size="lg" disabled={isScanning}>
                        <Camera className="mr-2 h-5 w-5" />
                        Tirar Foto da Geladeira
                    </Button>
                    <Button onClick={handleScan} className='w-full mt-4' size="lg" disabled={isScanning}>
                        {isScanning ? (
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        ) : (
                            <Sparkles className="mr-2 h-5 w-5" />
                        )}
                        Escanear Itens
                    </Button>
                </CardContent>
                <CardFooter>
                    <p className='text-xs text-muted-foreground'>
                        Esta é uma simulação. Uma lista pré-definida de itens será adicionada.
                    </p>
                </CardFooter>
            </Card>
        </div>
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Itens na Despensa</CardTitle>
                    <CardDescription>Adicione ou remova itens manualmente.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex gap-2 mb-4">
                        <Input 
                            placeholder="Ex: Arroz integral" 
                            value={newItem}
                            onChange={(e) => setNewItem(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAddItem()}
                        />
                        <Button onClick={handleAddItem}>
                            <Plus className="h-4 w-4" />
                            <span className="sr-only">Adicionar</span>
                        </Button>
                    </div>

                    {user.inventory.length > 0 ? (
                        <ul className="space-y-2">
                            {user.inventory.map((item) => (
                                <li key={item} className="flex items-center justify-between bg-muted p-3 rounded-lg">
                                    <span className="capitalize">{item}</span>
                                    <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(item)} className='h-8 w-8' disabled={isPending}>
                                        <Trash2 className="h-4 w-4 text-muted-foreground" />
                                    </Button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-center text-muted-foreground py-8 border-2 border-dashed rounded-lg">
                            <p>Seu inventário está vazio.</p>
                            <p className='text-sm'>Adicione itens para começar.</p>
                        </div>
                    )}
                </CardContent>
                {isPending && 
                    <CardFooter>
                        <p className='text-sm text-muted-foreground flex items-center gap-2'>
                            <Loader2 className='h-4 w-4 animate-spin'/> Salvando alterações...
                        </p>
                    </CardFooter>
                }
            </Card>
        </div>
      </div>
    </AppLayout>
  );
}
