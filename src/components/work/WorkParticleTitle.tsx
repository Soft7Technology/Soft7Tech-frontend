"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

interface WorkParticleTitleProps {
  /** Heading level for accessibility */
  as?: "h1" | "h2";
  titleId?: string;
  eyebrow?: string;
  manifesto?: string;
}

/**
 * Interactive particle-disintegrating oversized lowercase "work" display header
 * inspired by Outcrowd's aery.io/work concept, calibrated to SOFT7's green
 * brand palette and Light/Dark themes.
 */
export default function WorkParticleTitle({
  as = "h2",
  titleId = "work-title",
  eyebrow = "SELECTED WORK",
  manifesto = "WE CRAFT BOLD DIGITAL EXPERIENCES, BLENDING STRATEGY, DESIGN AND TECHNOLOGY TO HELP BRANDS BUILD, EVOLVE AND GROW.",
}: WorkParticleTitleProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let particles: Particle[] = [];
    let rafId = 0;
    const mouse = { x: -9999, y: -9999, active: false };

    const getPalette = () => {
      const isDark =
        document.documentElement.getAttribute("data-theme") === "dark";
      return isDark
        ? ["#9FE870", "#2CC84D", "#4ADE80", "#10B981"]
        : ["#063B2B", "#0A3D2C", "#059669", "#2CC84D"];
    };

    const buildParticles = () => {
      const width = wrap.clientWidth || 900;
      const height = wrap.clientHeight || 340;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      // Offscreen sample canvas
      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const octx = off.getContext("2d");
      if (!octx) return;

      const computedFont = getComputedStyle(wrap).fontFamily || "sans-serif";
      const fontSize = Math.min(Math.max(width * 0.35, 138), 400);

      octx.clearRect(0, 0, width, height);
      octx.font = `700 ${fontSize}px ${computedFont}`;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillStyle = "#000000";
      octx.fillText("work", width / 2, height / 2);

      const img = octx.getImageData(0, 0, width, height).data;
      const step = width < 640 ? 4 : 5;
      const rawPoints: { x: number; y: number }[] = [];
      let minX = width;
      let maxX = 0;
      let minY = height;
      let maxY = 0;

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const alpha = img[(y * width + x) * 4 + 3];
          if (alpha > 110) {
            rawPoints.push({ x, y });
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      if (rawPoints.length === 0) {
        particles = [];
        return;
      }

      // Optically center the exact glyph bounding box inside the canvas
      const glyphCenterX = (minX + maxX) / 2;
      const glyphCenterY = (minY + maxY) / 2;
      const shiftX = width / 2 - glyphCenterX;
      const shiftY = height / 2 - glyphCenterY;
      const spanX = Math.max(maxX - minX, 1);

      const palette = getPalette();
      const pSize = width < 640 ? 2.0 : 2.6;

      // Smoothly interpolate between brand green stops instead of hard vertical bands
      const sampleColor = (t: number) => {
        const scaled = t * (palette.length - 1);
        const idx = Math.min(Math.floor(scaled), palette.length - 2);
        const frac = scaled - idx;
        const c1 = parseInt(palette[idx].slice(1), 16);
        const c2 = parseInt(palette[idx + 1].slice(1), 16);
        const r = Math.round(((c1 >> 16) & 255) * (1 - frac) + ((c2 >> 16) & 255) * frac);
        const g = Math.round(((c1 >> 8) & 255) * (1 - frac) + ((c2 >> 8) & 255) * frac);
        const b = Math.round((c1 & 255) * (1 - frac) + (c2 & 255) * frac);
        return `rgb(${r}, ${g}, ${b})`;
      };

      particles = rawPoints.map((pt) => {
        const ox = pt.x + shiftX;
        const oy = pt.y + shiftY;
        const normX = THREE_CLAMP((pt.x - minX) / spanX, 0, 1);
        return {
          x: ox,
          y: oy,
          ox,
          oy,
          vx: 0,
          vy: 0,
          size: pSize,
          color: sampleColor(normX),
        };
      });
    };

    const renderFrame = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const radius = width < 640 ? 60 : 95;
      const radiusSq = radius * radius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReduced && mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < radiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) * 10;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        // Spring back to origin
        p.vx += (p.ox - p.x) * 0.085;
        p.vy += (p.oy - p.y) * 0.085;
        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    // Wait for Space Grotesk font to be ready before sampling
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        buildParticles();
        if (prefersReduced) renderFrame();
      });
    } else {
      buildParticles();
    }
    renderFrame();

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const onPointerLeave = () => {
      mouse.active = false;
    };

    const onResize = () => {
      buildParticles();
      if (prefersReduced) renderFrame();
    };

    const observer = new MutationObserver(() => {
      buildParticles();
      if (prefersReduced) renderFrame();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, []);

  const HeadingTag = as;

  return (
    <div className="relative flex flex-col items-center text-center pt-4 pb-10 sm:pb-14">
      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-text mb-1">
        {eyebrow}
      </span>

      <HeadingTag id={titleId} className="sr-only">
        Selected work. Built with purpose.
      </HeadingTag>

      {/* Interactive Particle "work" Canvas */}
      <div
        ref={wrapRef}
        aria-hidden="true"
        className="font-display w-full max-w-6xl h-[185px] sm:h-[290px] lg:h-[370px] cursor-crosshair select-none"
      >
        <canvas ref={canvasRef} className="block w-full h-full" />
      </div>

      {/* Centered Uppercase Monospace Manifesto */}
      <p className="mt-2 max-w-[54ch] font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] leading-relaxed text-ink-2">
        {manifesto}
      </p>

      {/* Subtle Ambient Emerald Mesh Hairline Accent */}
      <div
        aria-hidden="true"
        className="mt-8 w-48 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[var(--s7-brand-green,#2CC84D)] to-transparent opacity-60"
      />
    </div>
  );
}

function THREE_CLAMP(val: number, min: number, max: number) {
  return Math.min(Math.max(val, min), max);
}
