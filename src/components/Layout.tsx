import { NavLink, Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <div className="app-shell">
      <nav className="navbar">
        <div className="navbar-inner">
          <span className="navbar-logo">FitLog</span>
          <div className="navbar-links">
            <NavLink to="/" end className="nav-item">
              Дашборд
            </NavLink>
            <NavLink to="/workouts" end className="nav-item">
              Все тренировки
            </NavLink>
            <NavLink to="/workouts/new" className="nav-item">
              Добавить
            </NavLink>
            <NavLink to="/analytics" className="nav-item">
              Статистика
            </NavLink>
            <NavLink to="/schedule" className="nav-item">
              План на неделю
            </NavLink>
          </div>
        </div>
      </nav>

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        FitLog • Трекер тренировок (Лабораторная работа №3 — React Router)
      </footer>
    </div>
  );
}