"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const STORAGE_KEY = "espindola-bio-theme";

/** Alterna claro/escuro só na página da bio e lembra a escolha. */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const root = document.getElementById("bio");
    const current = root?.getAttribute("data-theme");
    if (current === "light" || current === "dark") {
      setTheme(current);
      return;
    }
    setTheme(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.getElementById("bio")?.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // navegação privada: só não lembra a escolha
    }
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="bio-toggle"
      onClick={toggle}
      aria-label={isDark ? "Mudar para o tema claro" : "Mudar para o tema escuro"}
      aria-pressed={isDark}
    >
      <span className="bio-toggle__icon bio-toggle__icon--sun" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
        </svg>
      </span>
      <span className="bio-toggle__icon bio-toggle__icon--moon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8Z" />
        </svg>
      </span>
    </button>
  );
}
