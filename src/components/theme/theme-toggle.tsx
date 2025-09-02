"use client";
import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  function handleToggle() {
    if (theme === "light") setTheme("dark");
    else setTheme("light");
  }

  return (
    <button
      aria-label="Toggle theme"
      aria-pressed={theme !== "light"}
      tabIndex={0}
      onClick={handleToggle}
      className="rounded-lg p-2 border border-white/10 hover:bg-white/5 transition focus:outline-none focus:ring-2"
      style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.03), 0 0 16px -8px var(--accent)" }}
    >
      {theme === "light" ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
      )}
    </button>
  );
}
