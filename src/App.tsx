import './App.css';
import { mockWorkouts } from './data/mockWorkouts';
import type { WorkoutStatus } from './types/workout';

const STATUS_LABELS: Record<WorkoutStatus, string> = {
  completed: 'Выполнена',
  planned: 'Запланирована',
  missed: 'Пропущена',
};

export function App() {
  const completedWorkouts = mockWorkouts.filter((w) => w.status === 'completed');
  const plannedWorkouts = mockWorkouts.filter((w) => w.status === 'planned');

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
      <header className="header">
        <div>
          <h1>FitLog — Трекер тренировок</h1>
          <p className="subtitle">Учёт физической активности, нагрузки и плана занятий</p>
        </div>
        <span className="badge-demo">Демо-версия (ЛР №1)</span>
      </header>

      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Всего записей</span>
          <strong className="stat-value">{mockWorkouts.length}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Выполнено тренировок</span>
          <strong className="stat-value">{completedWorkouts.length}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Активное время</span>
          <strong className="stat-value">{totalCompletedMinutes} мин</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Сожжено калорий</span>
          <strong className="stat-value">{totalBurnedCalories} ккал</strong>
        </div>
      </section>

      <section className="highlight-box">
        <h2>Ближайшие запланированные тренировки ({plannedWorkouts.length})</h2>
        <div className="planned-list">
          {plannedWorkouts.slice(0, 3).map((item) => (
            <div key={item.id} className="planned-item">
              <div>
                <strong>{item.title}</strong>
                <span className="meta">
                  {item.date} • {item.category} • {item.durationMinutes} мин
                </span>
              </div>
              {item.isHard && <span className="tag-hard">Высокая нагрузка</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="workouts-section">
        <h2>Журнал тренировок</h2>
        <div className="workouts-grid">
          {mockWorkouts.map((workout) => (
            <article key={workout.id} className="workout-card">
              <div className="card-top">
                <span className="category-pill">{workout.category}</span>
                <span className={`status-pill status-${workout.status}`}>
                  {STATUS_LABELS[workout.status]}
                </span>
              </div>

              <h3>{workout.title}</h3>
              <p className="description">{workout.description}</p>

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
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
