export type WorkoutCategory = 'Кардио' | 'Силовая' | 'Растяжка' | 'Функциональная';

export type WorkoutStatus = 'completed' | 'planned' | 'missed';

export interface WorkoutItem {
  id: string;
  title: string;
  description: string;
  category: WorkoutCategory;
  status: WorkoutStatus;
  durationMinutes: number;
  calories: number;
  date: string;
  isHard: boolean;
}