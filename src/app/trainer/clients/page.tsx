'use client';

import { useState } from 'react';
import {
  Copy,
  MoreHorizontal,
  UserPlus,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { PageHeader } from '@/components/page-header';
import { clients } from '@/lib/placeholder-data';

export default function ClientsPage() {
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [generatedKey, setGeneratedKey] = useState('');
  const { toast } = useToast();

  const generateKey = () => {
    const key = `CC-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
    setGeneratedKey(key);
    setIsAlertOpen(true);
  };

  const copyKey = () => {
    navigator.clipboard.writeText(generatedKey);
    toast({
      title: '¡Copiado al portapapeles!',
      description: 'La clave ha sido copiada a tu portapapeles.',
    });
  };

  return (
    <>
      <PageHeader
        title="Clientes"
        description="Gestiona tus clientes y genera claves de acceso."
      >
        <Button onClick={generateKey} className="bg-accent hover:bg-accent/90">
          <UserPlus className="mr-2 h-4 w-4" />
          Generar Clave
        </Button>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Clientes</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Última Actividad</TableHead>
                <TableHead>
                  <span className="sr-only">Acciones</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client.id}>
                  <TableCell className="font-medium">{client.name}</TableCell>
                  <TableCell>{client.email}</TableCell>
                  <TableCell>
                    {client.planId ? (
                      <Badge variant="default">Plan Activo</Badge>
                    ) : (
                      <Badge variant="secondary">Sin Plan</Badge>
                    )}
                  </TableCell>
                  <TableCell>{client.lastActive}</TableCell>
                  <TableCell>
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
                        <DropdownMenuItem>Asignar Plan</DropdownMenuItem>
                        <DropdownMenuItem>Ver Progreso</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Eliminar Cliente
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Nueva Clave de Acceso para Cliente</AlertDialogTitle>
            <AlertDialogDescription>
              Comparte esta clave con tu nuevo cliente. La usará para
              registrarse.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="relative">
            <Label htmlFor="access-key" className="sr-only">
              Clave de Acceso
            </Label>
            <Input id="access-key" readOnly value={generatedKey} className="pr-10" />
            <Button
              size="icon"
              variant="ghost"
              className="absolute top-1/2 right-2 -translate-y-1/2 h-7 w-7"
              onClick={copyKey}
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={() => setIsAlertOpen(false)}>
              Hecho
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
