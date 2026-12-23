"use client";

import { useEffect, useRef } from "react";

/**
 * "Sunset scroll" from the reference reels. As this block enters the
 * screen its background moves from the page colour to the opposite theme
 * (ivory to forest in light mode, forest to ivory in dark mode). Once past
 * halfway, the content inside switches to the opposite theme's tokens, so
 * text and accents stay legible on the new background.
 *
 * The theme flip is a DOM attribute written directly (no React state), so
 * scrolling never re-renders the sections inside.
 * Reduced motion: starts in the finished state, no colour change on scroll.
 */
export default function SunsetScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const content = contentRef.current;
    if (!el || !content) return;
    const html = document.documentElement;
    let night = false;

    const apply = () => {
      if (night) content.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
      else delete content.dataset.theme;
    };
    // Follow theme toggles while the block is in its night state.
    const mo = new MutationObserver(apply);
    mo.observe(html, { attributes: true, attributeFilter: ["data-theme"] });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--sun", "1");
      night = true;
      apply();
      return () => mo.disconnect();
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      // 0 when the block's top is at 85% of the screen, 1 at 35%.
      const p = Math.min(Math.max((vh * 0.85 - top) / (vh * 0.5), 0), 1);
      el.style.setProperty("--sun", p.toFixed(3));
      if (p >= 0.5 !== night) {
        night = p >= 0.5;
        apply();
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="s7-sunset">
      <div ref={contentRef} className="s7-sunset-content">
        {children}
      </div>
    </div>
  );
}
