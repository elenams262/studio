'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from 'recharts';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

import { activityLogs, monthlyActivity } from '@/lib/placeholder-data';
import { Badge } from '@/components/ui/badge';

const chartConfig = {
  workouts: {
    label: 'Entrenamientos',
    color: 'hsl(var(--primary))',
  },
};

export default function ProgressPage() {
  return (
    <>
      <PageHeader
        title="Mi Progreso"
        description="Revisa tu historial de entrenamientos y sigue tu rendimiento."
      />
      <Tabs defaultValue="history">
        <TabsList className="mb-4">
          <TabsTrigger value="history">Historial</TabsTrigger>
          <TabsTrigger value="charts">Gráficos</TabsTrigger>
        </TabsList>
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Historial de Entrenamientos</CardTitle>
              <CardDescription>Un registro de tus entrenamientos completados.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Entrenamiento</TableHead>
                    <TableHead>Duración</TableHead>
                    <TableHead className="text-right">Sensación</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activityLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="font-medium">{log.date}</TableCell>
                      <TableCell>{log.planName}</TableCell>
                      <TableCell>{log.duration}</TableCell>
                      <TableCell className="text-right">
                        <Badge
                          variant={
                            log.satisfaction === 'good'
                              ? 'default'
                              : log.satisfaction === 'neutral'
                              ? 'secondary'
                              : 'destructive'
                          }
                          className="capitalize"
                        >
                          {log.satisfaction === 'good' ? 'Buena' : log.satisfaction === 'neutral' ? 'Normal' : 'Mala'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="charts">
          <Card>
            <CardHeader>
              <CardTitle>Actividad Mensual</CardTitle>
              <CardDescription>
                Entrenamientos completados por mes este año.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyActivity} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="month"
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `${value}`}
                    />
                    <ChartTooltip
                      cursor={false}
                      content={<ChartTooltipContent indicator="dot" />}
                    />
                    <Bar
                      dataKey="workouts"
                      fill="hsl(var(--primary))"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  );
}
