
import { Button } from "../ui-kit/components/index.js";

export default function UserCard({
  user,
  isFavorite,
  onToggleFavorite,
  onDetails
}) {
  return (
    <article className="user-card">
      <div className="user-card__top">
        <div className="user-card__profile">
          <img
            className="user-card__avatar"
            src={user.picture}
            alt={user.fullName}
            loading="lazy"
          />

          <div className="user-card__status">
            <span />
            Пользователь
          </div>
        </div>

        <button
          className={`favorite-button ${isFavorite ? "is-favorite" : ""}`}
          onClick={() => onToggleFavorite(user.id)}
          aria-label={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
          title={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>

      <div className="user-card__info">
        <h3>{user.fullName}</h3>
        <p className="user-card__email">{user.email}</p>

        <div className="user-card__details">
          <div>
            <span>Страна</span>
            <strong>{user.country}</strong>
          </div>

          <div>
            <span>Возраст</span>
            <strong>{user.age} лет</strong>
          </div>

          <div>
            <span>Пол</span>
            <strong>
              {user.gender === "male" ? "Мужской" : "Женский"}
            </strong>
          </div>
        </div>
      </div>

      <div className="user-card__footer">
        <Button fullWidth onClick={() => onDetails(user)}>
          Подробнее
        </Button>
      </div>
    </article>
  );
}
