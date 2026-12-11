import { useEffect, useLayoutEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";

type Theme = "light" | "dark";
const darkModeQuery = "(prefers-color-scheme: dark)";

function getPreferredTheme(): Theme {
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia(darkModeQuery).matches ? "dark" : "light";
}

export default function ThemeToggle() {
  const { t } = useTranslation();
  const [theme, setTheme] = useState(getPreferredTheme);
  const label = t(theme === "dark" ? "portfolio.lightMode" : "portfolio.darkMode");

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    const systemTheme = window.matchMedia(darkModeQuery);
    const syncTheme = () => setTheme(getPreferredTheme());
    const syncStoredTheme = (event: StorageEvent) => {
      if (event.key === "theme" || event.key === null) syncTheme();
    };
    systemTheme.addEventListener("change", syncTheme);
    window.addEventListener("storage", syncStoredTheme);
    return () => {
      systemTheme.removeEventListener("change", syncTheme);
      window.removeEventListener("storage", syncStoredTheme);
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="portfolio-theme-button"
      aria-label={label}
      title={label}
    >
      {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
    </button>
  );
}
