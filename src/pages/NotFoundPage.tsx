import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="container">
      <div className="page-placeholder not-found-box">
        <h1>404 — Страница не найдена</h1>
        <p>Похоже, вы перешли по несуществующему адресу.</p>
        <Link to="/" className="btn-link btn-primary">
          Вернуться на главную
        </Link>
      </div>
    </div>
  );
}