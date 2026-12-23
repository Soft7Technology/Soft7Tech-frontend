"use client";

import { useMemo } from "react";
import { useTheme } from "@/components/ThemeProvider";

export type SceneTokens = {
  fog: string;
  ambient: string;
  key: string;
  rim: string;
  stone: string;
  stone2: string;
  metal: string;
  accent: string;
  isLight: boolean;
};

/**
 * Reads the --scene-* tokens from globals.css for the current theme, so the
 * 3D scene follows the design system instead of holding its own colours.
 */
export function useSceneTokens(): SceneTokens {
  const { theme } = useTheme();

  return useMemo(() => {
    const isLight = theme === "light";
    if (typeof document === "undefined") {
      return {
        fog: "", ambient: "", key: "", rim: "", stone: "", stone2: "",
        metal: "", accent: "", isLight,
      };
    }
    const cs = getComputedStyle(document.documentElement);
    const v = (name: string) => cs.getPropertyValue(name).trim();
    return {
      fog: v("--scene-fog"),
      ambient: v("--scene-ambient"),
      key: v("--scene-key"),
      rim: v("--scene-rim"),
      stone: v("--scene-stone"),
      stone2: v("--scene-stone-2"),
      metal: v("--scene-metal"),
      accent: v("--s7-signal"),
      isLight,
    };
  }, [theme]);
}
