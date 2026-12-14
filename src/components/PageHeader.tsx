interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header className="header">
      <div>
        <div className="nav-brand">FitLog • Дневник активности</div>
        <h1>{title}</h1>
        <p className="subtitle">{subtitle}</p>
      </div>
      <span className="badge-demo">mock-данные (ЛР №2)</span>
    </header>
  );
}