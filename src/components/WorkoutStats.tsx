interface WorkoutStatsProps {
  totalCount: number;
  completedCount: number;
  totalMinutes: number;
  totalCalories: number;
}

export function WorkoutStats({
  totalCount,
  completedCount,
  totalMinutes,
  totalCalories,
}: WorkoutStatsProps) {
  return (
    <section className="stats-grid">
      <div className="stat-card">
        <span className="stat-label">Всего записей</span>
        <strong className="stat-value">{totalCount}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Выполнено тренировок</span>
        <strong className="stat-value">{completedCount}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Активное время</span>
        <strong className="stat-value">{totalMinutes} мин</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Сожжено калорий</span>
        <strong className="stat-value">{totalCalories} ккал</strong>
      </div>
    </section>
  );
}