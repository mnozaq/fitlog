import type { WorkoutItem, WorkoutStatus } from '../types/workout';

const STATUS_LABELS: Record<WorkoutStatus, string> = {
  completed: 'Выполнена',
  planned: 'Запланирована',
  missed: 'Пропущена',
};

interface WorkoutListProps {
  workouts: WorkoutItem[];
}

export function WorkoutList({ workouts }: WorkoutListProps) {
  return (
    <div className="workouts-section">
      <h2>Журнал тренировок ({workouts.length})</h2>
      <div className="workouts-grid">
        {workouts.map((workout) => (
          <div key={workout.id} className="workout-card">
            <div className="card-top">
              <span className="category-pill">{workout.category}</span>
              <span className={`status-pill status-${workout.status}`}>
  {STATUS_LABELS[workout.status]}
</span>
            </div>

            <h3>{workout.title}</h3>
            <div className="description">{workout.description}</div>

            <div className="card-details">
              <span>Дата: {workout.date}</span>
              <span>Время: {workout.durationMinutes} мин</span>
              <span>Расход: {workout.calories} ккал</span>
            </div>

            {workout.isHard && (
              <div className="card-footer">
                <span className="tag-hard">Высокая интенсивность</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}