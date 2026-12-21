
import { Link, Outlet, useLocation } from "react-router-dom";
import { ThemeToggle } from "../ui-kit/components/index.js";

export default function MainLayout() {
  const location = useLocation();

  return (
    <div className="page">
      <header className="dashboard-header dashboard-header-new">
        <div className="dashboard-brand">
          <h1>Users Dashboard</h1>
          <p>Панель управления пользователями</p>
        </div>

        <div className="header-controls">
          <nav className="dashboard-nav">
            <Link to="/" className={location.pathname === "/" ? "active" : ""}>
              Главная
            </Link>

            <Link
              to="/users"
              className={location.pathname === "/users" ? "active" : ""}
            >
              Пользователи
            </Link>

            <Link
              to="/favorites"
              className={location.pathname === "/favorites" ? "active" : ""}
            >
              Избранное
            </Link>
          </nav>

          <ThemeToggle />
        </div>
      </header>

      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  );
}
