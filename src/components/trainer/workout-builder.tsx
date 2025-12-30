'use client';

import { GripVertical, PlusCircle, Trash2, Video } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { exercises, workoutPlans } from '@/lib/placeholder-data';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';

export default function WorkoutBuilder() {
  // This is a mock representation. A real implementation would use a state management
  // and a drag-and-drop library like dnd-kit or react-beautiful-dnd.
  const plan = workoutPlans[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      {/* Exercises List */}
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle>Ejercicios</CardTitle>
          <CardDescription>Arrastra ejercicios al plan de la derecha.</CardDescription>
          <Input placeholder="Buscar ejercicios..." />
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[600px]">
            <div className="space-y-2">
              {exercises.map((exercise) => (
                <div
                  key={exercise.id}
                  className="flex items-center gap-2 p-2 border rounded-lg hover:bg-muted cursor-grab active:cursor-grabbing"
                >
                  <GripVertical className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-grow">
                    <p className="font-semibold">{exercise.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {exercise.muscleGroup}
                    </p>
                  </div>
                  {exercise.videoUrl && <Video className="h-4 w-4 text-muted-foreground" />}
                  <Badge variant="outline">{exercise.type}</Badge>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Workout Plan Builder */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <Input defaultValue={plan.name} className="text-lg font-bold p-0 border-0 shadow-none focus-visible:ring-0 h-auto" />
          <Input defaultValue={plan.description} className="p-0 border-0 shadow-none focus-visible:ring-0 h-auto text-muted-foreground" />
        </CardHeader>
        <CardContent className="space-y-6">
          {plan.days.map((day, dayIndex) => (
            <div key={day.day} className="p-4 border rounded-lg space-y-4 bg-background/50">
              <div className="flex justify-between items-center">
                 <h3 className="font-bold text-lg">Día {day.day}: {day.name}</h3>
                 <Button variant="ghost" size="icon" className="text-muted-foreground"><Trash2 className="h-4 w-4"/></Button>
              </div>

              <div className="space-y-4">
                {day.exercises.map((item, exIndex) => {
                  const exercise = exercises.find((e) => e.id === item.exerciseId);
                  return (
                    <Card key={exIndex} className="p-4 shadow-sm relative group">
                        <Button variant="ghost" size="icon" className="absolute -top-2 -right-2 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="h-4 w-4"/></Button>
                        <div className="flex items-start gap-4">
                            <GripVertical className="h-5 w-5 text-muted-foreground mt-2 cursor-grab"/>
                            <div className='flex-grow'>
                                <p className="font-semibold text-primary">{exercise?.name}</p>
                                <div className="grid sm:grid-cols-3 gap-4 mt-2">
                                <div className="grid gap-1.5">
                                    <Label htmlFor={`sets-${dayIndex}-${exIndex}`}>Series</Label>
                                    <Input id={`sets-${dayIndex}-${exIndex}`} type="number" defaultValue={item.sets} />
                                </div>
                                <div className="grid gap-1.5">
                                    <Label htmlFor={`reps-${dayIndex}-${exIndex}`}>Repeticiones</Label>
                                    <Input id={`reps-${dayIndex}-${exIndex}`} defaultValue={item.reps} />
                                </div>
                                <div className="grid gap-1.5">
                                    <Label htmlFor={`rest-${dayIndex}-${exIndex}`}>Descanso</Label>
                                    <Input id={`rest-${dayIndex}-${exIndex}`} defaultValue={item.rest} />
                                </div>
                                </div>
                                <div className="grid gap-1.5 mt-2">
                                    <Label htmlFor={`video-url-${dayIndex}-${exIndex}`}>URL del Video (Opcional)</Label>
                                    <Input id={`video-url-${dayIndex}-${exIndex}`} defaultValue={exercise?.videoUrl} placeholder="https://youtube.com/..." />
                                </div>
                            </div>
                        </div>
                    </Card>
                  );
                })}
              </div>
                <Button variant="outline" className="w-full">
                    <PlusCircle className="mr-2 h-4 w-4"/>
                    Añadir Ejercicio
                </Button>
            </div>
          ))}
            <Button variant="outline" className="w-full border-dashed">
                <PlusCircle className="mr-2 h-4 w-4"/>
                Añadir Día
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
