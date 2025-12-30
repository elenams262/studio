'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Users,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Settings,
} from 'lucide-react';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Logo } from '@/components/logo';

const navItems = [
  { href: '/trainer/dashboard', icon: LayoutDashboard, label: 'Panel' },
  { href: '/trainer/clients', icon: Users, label: 'Clientes' },
  { href: '/trainer/workouts', icon: ClipboardList, label: 'Entrenamientos' },
];

export default function TrainerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar side="left" variant="sidebar" collapsible="icon">
        <SidebarHeader className="p-4">
          <Link href="/trainer/dashboard" className="flex items-center gap-2">
            <Logo className="w-8 h-8 text-sidebar-primary" />
            <span className="font-bold text-lg text-sidebar-primary font-headline group-data-[collapsible=icon]:hidden">
              Calibrado Corporal
            </span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton
                    isActive={pathname.startsWith(item.href)}
                    tooltip={{ children: item.label }}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-4 flex flex-col gap-2">
          <SidebarMenu>
            <SidebarMenuItem>
                <Link href="#" legacyBehavior passHref>
                    <SidebarMenuButton tooltip={{children: "Ajustes"}}>
                        <Settings />
                        <span>Ajustes</span>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <Link href="/" legacyBehavior passHref>
                    <SidebarMenuButton tooltip={{children: "Cerrar Sesión"}}>
                        <LogOut />
                        <span>Cerrar Sesión</span>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
          </SidebarMenu>
          <Separator />
          <div className="flex items-center gap-3 px-2">
             <Avatar className="h-9 w-9">
                <AvatarImage src="https://picsum.photos/seed/trainer/100/100" alt="@trainer" />
                <AvatarFallback>T</AvatarFallback>
              </Avatar>
              <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                <span className="text-sm font-medium text-sidebar-foreground">Alex Smith</span>
                <span className="text-xs text-sidebar-foreground/70">Entrenador</span>
              </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between p-4 border-b bg-card md:justify-end">
            <SidebarTrigger className="md:hidden"/>
            <p className="text-sm font-medium">¡Bienvenido de nuevo, Alex!</p>
        </header>
        <main className="p-4 sm:p-6 lg:p-8 animate-in fade-in-50 duration-300">
            {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

function Separator() {
    return <hr className="border-sidebar-border" />;
}
