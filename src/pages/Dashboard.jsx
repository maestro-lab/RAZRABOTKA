
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Input } from "../ui-kit/components/index.js";
import { getUsers } from "../api/users.js";
import UserCard from "../components/UserCard.jsx";

const PAGE_SIZE = 12;
const FAVORITES_KEY = "dashboard-favorites";

export default function Dashboard({ mode = "all" }) {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("all");
  const [country, setCountry] = useState("all");
  const [minAge, setMinAge] = useState("");
  const [maxAge, setMaxAge] = useState("");
  const [sortBy, setSortBy] = useState("name");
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
      .catch((err) => {
        console.error(err);
        setError(err.message || "Не удалось загрузить пользователей.");
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const countries = useMemo(
    () => [...new Set(users.map((user) => user.country))].sort(),
    [users]
  );

  const filteredUsers = useMemo(() => {
    const query = search.toLowerCase().trim();

    return users.filter((user) => {
      const matchesSearch =
        user.fullName.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query);

      const matchesGender = gender === "all" || user.gender === gender;
      const matchesCountry = country === "all" || user.country === country;
      const matchesMinAge = minAge === "" || user.age >= Number(minAge);
      const matchesMaxAge = maxAge === "" || user.age <= Number(maxAge);
      const matchesFavorite = mode !== "favorites" || favorites.includes(user.id);

      return (
        matchesSearch &&
        matchesGender &&
        matchesCountry &&
        matchesMinAge &&
        matchesMaxAge &&
        matchesFavorite
      );
    });
  }, [users, search, gender, country, minAge, maxAge, favorites, mode]);

  const sortedUsers = useMemo(() => {
    const result = [...filteredUsers];

    result.sort((a, b) => {
      let comparison = 0;

      if (sortBy === "name") {
        comparison = a.fullName.localeCompare(b.fullName);
      } else if (sortBy === "age") {
        comparison = a.age - b.age;
      } else if (sortBy === "country") {
        comparison = a.country.localeCompare(b.country);
      }

      return sortOrder === "asc" ? comparison : -comparison;
    });

    return result;
  }, [filteredUsers, sortBy, sortOrder]);

  const totalPages = Math.ceil(sortedUsers.length / PAGE_SIZE);
  const visibleUsers = sortedUsers.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function resetFilters() {
    setSearch("");
    setGender("all");
    setCountry("all");
    setMinAge("");
    setMaxAge("");
    setSortBy("name");
    setSortOrder("asc");
    setPage(1);
  }

  function changePage(nextPage) {
    setPage(Math.max(1, Math.min(nextPage, totalPages)));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const heading =
    mode === "favorites" ? "Избранные пользователи" :
    mode === "home" ? "Обзор пользователей" :
    "Все пользователи";

  return (
    <>
      <section className="dashboard-stats">
        <div className="stat-card">
          <span>Всего пользователей</span>
          <strong>{users.length}</strong>
        </div>

        <div className="stat-card">
          <span>Избранное</span>
          <strong>{favorites.length}</strong>
        </div>

        <div className="stat-card">
          <span>Найдено</span>
          <strong>{sortedUsers.length}</strong>
        </div>
      </section>

      <div className="users-heading">
        <h2>{heading}</h2>
        <div className="users-actions">
          <span>{sortedUsers.length} записей</span>
          <Link className="dashboard-favorites-link" to="/favorites">
            Перейти в избранное
          </Link>
        </div>
      </div>

      <section className="dashboard-filters">
        <div className="filter-search">
          <Input
            placeholder="Поиск по имени или email..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="gender-filter">Пол</label>
          <select
            id="gender-filter"
            value={gender}
            onChange={(event) => {
              setGender(event.target.value);
              setPage(1);
            }}
          >
            <option value="all">Любой</option>
            <option value="male">Мужской</option>
            <option value="female">Женский</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="country-filter">Страна</label>
          <select
            id="country-filter"
            value={country}
            onChange={(event) => {
              setCountry(event.target.value);
              setPage(1);
            }}
          >
            <option value="all">Все страны</option>
            {countries.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="min-age">Возраст от</label>
          <input
            id="min-age"
            type="number"
            min="0"
            max="100"
            placeholder="От"
            value={minAge}
            onChange={(event) => {
              setMinAge(event.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="max-age">Возраст до</label>
          <input
            id="max-age"
            type="number"
            min="0"
            max="100"
            placeholder="До"
            value={maxAge}
            onChange={(event) => {
              setMaxAge(event.target.value);
              setPage(1);
            }}
          />
        </div>

        <Button variant="secondary" onClick={resetFilters}>
          Сбросить
        </Button>
      </section>

      <section className="dashboard-sorting">
        <div className="filter-group">
          <label htmlFor="sort-by">Сортировать по</label>
          <select
            id="sort-by"
            value={sortBy}
            onChange={(event) => {
              setSortBy(event.target.value);
              setPage(1);
            }}
          >
            <option value="name">Имени</option>
            <option value="age">Возрасту</option>
            <option value="country">Стране</option>
          </select>
        </div>

        <Button
          variant="secondary"
          onClick={() => {
            setSortOrder((current) => current === "asc" ? "desc" : "asc");
            setPage(1);
          }}
        >
          {sortOrder === "asc" ? "↑ По возрастанию" : "↓ По убыванию"}
        </Button>
      </section>

      {loading && (
        <div className="dashboard-message">Загрузка пользователей...</div>
      )}

      {error && (
        <div className="dashboard-message dashboard-error">
          <p>{error}</p>
          <Button onClick={() => window.location.reload()}>Повторить</Button>
        </div>
      )}

      {!loading && !error && (
        <>
          {visibleUsers.length > 0 ? (
            <section className="users-grid">
              {visibleUsers.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  isFavorite={favorites.includes(user.id)}
                  onToggleFavorite={toggleFavorite}
                  onDetails={() => navigate(`/users/${user.id}`)}
                />
              ))}
            </section>
          ) : (
            <div className="dashboard-message">
              {mode === "favorites"
                ? "В избранном пока нет пользователей."
                : "Пользователи не найдены. Измените фильтры."}
            </div>
          )}

          {totalPages > 1 && (
            <nav className="dashboard-pagination" aria-label="Пагинация">
              <Button
                variant="secondary"
                disabled={page === 1}
                onClick={() => changePage(page - 1)}
              >
                Назад
              </Button>

              <span>Страница {page} из {totalPages}</span>

              <Button
                variant="secondary"
                disabled={page === totalPages}
                onClick={() => changePage(page + 1)}
              >
                Далее
              </Button>
            </nav>
          )}
        </>
      )}
    </>
  );
}
