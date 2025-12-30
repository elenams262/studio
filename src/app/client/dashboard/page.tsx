'use client'

import { Checkbox } from "@/components/ui/checkbox";
import { PageHeader } from "@/components/page-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { exercises, workoutPlans } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Video } from "lucide-react";
import Link from "next/link";

export default function ClientDashboard() {
  const assignedPlan = workoutPlans[0];

  if (!assignedPlan) {
    return (
      <>
        <PageHeader title="Mi Entrenamiento" />
        <Card>
          <CardContent className="pt-6">
            <p>Aún no tienes un plan de entrenamiento asignado. Por favor, contacta a tu entrenador.</p>
          </CardContent>
        </Card>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Mi Entrenamiento"
        description={`Enfoque de hoy: ${assignedPlan.name}`}
      >
        <Button className="bg-accent hover:bg-accent/90">
            <CheckCircle className="mr-2 h-4 w-4"/>
            Registrar Entrenamiento de Hoy
        </Button>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>{assignedPlan.name}</CardTitle>
          <CardDescription>{assignedPlan.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
            {assignedPlan.days.map((day, index) => (
              <AccordionItem value={`item-${index}`} key={day.day}>
                <AccordionTrigger className="text-lg font-semibold font-headline">
                  Día {day.day}: {day.name}
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4 pt-2">
                    {day.exercises.map((item, exIndex) => {
                      const exercise = exercises.find(e => e.id === item.exerciseId);
                      return (
                        <div key={exIndex} className="flex items-start gap-4 p-4 rounded-lg bg-background">
                          <Checkbox id={`ex-${index}-${exIndex}`} className="mt-1 h-5 w-5" />
                          <div className="grid gap-1 flex-1">
                            <label htmlFor={`ex-${index}-${exIndex}`} className="font-semibold text-base leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                {exercise?.name}
                            </label>
                            <p className="text-muted-foreground">
                                {item.sets} series x {item.reps} repeticiones, {item.rest} de descanso
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            {exercise?.videoUrl && (
                                <Button asChild variant="outline" size="icon">
                                    <Link href={exercise.videoUrl} target="_blank">
                                        <Video className="h-4 w-4" />
                                        <span className="sr-only">Ver video</span>
                                    </Link>
                                </Button>
                            )}
                            <Badge variant="secondary">{exercise?.muscleGroup}</Badge>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </>
  );
}
