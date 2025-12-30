'use client';

import { useState } from 'react';
import {
  Copy,
  MoreHorizontal,
  PlusCircle,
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
    const key = `FHUB-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
    setGeneratedKey(key);
    setIsAlertOpen(true);
  };

  const copyKey = () => {
    navigator.clipboard.writeText(generatedKey);
    toast({
      title: 'Copied to clipboard!',
      description: 'The key has been copied to your clipboard.',
    });
  };

  return (
    <>
      <PageHeader
        title="Clients"
        description="Manage your clients and generate access keys."
      >
        <Button onClick={generateKey} className="bg-accent hover:bg-accent/90">
          <UserPlus className="mr-2 h-4 w-4" />
          Generate Key
        </Button>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>Client List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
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
                      <Badge variant="default">Active Plan</Badge>
                    ) : (
                      <Badge variant="secondary">No Plan</Badge>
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
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>Assign Plan</DropdownMenuItem>
                        <DropdownMenuItem>View Progress</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Remove Client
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
            <AlertDialogTitle>New Client Access Key</AlertDialogTitle>
            <AlertDialogDescription>
              Share this key with your new client. They will use it to
              register.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="relative">
            <Label htmlFor="access-key" className="sr-only">
              Access Key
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
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => setIsAlertOpen(false)}>
              Done
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
