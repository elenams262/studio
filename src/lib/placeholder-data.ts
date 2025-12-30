export type Exercise = {
  id: string;
  name: string;
  type: 'Strength' | 'Cardio' | 'Stretching';
  muscleGroup: string;
  equipment: string;
};

export type Client = {
  id: string;
  name: string;
  email: string;
  lastActive: string;
  planId: string | null;
};

export type WorkoutPlan = {
  id: string;
  name: string;
  description: string;
  days: {
    day: number;
    name: string;
    exercises: {
      exerciseId: string;
      sets: number;
      reps: string;
      rest: string; // in seconds
    }[];
  }[];
};

export type ActivityLog = {
  id: string;
  date: string;
  planName: string;
  duration: string;
  satisfaction: 'good' | 'neutral' | 'bad';
};

export const exercises: Exercise[] = [
  { id: 'ex01', name: 'Bench Press', type: 'Strength', muscleGroup: 'Chest', equipment: 'Barbell' },
  { id: 'ex02', name: 'Squat', type: 'Strength', muscleGroup: 'Legs', equipment: 'Barbell' },
  { id: 'ex03', name: 'Deadlift', type: 'Strength', muscleGroup: 'Back', equipment: 'Barbell' },
  { id: 'ex04', name: 'Overhead Press', type: 'Strength', muscleGroup: 'Shoulders', equipment: 'Dumbbells' },
  { id: 'ex05', name: 'Pull Ups', type: 'Strength', muscleGroup: 'Back', equipment: 'Bodyweight' },
  { id: 'ex06', name: 'Running', type: 'Cardio', muscleGroup: 'Full Body', equipment: 'Treadmill' },
  { id: 'ex07', name: 'Bicep Curls', type: 'Strength', muscleGroup: 'Arms', equipment: 'Dumbbells' },
  { id: 'ex08', name: 'Tricep Dips', type: 'Strength', muscleGroup: 'Arms', equipment: 'Bodyweight' },
  { id: 'ex09', name: 'Leg Press', type: 'Strength', muscleGroup: 'Legs', equipment: 'Machine' },
  { id: 'ex10', name: 'Hamstring Stretch', type: 'Stretching', muscleGroup: 'Legs', equipment: 'Bodyweight' },
  { id: 'ex11', name: 'Plank', type: 'Strength', muscleGroup: 'Core', equipment: 'Bodyweight' },
  { id: 'ex12', name: 'Crunches', type: 'Strength', muscleGroup: 'Core', equipment: 'Bodyweight' },
];

export const clients: Client[] = [
  { id: 'cl01', name: 'John Doe', email: 'john.doe@example.com', lastActive: '2 days ago', planId: 'plan01' },
  { id: 'cl02', name: 'Jane Smith', email: 'jane.smith@example.com', lastActive: 'Today', planId: 'plan02' },
  { id: 'cl03', name: 'Peter Jones', email: 'peter.jones@example.com', lastActive: '1 week ago', planId: null },
  { id: 'cl04', name: 'Mary Johnson', email: 'mary.j@example.com', lastActive: '3 hours ago', planId: 'plan01' },
];

export const workoutPlans: WorkoutPlan[] = [
  {
    id: 'plan01',
    name: 'Full Body Strength',
    description: 'A 3-day per week plan for overall strength.',
    days: [
      {
        day: 1,
        name: 'Workout A',
        exercises: [
          { exerciseId: 'ex02', sets: 3, reps: '8-12', rest: '60s' },
          { exerciseId: 'ex01', sets: 3, reps: '8-12', rest: '60s' },
          { exerciseId: 'ex05', sets: 3, reps: 'To Failure', rest: '90s' },
        ],
      },
      {
        day: 2,
        name: 'Workout B',
        exercises: [
          { exerciseId: 'ex03', sets: 1, reps: '5', rest: '120s' },
          { exerciseId: 'ex04', sets: 3, reps: '10-15', rest: '60s' },
          { exerciseId: 'ex11', sets: 3, reps: '60s hold', rest: '45s' },
        ],
      },
    ],
  },
  {
    id: 'plan02',
    name: 'Cardio & Core',
    description: 'Focus on cardiovascular health and core stability.',
    days: [
      {
        day: 1,
        name: 'Session 1',
        exercises: [
          { exerciseId: 'ex06', sets: 1, reps: '30 mins', rest: 'N/A' },
          { exerciseId: 'ex12', sets: 3, reps: '15-20', rest: '30s' },
          { exerciseId: 'ex11', sets: 3, reps: '45s hold', rest: '30s' },
        ],
      },
    ],
  },
];

export const activityLogs: ActivityLog[] = [
  { id: 'log01', date: '2024-07-20', planName: 'Full Body Strength', duration: '55 mins', satisfaction: 'good' },
  { id: 'log02', date: '2024-07-18', planName: 'Full Body Strength', duration: '60 mins', satisfaction: 'good' },
  { id: 'log03', date: '2024-07-16', planName: 'Full Body Strength', duration: '50 mins', satisfaction: 'neutral' },
  { id: 'log04', date: '2024-07-13', planName: 'Full Body Strength', duration: '65 mins', satisfaction: 'good' },
  { id: 'log05', date: '2024-07-11', planName: 'Full Body Strength', duration: '58 mins', satisfaction: 'bad' },
];

export const monthlyActivity = [
    { month: "January", workouts: 12 },
    { month: "February", workouts: 15 },
    { month: "March", workouts: 10 },
    { month: "April", workouts: 18 },
    { month: "May", workouts: 16 },
    { month: "June", workouts: 20 },
]
