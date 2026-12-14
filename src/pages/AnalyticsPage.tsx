import { PageHeader } from '../components/PageHeader';

export function AnalyticsPage() {
  return (
    <div className="container">
      <PageHeader
        title="Статистика и прогресс"
        subtitle="Анализ нагрузки, распределение времени и сожжённых калорий по категориям"
      />
      <div className="page-placeholder">
        <p>Здесь будет сводная аналитика: соотношение кардио, силовых и восстановительных тренировок.</p>
      </div>
    </div>
  );
}