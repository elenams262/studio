'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function LoginForm({ isTrainer = false }: { isTrainer?: boolean }) {
  const router = useRouter();
  
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isTrainer) {
      router.push('/trainer/dashboard');
    } else {
      router.push('/client/dashboard');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="m@example.com"
          required
          defaultValue={isTrainer ? 'trainer@fitness.hub' : 'client@fitness.hub'}
        />
      </div>
      <div className="grid gap-2">
        <div className="flex items-center">
          <Label htmlFor="password">Contraseña</Label>
          {!isTrainer && (
            <Link
              href="#"
              className="ml-auto inline-block text-sm underline"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          )}
        </div>
        <Input id="password" type="password" required defaultValue="password" />
      </div>
      <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
        Iniciar Sesión
      </Button>
    </form>
  );
}

export function RegisterForm() {
  const router = useRouter();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push('/client/dashboard');
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="full-name">Nombre Completo</Label>
        <Input id="full-name" placeholder="John Doe" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="m@example.com"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Contraseña</Label>
        <Input id="password" type="password" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="access-key">Clave de Acceso Única</Label>
        <Input id="access-key" placeholder="Pega tu clave aquí" required />
      </div>
      <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
        Crear una cuenta
      </Button>
    </form>
  );
}
