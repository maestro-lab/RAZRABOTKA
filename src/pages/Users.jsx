
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getUsers } from "../api/users.js";
import { Button, Input } from "../ui-kit/components/index.js";

const PAGE_SIZE = 10;
const FAVORITES_KEY = "dashboard-favorites";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("fullName");
  const [sortOrder, setSortOrder] = useState("asc");
  const [page, setPage] = useState(1);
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
      .then(setUsers)
      .catch((err) => setError(err.message || "Ошибка загрузки пользователей"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const filteredUsers = useMemo(() => {
    const query = search.toLowerCase().trim();

    const result = users.filter((user) =>
      `${user.fullName} ${user.email} ${user.country} ${user.city}`
        .toLowerCase()
        .includes(query)
    );

    result.sort((a, b) => {
      let comparison = 0;

      if (sortBy === "age") {
        comparison = a.age - b.age;
      } else {
        comparison = String(a[sortBy]).localeCompare(String(b[sortBy]));
      }

      return sortOrder === "asc" ? comparison : -comparison;
    });

    return result;
  }, [users, search, sortBy, sortOrder]);

  const totalPages = Math.ceil(filteredUsers.length / PAGE_SIZE);

  const visibleUsers = filteredUsers.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  function changeSort(field) {
    if (sortBy === field) {
      setSortOrder((current) => current === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }

    setPage(1);
  }

  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function sortLabel(field, label) {
    if (sortBy !== field) return label;
    return `${label} ${sortOrder === "asc" ? "↑" : "↓"}`;
  }

  if (loading) {
    return <div className="dashboard-message">Загрузка пользователей...</div>;
  }

  if (error) {
    return (
      <div className="dashboard-message dashboard-error">
        <p>{error}</p>
        <Button onClick={() => window.location.reload()}>Повторить</Button>
      </div>
    );
  }

  return (
    <section className="users-table-page">
      <div className="table-heading">
        <div>
          <h2>Все пользователи</h2>
          <p>Управление и просмотр пользовательской базы</p>
        </div>

        <div className="table-total">
          <strong>{filteredUsers.length}</strong>
          <span>пользователей</span>
        </div>
      </div>

      <div className="table-toolbar">
        <div className="table-search">
          <Input
            placeholder="Поиск по имени, email или стране..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
          />
        </div>

        <Button
          variant="secondary"
          onClick={() => {
            setSearch("");
            setPage(1);
          }}
        >
          Сбросить поиск
        </Button>
      </div>

      <div className="users-table-wrapper">
        <table className="users-table">
          <thead>
            <tr>
              <th>Пользователь</th>
              <th>
                <button onClick={() => changeSort("email")}>
                  {sortLabel("email", "Email")}
                </button>
              </th>
              <th>
                <button onClick={() => changeSort("age")}>
                  {sortLabel("age", "Возраст")}
                </button>
              </th>
              <th>
                <button onClick={() => changeSort("country")}>
                  {sortLabel("country", "Страна")}
                </button>
              </th>
              <th>Статус</th>
              <th>Действия</th>
            </tr>
          </thead>

          <tbody>
            {visibleUsers.map((user) => (
              <tr key={user.id}>
                <td>
                  <div className="table-user">
                    <img src={user.picture} alt={user.fullName} />
                    <div>
                      <strong>{user.fullName}</strong>
                      <span>{user.city}</span>
                    </div>
                  </div>
                </td>

                <td>{user.email}</td>
                <td>{user.age} лет</td>
                <td>{user.country}</td>

                <td>
                  <span className="table-status">
                    {user.gender === "male" ? "Мужчина" : "Женщина"}
                  </span>
                </td>

                <td>
                  <div className="table-actions">
                    <button
                      className={`table-favorite ${favorites.includes(user.id) ? "is-favorite" : ""}`}
                      onClick={() => toggleFavorite(user.id)}
                      title="Избранное"
                    >
                      {favorites.includes(user.id) ? "★" : "☆"}
                    </button>

                    <Link
                      className="table-details-link"
                      to={`/users/${user.id}`}
                    >
                      Открыть
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {visibleUsers.length === 0 && (
          <div className="dashboard-message">
            Пользователи не найдены.
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="dashboard-pagination">
          <Button
            variant="secondary"
            disabled={page === 1}
            onClick={() => setPage((current) => current - 1)}
          >
            Назад
          </Button>

          <span>Страница {page} из {totalPages}</span>

          <Button
            variant="secondary"
            disabled={page === totalPages}
            onClick={() => setPage((current) => current + 1)}
          >
            Далее
          </Button>
        </div>
      )}
    </section>
  );
}
