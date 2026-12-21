
import { useEffect, useState } from "react";
import DashboardStats from "../components/DashboardStats.jsx";
import { getUsers } from "../api/users.js";

const FAVORITES_KEY = "dashboard-favorites";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [favorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    getUsers()
      .then(setUsers)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="dashboard-message">Загрузка аналитики...</div>;
  }

  return (
    <DashboardStats
      users={users}
      favoritesCount={favorites.length}
    />
  );
}

