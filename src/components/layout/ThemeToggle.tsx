"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isNight = theme === "night";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isNight ? "Aktifkan mode siang" : "Aktifkan mode malam"}
      aria-pressed={isNight}
      className="relative inline-flex h-9 w-16 items-center rounded-full border border-white/50 bg-white/40 backdrop-blur-md transition-colors dark:border-white/10 dark:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
    >
      <span
        className={`absolute left-1 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow transition-transform duration-300 dark:bg-midnight-700 ${
          isNight ? "translate-x-7" : "translate-x-0"
        }`}
      >
        {isNight ? (
          <Moon size={16} className="text-indigo-200" />
        ) : (
          <Sun size={16} className="text-sky-500" />
        )}
      </span>
    </button>
  );
}
