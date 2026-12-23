"use client";

import { useEffect, useRef } from "react";

/**
 * "Particle scatter" from the reference reels: the SOFT7 logo mark drawn as
 * a few thousand dots sampled from the real logo file. On load the dots fly
 * in from a loose cloud and settle into the mark; the cursor blows them
 * apart and they spring back home.
 *
 * Canvas 2D, runs only while on screen. Cursor push needs a fine pointer.
 * Reduced motion: the mark is drawn once, settled, with no interaction.
 */

const MARK_SRC = "/brand/soft7-mark-512.png";
const STEP = 6; // sample every Nth pixel of the 512px mark
const RADIUS = 80; // cursor push radius, CSS px
const SPRING = 0.055;
const DAMPING = 0.84;

type P = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; a: number };

export default function ParticleMark({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let particles: P[] = [];
    let size = 0;
    let dpr = 1;
    let raf = 0;
    let visible = false;
    let color = ""; // read from the canvas text colour (accent-text token)
    const mouse = { x: -9999, y: -9999 };

    const readColor = () => {
      color = getComputedStyle(canvas).color;
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      ctx.fillStyle = color;
      for (const p of particles) {
        ctx.globalAlpha = p.a;
        ctx.fillRect(p.x - 0.9, p.y - 0.9, 1.8, 1.8);
      }
      ctx.globalAlpha = 1;
    };

    const step = () => {
      raf = 0;
      if (!visible) return;
      for (const p of particles) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < RADIUS * RADIUS) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / RADIUS) * 6;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
        p.vx = (p.vx + (p.hx - p.x) * SPRING) * DAMPING;
        p.vy = (p.vy + (p.hy - p.y) * SPRING) * DAMPING;
        p.x += p.vx;
        p.y += p.vy;
      }
      draw();
      raf = requestAnimationFrame(step);
    };

    const build = (img: HTMLImageElement) => {
      size = canvas.clientWidth;
      if (!size) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      const off = document.createElement("canvas");
      off.width = off.height = 512;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      o.drawImage(img, 0, 0, 512, 512);
      const data = o.getImageData(0, 0, 512, 512).data;
      const scale = size / 512;
      const next: P[] = [];
      for (let y = 0; y < 512; y += STEP) {
        for (let x = 0; x < 512; x += STEP) {
          const alpha = data[(y * 512 + x) * 4 + 3];
          if (alpha < 120) continue;
          const hx = (x + (Math.random() - 0.5) * 2) * scale;
          const hy = (y + (Math.random() - 0.5) * 2) * scale;
          const start = reduce
            ? { x: hx, y: hy }
            : {
                x: size / 2 + (Math.random() - 0.5) * size * 1.6,
                y: size / 2 + (Math.random() - 0.5) * size * 1.6,
              };
          next.push({ hx, hy, ...start, vx: 0, vy: 0, a: 0.55 + Math.random() * 0.45 });
        }
      }
      particles = next;
      readColor();
      draw();
      if (!reduce && visible && !raf) raf = requestAnimationFrame(step);
    };

    const img = new Image();
    img.src = MARK_SRC;
    img.onload = () => build(img);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduce && !raf && particles.length) raf = requestAnimationFrame(step);
    });
    io.observe(canvas);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    if (fine && !reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    // Re-colour on theme change; rebuild on resize.
    const mo = new MutationObserver(() => {
      readColor();
      draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const ro = new ResizeObserver(() => {
      if (img.complete && canvas.clientWidth !== size) build(img);
    });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`aspect-square text-accent-text ${className}`} />;
}
