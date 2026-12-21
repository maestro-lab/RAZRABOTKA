
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "../ui-kit/components/index.js";
import { getUsers } from "../api/users.js";

const FAVORITES_KEY = "dashboard-favorites";

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    getUsers()
      .then((users) => {
        const foundUser = users.find((item) => item.id === id);
        setUser(foundUser || null);
      })
      .catch(() => setError("Не удалось загрузить пользователя."))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  function toggleFavorite() {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  if (loading) {
    return <div className="dashboard-message">Загрузка профиля...</div>;
  }

  if (error || !user) {
    return (
      <div className="dashboard-message">
        <p>{error || "Пользователь не найден."}</p>
        <Link to="/users">Вернуться к пользователям</Link>
      </div>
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
          <div><span>Возраст</span><strong>{user.age} лет</strong></div>
          <div><span>Телефон</span><strong>{user.phone}</strong></div>
          <div><span>Страна</span><strong>{user.country}</strong></div>
          <div><span>Город</span><strong>{user.city}</strong></div>
          <div><span>Адрес</span><strong>{user.address}</strong></div>
          <div><span>Национальность</span><strong>{user.nationality}</strong></div>
        </div>

        <Button onClick={toggleFavorite}>
          {favorites.includes(id)
            ? "★ Убрать из избранного"
            : "☆ Добавить в избранное"}
        </Button>
      </div>
    </section>
  );
}
