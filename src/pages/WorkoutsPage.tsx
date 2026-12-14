import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';

export function WorkoutsPage() {
  return (
    <div className="container">
      <PageHeader
        title="Все тренировки"
        subtitle="Полный каталог записей, поиск, фильтрация и сортировка по параметрам"
      />
      <div className="page-placeholder">
        <p>Здесь будет отображаться полный список тренировок с фильтрами по категориям и статусам.</p>
        <div className="action-links">
          <Link to="/workouts/wrk-01" className="btn-link">
            Открыть пример карточки (wrk-01)
          </Link>
          <Link to="/workouts/new" className="btn-link btn-primary">
            + Создать новую тренировку
          </Link>
        </div>
      </div>
    </div>
  );
}