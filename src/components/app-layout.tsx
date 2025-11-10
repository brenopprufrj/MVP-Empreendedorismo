
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChefHat,
  ChevronLeft,
  ChevronRight,
  Info,
  LayoutGrid,
  Menu,
  Refrigerator,
  Target,
  User as UserIcon,
} from 'lucide-react';
import { useRequireAuth } from '@/lib/auth';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { NutriScanIcon } from '@/components/icons';
import { UserNav } from '@/components/user-nav';

const navItems = [
  { href: '/dashboard', icon: LayoutGrid, label: 'Dashboard' },
  { href: '/inventory', icon: Refrigerator, label: 'Inventário' },
  { href: '/recipes', icon: ChefHat, label: 'Receitas' },
  { href: '/goals', icon: Target, label: 'Minhas Metas' },
  { href: '/profile', icon: UserIcon, label: 'Meu Perfil' },
  { href: '/about', icon: Info, label: 'Sobre' },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useRequireAuth();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = React.useState(false);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <NutriScanIcon className="h-12 w-12 animate-pulse text-primary" />
      </div>
    );
  }
  
  const toggleSidebar = () => setIsSidebarCollapsed(!isSidebarCollapsed);

  return (
    <TooltipProvider delayDuration={0}>
      <div className="flex min-h-screen w-full bg-muted/40">
        <aside className={cn(
          "hidden md:flex flex-col bg-background border-r transition-all duration-300 ease-in-out",
          isSidebarCollapsed ? "w-20" : "w-64"
        )}>
          <div className={cn(
            "flex h-16 items-center border-b px-6",
            isSidebarCollapsed ? "justify-center" : "justify-between"
          )}>
            <Link href="/dashboard" className={cn("flex items-center gap-2 font-headline font-semibold", isSidebarCollapsed && "hidden")}>
              <NutriScanIcon className="h-7 w-7 text-primary" />
              <span>NutriScan</span>
            </Link>
             <Link href="/dashboard" className={cn("items-center gap-2 font-headline font-semibold", !isSidebarCollapsed && "hidden")}>
              <NutriScanIcon className="h-7 w-7 text-primary" />
            </Link>
            <Button variant="ghost" size="icon" className={cn("rounded-full", isSidebarCollapsed && "hidden")} onClick={toggleSidebar}>
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </div>
          <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4">
            <div className={cn("relative", isSidebarCollapsed ? "w-20 flex justify-center items-center" : "w-64")}>
                <Button variant="ghost" size="icon" className={cn("rounded-full absolute -right-4 top-0 z-10 bg-background border", !isSidebarCollapsed && "hidden")} onClick={toggleSidebar}>
                    <ChevronRight className="h-5 w-5" />
                </Button>
            </div>
            <ul className="space-y-2 px-4">
              {navItems.map((item) => (
                <li key={item.href}>
                  <NavItem item={item} isCollapsed={isSidebarCollapsed} />
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <div className="flex flex-col flex-1">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 sm:px-6">
             <Sheet>
                <SheetTrigger asChild>
                    <Button
                    variant="outline"
                    size="icon"
                    className="shrink-0 md:hidden"
                    >
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle navigation menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="flex flex-col p-0">
                    <div className="flex h-16 items-center border-b px-6">
                        <Link href="/dashboard" className="flex items-center gap-2 font-headline font-semibold">
                            <NutriScanIcon className="h-7 w-7 text-primary" />
                            <span>NutriScan</span>
                        </Link>
                    </div>
                    <nav className="flex-1 py-4">
                        <ul className="space-y-2 px-4">
                        {navItems.map((item) => (
                            <li key={item.href}>
                            <NavItem item={item} isCollapsed={false} isMobile={true}/>
                            </li>
                        ))}
                        </ul>
                    </nav>
                </SheetContent>
            </Sheet>
            <div className="ml-auto">
              <UserNav user={user} />
            </div>
          </header>
          <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
}

function NavItem({ item, isCollapsed, isMobile }: { item: typeof navItems[0], isCollapsed: boolean, isMobile?: boolean }) {
    const pathname = usePathname();
    const isActive = pathname === item.href;

    const linkContent = (
      <Link
        href={item.href}
        className={cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
          isActive && "bg-muted text-primary",
          isCollapsed && "justify-center"
        )}
      >
        <item.icon className="h-5 w-5" />
        <span className={cn(isCollapsed && !isMobile && "hidden")}>{item.label}</span>
      </Link>
    );

    if (isCollapsed && !isMobile) {
        return (
            <Tooltip>
                <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
                <TooltipContent side="right">
                <p>{item.label}</p>
                </TooltipContent>
            </Tooltip>
        );
    }
    
    return linkContent;
}
