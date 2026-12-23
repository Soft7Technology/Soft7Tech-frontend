"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

/**
 * Sun / moon theme switch for the main navigation.
 * - Which icon shows is decided by CSS tokens, so it is right on first paint.
 * - The new theme is revealed as a circle growing from the button
 *   (View Transitions API), instant with reduced motion or no API support.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      aria-label="Dark mode"
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`group relative inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-strong text-ink transition-colors duration-200 hover:border-accent-text hover:text-accent-text ${className}`}
    >
      {/* In dark mode show the sun (go light); in light mode the moon. */}
      <Sun
        aria-hidden="true"
        className="s7-logo-on-dark h-[18px] w-[18px] transition-transform duration-500 ease-s7-out group-hover:rotate-45 motion-reduce:transition-none"
      />
      <Moon
        aria-hidden="true"
        className="s7-logo-on-light h-[18px] w-[18px] transition-transform duration-500 ease-s7-out group-hover:-rotate-12 motion-reduce:transition-none"
      />
    </button>
  );
}
