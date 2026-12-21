
import { useTheme } from "../theme/ThemeContext.jsx";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      role="switch"
      aria-checked={theme === "dark"}
      aria-label="Переключить тему"
    >
      <span className="theme-toggle__thumb">
        {theme === "dark" ? "🌙" : "☀️"}
      </span>
    </button>
  );
}
