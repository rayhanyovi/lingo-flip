// lib/useTheme.ts
"use client";

import { useEffect, useState, useCallback } from "react";

type Theme = "light" | "dark";
const LS_KEY = "theme";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "light";
    return (localStorage.getItem(LS_KEY) as Theme) || "light";
  });

  const apply = useCallback((t: Theme) => {
    const root = document.documentElement;
    root.setAttribute("data-theme", t);
    root.classList.toggle("dark", t === "dark");
  }, []);

  useEffect(() => {
    apply(theme);
    localStorage.setItem(LS_KEY, theme);
  }, [theme, apply]);

  return { theme, setTheme, isDark: theme === "dark" };
}
