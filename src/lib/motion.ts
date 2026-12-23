/**
 * Motion tokens for JS animation (GSAP / Web Animations).
 * Mirrors the CSS tokens in globals.css (--ease-s7-*, --dur-*): change both.
 *
 * Principles
 * - Motion explains the story (structure assembling, separating, connecting);
 *   nothing moves just to decorate.
 * - One easing family: fast out, long settle. No bounce, no spin loops.
 * - Every animated element is complete and readable with motion off.
 */

export const EASE = {
  out: "cubic-bezier(0.16, 1, 0.3, 1)",
  inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
} as const;

/** Same curves as arrays, for libraries that take bezier points. */
export const EASE_POINTS = {
  out: [0.16, 1, 0.3, 1],
  inOut: [0.65, 0, 0.35, 1],
} as const;

/** Durations in milliseconds. */
export const DUR = {
  fast: 160,
  base: 320,
  slow: 720,
  cinematic: 1200,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
