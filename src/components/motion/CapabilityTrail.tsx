"use client";

import { useEffect, useRef } from "react";
import { ALL_SERVICES } from "@/data/capabilities";

/**
 * "Photo trail" from the reference reels, adapted: as the pointer moves
 * across its parent, tiles appear along the path and fade away. Until SOFT7
 * supplies real project screenshots, each tile names one of the nine real
 * services instead of showing an image (nothing invented).
 *
 * Fine pointers only, off with reduced motion, decorative (aria-hidden).
 * DOM is managed imperatively: no React re-render per mouse move.
 */

const SPACING = 120; // px of pointer travel between tiles
const MAX_TILES = 7;
const LIFE = 950; // ms a tile stays before fading

// Tile tones alternate between two token pairs. Both differ from the
// headline ink in either theme, so the headline stays readable where a
// tile passes behind it (an inverse tile would swallow the letters).
const TONES = ["bg-accent text-on-accent", "bg-surface-3 text-ink"];

export default function CapabilityTrail() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const host = layer?.parentElement;
    if (!layer || !host) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let last: { x: number; y: number } | null = null;
    let travelled = 0;
    let next = 0;
    const live: HTMLElement[] = [];

    const spawn = (x: number, y: number) => {
      const s = ALL_SERVICES[next % ALL_SERVICES.length];
      const tone = TONES[next % TONES.length];
      next += 1;

      const tile = document.createElement("div");
      tile.className = `s7-trail-tile ${tone}`;
      const rot = (Math.random() - 0.5) * 7;
      tile.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${rot}deg)`;

      const top = document.createElement("span");
      top.className = "s7-label opacity-70";
      top.textContent = s.group;
      const name = document.createElement("span");
      name.className = "font-display text-lg font-semibold leading-tight";
      name.textContent = s.short;
      tile.append(top, name);
      layer.appendChild(tile);
      live.push(tile);

      tile.animate(
        [
          { opacity: 0, scale: "0.82" },
          { opacity: 1, scale: "1" },
        ],
        { duration: 220, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "both" }
      );
      const out = tile.animate(
        [
          { opacity: 1, scale: "1" },
          { opacity: 0, scale: "0.94" },
        ],
        { duration: 420, delay: LIFE, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "forwards" }
      );
      out.finished
        .then(() => {
          tile.remove();
          const i = live.indexOf(tile);
          if (i >= 0) live.splice(i, 1);
        })
        .catch(() => tile.remove());

      while (live.length > MAX_TILES) live.shift()?.remove();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      // Only above the hero's dividing line (marked data-trail-stop).
      const stopEl = host.querySelector<HTMLElement>("[data-trail-stop]");
      const stop = stopEl ? stopEl.getBoundingClientRect().top - r.top : r.height;
      layer.style.clipPath = `inset(0 0 ${Math.max(r.height - stop, 0)}px 0)`;
      if (y > stop) {
        onLeave();
        return;
      }
      if (last) travelled += Math.hypot(x - last.x, y - last.y);
      last = { x, y };
      if (travelled >= SPACING) {
        travelled = 0;
        spawn(x, y);
      }
    };
    function onLeave() {
      last = null;
      travelled = 0;
    }

    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      live.forEach((t) => t.remove());
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    />
  );
}
