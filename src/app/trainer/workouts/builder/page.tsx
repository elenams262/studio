import { PageHeader } from '@/components/page-header';
import WorkoutBuilder from '@/components/trainer/workout-builder';
import { Button } from '@/components/ui/button';
import { Save } from 'lucide-react';

export default function BuilderPage() {
  return (
    <>
      <PageHeader
        title="Creador de Planes de Entrenamiento"
        description="Arrastra y suelta ejercicios para crear un plan personalizado."
      >
        <Button>
          <Save className="mr-2 h-4 w-4" />
          Guardar Plan
        </Button>
      </PageHeader>

      <WorkoutBuilder />
    </>
  );
}
