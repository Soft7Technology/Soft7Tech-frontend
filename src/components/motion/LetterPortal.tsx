"use client";

import { useEffect, useRef } from "react";

/**
 * Loading screen: "letter portal" from the reference reels. The page opens
 * on a solid panel reading SOFT7; once the fonts are ready the letters turn
 * into windows onto the real site underneath, then the view zooms through
 * one letter until the panel is gone.
 *
 * - Server-rendered so it covers the first paint (shown only with JS, see
 *   the .js rules); the head script adds .s7-portal-skip when it has
 *   already played this session or the visitor prefers reduced motion.
 * - Canvas: fill the panel, cut the word out (destination-out), then scale
 *   the word around a point inside one of its letters.
 */

const WORD = "SOFT7";
const HOLD_MS = 450;
const ZOOM_MS = 1300;
const KEY = "s7-portal";

export default function LetterPortal() {
  const rootRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const word = wordRef.current;
    const canvas = canvasRef.current;
    const html = document.documentElement;
    if (!root || !word || !canvas) return;
    if (html.classList.contains("s7-portal-skip")) return;

    let raf = 0;
    let cancelled = false;
    const finish = () => {
      root.style.display = "none";
      html.style.overflow = "";
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {}
    };
    html.style.overflow = "hidden";

    const run = async () => {
      await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]);
      await new Promise((r) => setTimeout(r, HOLD_MS));
      if (cancelled) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return finish();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      const cs = getComputedStyle(word);
      const panel = getComputedStyle(root).backgroundColor;
      const rect = word.getBoundingClientRect();
      const font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const paint = (s: number, ox: number, oy: number) => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = panel;
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = "destination-out";
        ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox * (1 - s), dpr * oy * (1 - s));
        ctx.font = font;
        ctx.letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(WORD, cx, cy);
      };

      // Find a point inside a letter near the centre of the word, to zoom into.
      paint(1, 0, 0);
      const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const inLetter = (x: number, y: number) => {
        const px = Math.round(x * dpr);
        const py = Math.round(y * dpr);
        if (px < 0 || py < 0 || px >= canvas.width || py >= canvas.height) return false;
        return img[(py * canvas.width + px) * 4 + 3] < 10;
      };
      // Zoom into the middle of the thickest stroke: the longest run of
      // letter pixels across the word's centre line, then the middle of the
      // vertical run at that x.
      let ox = cx;
      let best = 0;
      let runStart = -1;
      for (let x = rect.left; x <= rect.right; x += 1) {
        if (inLetter(x, cy)) {
          if (runStart < 0) runStart = x;
        } else if (runStart >= 0) {
          if (x - runStart > best) {
            best = x - runStart;
            ox = (runStart + x) / 2;
          }
          runStart = -1;
        }
      }
      let top = cy;
      let bottom = cy;
      while (top > rect.top && inLetter(ox, top - 1)) top -= 1;
      while (bottom < rect.bottom && inLetter(ox, bottom + 1)) bottom += 1;
      const oy = (top + bottom) / 2;

      // Letters become windows onto the site.
      word.style.visibility = "hidden";
      canvas.style.visibility = "visible";
      // The canvas now paints the panel; the element behind must not.
      root.style.background = "transparent";

      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - start) / ZOOM_MS, 1);
        const eased = p * p * p; // ease in: slow start, rush through the letter
        paint(1 + eased * 140, ox, oy);
        // Fade the panel away over the last quarter, so it never cuts.
        canvas.style.opacity = String(Math.min(1, (1 - p) / 0.25));
        if (p < 1) raf = requestAnimationFrame(tick);
        else finish();
      };
      raf = requestAnimationFrame(tick);
    };
    run();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      html.style.overflow = "";
    };
  }, []);

  return (
    <div ref={rootRef} className="s7-portal" aria-hidden="true">
      <span ref={wordRef} className="s7-portal-word font-display font-bold">
        {WORD}
      </span>
      <canvas ref={canvasRef} className="s7-portal-canvas" />
    </div>
  );
}
