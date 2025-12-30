import Link from 'next/link';
import {
  ClipboardList,
  MoreHorizontal,
  PlusCircle,
  Users,
} from 'lucide-react';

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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { PageHeader } from '@/components/page-header';
import { workoutPlans, clients } from '@/lib/placeholder-data';
import { Badge } from '@/components/ui/badge';

export default function WorkoutsPage() {
  return (
    <>
      <PageHeader
        title="Planes de Entrenamiento"
        description="Crea, gestiona y asigna planes de entrenamiento."
      >
        <Link href="/trainer/workouts/builder" passHref>
          <Button className="bg-accent hover:bg-accent/90">
            <PlusCircle className="mr-2 h-4 w-4" />
            Crear Nuevo Plan
          </Button>
        </Link>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {workoutPlans.map((plan) => {
          const assignedClients = clients.filter(c => c.planId === plan.id).length;
          const totalExercises = plan.days.reduce((acc, day) => acc + day.exercises.length, 0);

          return (
            <Card key={plan.id} className="flex flex-col">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle>{plan.name}</CardTitle>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        aria-haspopup="true"
                        size="icon"
                        variant="ghost"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                      <DropdownMenuItem>Asignar a Cliente</DropdownMenuItem>
                      <Link href="/trainer/workouts/builder" passHref><DropdownMenuItem>Editar</DropdownMenuItem></Link>
                      <DropdownMenuItem className="text-destructive">
                        Eliminar
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                {plan.days.map(day => (
                  <div key={day.day} className="mb-2">
                    <Badge variant="secondary" className="font-semibold">Día {day.day}: {day.name}</Badge>
                  </div>
                ))}
              </CardContent>
              <CardFooter className="flex justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <ClipboardList className="h-4 w-4" />
                  <span>{totalExercises} Ejercicios</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{assignedClients} Clientes</span>
                </div>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </>
  );
}
