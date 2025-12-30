import { PageHeader } from '@/components/page-header';
import WorkoutBuilder from '@/components/trainer/workout-builder';
import { Button } from '@/components/ui/button';
import { Save } from 'lucide-react';

export default function BuilderPage() {
  return (
    <>
      <PageHeader
        title="Workout Plan Builder"
        description="Drag and drop exercises to build a custom plan."
      >
        <Button>
          <Save className="mr-2 h-4 w-4" />
          Save Plan
        </Button>
      </PageHeader>

      <WorkoutBuilder />
    </>
  );
}
