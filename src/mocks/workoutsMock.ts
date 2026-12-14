import { mockWorkouts } from '../data/mockWorkouts';
import type { WorkoutItem } from '../types/workout';

export function fetchWorkoutsMock(): Promise<WorkoutItem[]> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(mockWorkouts.map((item) => ({ ...item })));
    }, 700);
  });
}