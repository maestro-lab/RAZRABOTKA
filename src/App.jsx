
import { Navigate, Route, Routes } from "react-router-dom";

import MainLayout from "./layouts/MainLayout.jsx";
import Home from "./pages/Home.jsx";
import Users from "./pages/Users.jsx";
import Favorites from "./pages/Favorites.jsx";
import UserDetails from "./pages/UserDetails.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/users/:id" element={<UserDetails />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
