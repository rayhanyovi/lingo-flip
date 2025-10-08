// components/ThemeToggle.tsx
"use client";

import { useTheme } from "@/hooks/useTheme";
import ToggleSwitch from "./ui/Toggle";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="neo-surface neo-border rounded-[var(--radius-md)] px-2 py-1 inline-flex items-center gap-2">
      <ToggleSwitch
        id="theme-toggle"
        aria-label="Toggle dark mode"
        checked={theme === "dark"}
        onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
      />
      <span className="text-sm text-[color:var(--muted)]" aria-live="polite">
        {theme === "dark" ? "Dark" : "Light"}
      </span>
    </div>
  );
}
