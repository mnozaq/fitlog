import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { WorkoutList } from '../components/WorkoutList';
import { WorkoutStats } from '../components/WorkoutStats';
import { fetchWorkoutsMock } from '../mocks/workoutsMock';
import type { WorkoutItem } from '../types/workout';

export function DashboardPage() {
  const [workouts, setWorkouts] = useState<WorkoutItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    fetchWorkoutsMock()
      .then((data) => {
        if (isMounted) {
          setWorkouts(data);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setError('Не удалось загрузить список тренировок');
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const completedWorkouts = workouts.filter((w) => w.status === 'completed');
  const plannedWorkouts = workouts.filter((w) => w.status === 'planned');

  const totalCompletedMinutes = completedWorkouts.reduce(
    (sum, item) => sum + item.durationMinutes,
    0
  );

  const totalBurnedCalories = completedWorkouts.reduce(
    (sum, item) => sum + item.calories,
    0
  );

  return (
    <div className="container">
      <PageHeader
        title="Обзор физической активности"
        subtitle="Планирование занятий, контроль нагрузки и статистика прогресса"
      />

      {isLoading && (
        <div className="loading-box">Загрузка тренировок...</div>
      )}

      {error && <div className="error-box">{error}</div>}

      {!isLoading && !error && (
        <>
          <WorkoutStats
            totalCount={workouts.length}
            completedCount={completedWorkouts.length}
            totalMinutes={totalCompletedMinutes}
            totalCalories={totalBurnedCalories}
          />

          <section className="highlight-box">
            <div className="highlight-header">
              <h2>Ближайшие запланированные тренировки ({plannedWorkouts.length})</h2>
              <Link to="/schedule" className="text-link">
                Открыть план на неделю →
              </Link>
            </div>
            <div className="planned-list">
              {plannedWorkouts.slice(0, 3).map((item) => (
                <div key={item.id} className="planned-item">
                  <div>
                    <Link to={'/workouts/' + item.id} className="item-title-link">
                      {item.title}
                    </Link>
                    <span className="meta">
                      {item.date} • {item.category} • {item.durationMinutes} мин
                    </span>
                  </div>
                  {item.isHard && <span className="tag-hard">Высокая нагрузка</span>}
                </div>
              ))}
            </div>
          </section>

          <WorkoutList workouts={workouts} />
        </>
      )}
    </div>
  );
}