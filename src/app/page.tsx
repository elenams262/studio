import Image from 'next/image';
import Link from 'next/link';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LoginForm } from '@/components/auth-forms';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Logo } from '@/components/logo';

export default function AuthPage() {
  const loginImage = PlaceHolderImages.find(p => p.id === 'login-hero');

  return (
    <div className="w-full min-h-screen lg:grid lg:grid-cols-2">
      <div className="hidden bg-primary-foreground lg:block relative">
        {loginImage && (
          <Image
            src={loginImage.imageUrl}
            alt={loginImage.description}
            data-ai-hint={loginImage.imageHint}
            fill
            className="object-cover"
          />
        )}
      </div>
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <Logo className="h-10 w-10 mx-auto text-primary" />
            <h1 className="text-3xl font-bold font-headline text-primary">Calibrado Corporal</h1>
            <p className="text-balance text-muted-foreground">
              Tu lugar central para la gestión de entrenamientos
            </p>
          </div>
          <Tabs defaultValue="client" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="client">Cliente</TabsTrigger>
              <TabsTrigger value="trainer">Entrenador</TabsTrigger>
            </TabsList>
            <TabsContent value="client">
              <Card className="border-0 shadow-none">
                <CardHeader>
                  <CardTitle>Acceso Cliente</CardTitle>
                  <CardDescription>
                    Ingresa tus credenciales para acceder a tu plan.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <LoginForm />
                </CardContent>
                <CardFooter className="flex flex-col items-start gap-4">
                  <div className="text-sm">
                    ¿No tienes una cuenta?{' '}
                    <Link href="/register" className="underline text-primary font-semibold">
                      Regístrate
                    </Link>
                  </div>
                </CardFooter>
              </Card>
            </TabsContent>
            <TabsContent value="trainer">
              <Card className="border-0 shadow-none">
                <CardHeader>
                  <CardTitle>Acceso Entrenador</CardTitle>
                  <CardDescription>
                    Accede a tu panel para gestionar clientes y entrenamientos.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <LoginForm isTrainer />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
