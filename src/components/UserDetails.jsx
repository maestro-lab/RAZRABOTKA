
import { Link } from "react-router-dom";
import { Button } from "../ui-kit/components/index.js";

export default function UserDetails({ user }) {
  if (!user) {
    return (
      <section className="dashboard-message">
        <h2>Пользователь не найден</h2>
        <Link to="/users">Вернуться к пользователям</Link>
      </section>
    );
  }

  return (
    <section className="user-details-page">
      <Link to="/users" className="user-details-back">
        ← Назад к пользователям
      </Link>

      <div className="user-details-card">
        <div className="user-details-header">
          <img src={user.picture} alt={user.fullName} />

          <div>
            <h2>{user.fullName}</h2>
            <p>{user.email}</p>
            <span className="user-details-badge">
              {user.gender === "male" ? "Мужчина" : "Женщина"}
            </span>
          </div>
        </div>

        <div className="user-details-grid">
          <div>
            <span>Возраст</span>
            <strong>{user.age} лет</strong>
          </div>

          <div>
            <span>Телефон</span>
            <strong>{user.phone}</strong>
          </div>

          <div>
            <span>Страна</span>
            <strong>{user.country}</strong>
          </div>

          <div>
            <span>Город</span>
            <strong>{user.city}</strong>
          </div>

          <div>
            <span>Адрес</span>
            <strong>{user.address}</strong>
          </div>

          <div>
            <span>Национальность</span>
            <strong>{user.nationality}</strong>
          </div>
        </div>

        <Link to="/users">
          <Button>Вернуться к списку</Button>
        </Link>
      </div>
    </section>
  );
}
