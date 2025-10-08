// components/ThemeToggle.tsx
"use client";

import React from "react";
import { useTheme } from "@/hooks/useTheme";
import ToggleSwitch from "./ui/Toggle";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="neo-surface neo-border rounded-[var(--radius-md)] px-2 py-1 inline-flex items-center gap-2">
      {mounted ? (
        <ToggleSwitch
          id="theme-toggle"
          aria-label="Toggle dark mode"
          checked={theme === "dark"}
          onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
        />
      ) : (
        // Render a non-interactive placeholder during SSR/initial hydrate to avoid attribute mismatches
        <div
          id="theme-toggle"
          aria-label="Toggle dark mode"
          aria-hidden
          className="toggle-wrapper"
        />
      )}
      <span
        className="text-sm text-[color:var(--muted)]"
        aria-live="polite"
        suppressHydrationWarning
      >
        {mounted ? (theme === "dark" ? "Dark" : "Light") : ""}
      </span>
    </div>
  );
}
