import { Link, useParams } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';

export function WorkoutDetailsPage() {
  const { workoutId } = useParams();

  return (
    <div className="container">
      <PageHeader
        title={'Карточка тренировки (' + workoutId + ')'}
        subtitle="Детальный просмотр упражнений, длительности, калорий и статуса"
      />
      <div className="page-placeholder">
        <p>Страница подробного просмотра записи с идентификатором: <strong>{workoutId}</strong>.</p>
        <div className="action-links">
          <Link to="/workouts" className="btn-link">
            ← Вернуться ко всем тренировкам
          </Link>
        </div>
      </div>
    </div>
  );
}