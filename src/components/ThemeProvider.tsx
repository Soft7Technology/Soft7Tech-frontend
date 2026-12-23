"use client";

import { useCallback, useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "soft7-theme";
const THEME_EVENT = "soft7-theme-change";

function getSnapshot(): Theme {
  if (typeof document === "undefined") return "dark";
  const attr = document.documentElement.getAttribute("data-theme");
  return attr === "light" ? "light" : "dark";
}

function getServerSnapshot(): Theme {
  return "dark";
}

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onMediaChange = (e: MediaQueryListEvent) => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        document.documentElement.setAttribute(
          "data-theme",
          e.matches ? "dark" : "light"
        );
        callback();
      }
    } catch {
      // ignore storage errors
    }
  };

  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  media.addEventListener("change", onMediaChange);

  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
    media.removeEventListener("change", onMediaChange);
  };
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  /**
   * Switch theme. With an `origin` point (the toggle's centre) and a browser
   * that supports View Transitions, the new theme is revealed as a circle
   * growing from that point; otherwise it changes instantly.
   */
  const setTheme = useCallback(
    (next: Theme, origin?: { x: number; y: number }) => {
      if (typeof document === "undefined") return;

      const apply = () => {
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // ignore storage errors
        }
        window.dispatchEvent(new Event(THEME_EVENT));
      };

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!origin || reduceMotion || !document.startViewTransition) {
        apply();
        return;
      }

      const radius = Math.hypot(
        Math.max(origin.x, window.innerWidth - origin.x),
        Math.max(origin.y, window.innerHeight - origin.y)
      );
      const transition = document.startViewTransition(apply);
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${origin.x}px ${origin.y}px)`,
                `circle(${radius}px at ${origin.x}px ${origin.y}px)`,
              ],
            },
            {
              duration: 640,
              easing: "cubic-bezier(0.65, 0, 0.35, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {
          // transition skipped: the theme is already applied
        });
    },
    []
  );

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      setTheme(getSnapshot() === "dark" ? "light" : "dark", origin);
    },
    [setTheme]
  );

  return { theme, setTheme, toggleTheme };
}
