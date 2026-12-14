import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';

export function SchedulePage() {
  return (
    <div className="container">
      <PageHeader
        title="План на неделю"
        subtitle="Календарь запланированных занятий и контроль дней высокой интенсивности"
      />
      <div className="page-placeholder">
        <p>На этой странице отображается недельное расписание тренировок и индикаторы высокой нагрузки.</p>
        <div className="action-links">
          <Link to="/workouts/new" className="btn-link">
            Запланировать занятие
          </Link>
        </div>
      </div>
    </div>
  );
}