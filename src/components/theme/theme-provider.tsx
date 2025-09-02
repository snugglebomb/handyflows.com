"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type ThemeMode = "light" | "dark" | "dim"; // keep "dim" for backward compat, map to dark

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Default to dark; respect prior choice if present
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = (localStorage.getItem("theme") as ThemeMode | null) || "dark";
      setTheme(stored === "dim" ? "dark" : stored);
      setMounted(true);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement; // Tailwind reads "dark" from an ancestor
    const body = document.body;
    const effective = theme === "dim" ? "dark" : theme;
    // Clear any lingering classes from previous implementation
    root.classList.remove("dark");
    body.classList.remove("dark", "light", "dim");
    if (effective === "dark") root.classList.add("dark");
    // Optional marker for custom styles/debugging
    body.dataset.theme = effective;
    localStorage.setItem("theme", effective);
  }, [theme, mounted]);

  if (!mounted) return null;

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
