"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export function SolintThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("solint-theme");
    const initial: Theme = saved === "dark" ? "dark" : "light";
    document.documentElement.dataset.solintTheme = initial;
    setTheme(initial);
    setReady(true);
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.solintTheme = next;
    window.localStorage.setItem("solint-theme", next);
    setTheme(next);
  };

  return (
    <>
      {children}
      <button type="button" className="solint-theme-toggle" onClick={toggleTheme} aria-label="Cambiar tema">
        <span className="solint-theme-toggle-icon">
          {ready && theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}
        </span>
        <span className="solint-theme-toggle-copy">
          <strong>{ready && theme === "dark" ? "Modo claro" : "Modo oscuro"}</strong>
          <small>{ready && theme === "dark" ? "Tema principal" : "Vista alternativa"}</small>
        </span>
      </button>
    </>
  );
}
