export type Exercise = {
  id: string;
  name: string;
  type: 'Fuerza' | 'Cardio' | 'Estiramiento';
  muscleGroup: string;
  equipment: string;
  videoUrl?: string;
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
  { id: 'ex01', name: 'Press de Banca', type: 'Fuerza', muscleGroup: 'Pecho', equipment: 'Barra', videoUrl: 'https://www.youtube.com/watch?v=SCVCL1v9pZE' },
  { id: 'ex02', name: 'Sentadilla', type: 'Fuerza', muscleGroup: 'Piernas', equipment: 'Barra', videoUrl: 'https://www.youtube.com/watch?v=sS_y_s_e-hI' },
  { id: 'ex03', name: 'Peso Muerto', type: 'Fuerza', muscleGroup: 'Espalda', equipment: 'Barra' },
  { id: 'ex04', name: 'Press Militar', type: 'Fuerza', muscleGroup: 'Hombros', equipment: 'Mancuernas' },
  { id: 'ex05', name: 'Dominadas', type: 'Fuerza', muscleGroup: 'Espalda', equipment: 'Peso Corporal' },
  { id: 'ex06', name: 'Correr', type: 'Cardio', muscleGroup: 'Cuerpo Completo', equipment: 'Cinta' },
  { id: 'ex07', name: 'Curl de Bíceps', type: 'Fuerza', muscleGroup: 'Brazos', equipment: 'Mancuernas' },
  { id: 'ex08', name: 'Fondos de Tríceps', type: 'Fuerza', muscleGroup: 'Brazos', equipment: 'Peso Corporal' },
  { id: 'ex09', name: 'Prensa de Piernas', type: 'Fuerza', muscleGroup: 'Piernas', equipment: 'Máquina' },
  { id: 'ex10', name: 'Estiramiento de Isquiotibiales', type: 'Estiramiento', muscleGroup: 'Piernas', equipment: 'Peso Corporal' },
  { id: 'ex11', name: 'Plancha', type: 'Fuerza', muscleGroup: 'Core', equipment: 'Peso Corporal' },
  { id: 'ex12', name: 'Abdominales', type: 'Fuerza', muscleGroup: 'Core', equipment: 'Peso Corporal' },
];

export const clients: Client[] = [
  { id: 'cl01', name: 'Juan Pérez', email: 'juan.perez@example.com', lastActive: 'Hace 2 días', planId: 'plan01' },
  { id: 'cl02', name: 'Ana García', email: 'ana.garcia@example.com', lastActive: 'Hoy', planId: 'plan02' },
  { id: 'cl03', name: 'Pedro Martínez', email: 'pedro.martinez@example.com', lastActive: 'Hace 1 semana', planId: null },
  { id: 'cl04', name: 'María Rodríguez', email: 'maria.r@example.com', lastActive: 'Hace 3 horas', planId: 'plan01' },
];

export const workoutPlans: WorkoutPlan[] = [
  {
    id: 'plan01',
    name: 'Fuerza Cuerpo Completo',
    description: 'Un plan de 3 días por semana para fuerza general.',
    days: [
      {
        day: 1,
        name: 'Entrenamiento A',
        exercises: [
          { exerciseId: 'ex02', sets: 3, reps: '8-12', rest: '60s' },
          { exerciseId: 'ex01', sets: 3, reps: '8-12', rest: '60s' },
          { exerciseId: 'ex05', sets: 3, reps: 'Al fallo', rest: '90s' },
        ],
      },
      {
        day: 2,
        name: 'Entrenamiento B',
        exercises: [
          { exerciseId: 'ex03', sets: 1, reps: '5', rest: '120s' },
          { exerciseId: 'ex04', sets: 3, reps: '10-15', rest: '60s' },
          { exerciseId: 'ex11', sets: 3, reps: '60s', rest: '45s' },
        ],
      },
    ],
  },
  {
    id: 'plan02',
    name: 'Cardio y Core',
    description: 'Enfocado en la salud cardiovascular y la estabilidad del core.',
    days: [
      {
        day: 1,
        name: 'Sesión 1',
        exercises: [
          { exerciseId: 'ex06', sets: 1, reps: '30 mins', rest: 'N/A' },
          { exerciseId: 'ex12', sets: 3, reps: '15-20', rest: '30s' },
          { exerciseId: 'ex11', sets: 3, reps: '45s', rest: '30s' },
        ],
      },
    ],
  },
];

export const activityLogs: ActivityLog[] = [
  { id: 'log01', date: '2024-07-20', planName: 'Fuerza Cuerpo Completo', duration: '55 mins', satisfaction: 'good' },
  { id: 'log02', date: '2024-07-18', planName: 'Fuerza Cuerpo Completo', duration: '60 mins', satisfaction: 'good' },
  { id: 'log03', date: '2024-07-16', planName: 'Fuerza Cuerpo Completo', duration: '50 mins', satisfaction: 'neutral' },
  { id: 'log04', date: '2024-07-13', planName: 'Fuerza Cuerpo Completo', duration: '65 mins', satisfaction: 'good' },
  { id: 'log05', date: '2024-07-11', planName: 'Fuerza Cuerpo Completo', duration: '58 mins', satisfaction: 'bad' },
];

export const monthlyActivity = [
    { month: "Enero", workouts: 12 },
    { month: "Febrero", workouts: 15 },
    { month: "Marzo", workouts: 10 },
    { month: "Abril", workouts: 18 },
    { month: "Mayo", workouts: 16 },
    { month: "Junio", workouts: 20 },
]
