"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle light and dark mode"
      className="relative h-8 w-16 shrink-0 cursor-pointer rounded-full border border-border bg-muted"
    >
      <span className="absolute left-1 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full bg-background shadow transition-transform duration-300 dark:translate-x-7">
        <Moon className="absolute size-5 transition-all duration-300 dark:rotate-90 dark:scale-0" />
        <Sun className="absolute size-5 -rotate-90 scale-0 transition-all duration-300 dark:rotate-0 dark:scale-100" />
      </span>
    </button>
  );
}