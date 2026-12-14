import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';

export function CreateWorkoutPage() {
  return (
    <div className="container">
      <PageHeader
        title="Новая тренировка"
        subtitle="Форма добавления новой записи о физической активности"
      />
      <div className="page-placeholder">
        <p>На этой странице будет форма ввода названия, описания, категории, длительности и даты тренировки.</p>
        <div className="action-links">
          <Link to="/workouts" className="btn-link">
            Отмена и возврат к списку
          </Link>
        </div>
      </div>
    </div>
  );
}