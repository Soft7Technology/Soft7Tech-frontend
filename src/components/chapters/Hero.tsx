"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import { COMPANY } from "@/data/company";

/**
 * Chapter 01: Introduction. "The Kinetic Monolith", direction A: Seven Strata.
 *
 * Layers (back to front):
 *   1. "IDEAS DESERVE"            headline lines behind the monolith
 *                                 (phones: all lines in front, monolith
 *                                 softened into a backdrop)
 *   2. the monolith               still poster first, WebGL on capable screens
 *   3. "BETTER TECHNOLOGY."       headline lines in front of it
 *   4. statement, CTAs, scroll cue
 *
 * Motion (all skipped with prefers-reduced-motion):
 *   - dot matrix reveal of the monolith on load (CSS)
 *   - headline lines rise from a mask once (CSS)
 *   - "follow text": lines lean towards the pointer at different depths
 *   - "flashlight": a light follows the pointer across the stone (WebGL)
 *   - scroll: the monolith turns and its strata start to fan out
 */

const StrataScene = dynamic(() => import("@/components/structure/StrataScene"), {
  ssr: false,
});

// Rendered stills of the same scene: shown instantly, kept on phones,
// low-power devices and with reduced motion.
const POSTERS = {
  dark: {
    desktop: "/structure/strata-dark-desktop.webp",
    mobile: "/structure/strata-dark-mobile.webp",
  },
  light: {
    desktop: "/structure/strata-light-desktop.webp",
    mobile: "/structure/strata-light-mobile.webp",
  },
} as const;

function canRun3D(): boolean {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get("force3d") === "1") return true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (!window.matchMedia("(min-width: 768px)").matches) return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  if ((navigator.hardwareConcurrency ?? 8) < 4) return false;
  try {
    const c = document.createElement("canvas");
    return !!c.getContext("webgl2");
  } catch {
    return false;
  }
}

function Poster({ theme }: { theme: "dark" | "light" }) {
  const p = POSTERS[theme];
  return (
    <picture className={theme === "dark" ? "s7-logo-on-dark" : "s7-logo-on-light"}>
      <source media="(max-width: 767px)" srcSet={p.mobile} />
      <img
        src={p.desktop}
        alt=""
        width={1440}
        height={900}
        loading="eager"
        fetchPriority={theme === "dark" ? "high" : "auto"}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
    </picture>
  );
}

const BACK_LINES = ["Ideas", "Deserve"];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [use3D, setUse3D] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);

  // Decide on WebGL after first paint, when the browser is idle.
  useEffect(() => {
    const decide = () => setUse3D(canRun3D());
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
    };
    if (w.requestIdleCallback) w.requestIdleCallback(decide, { timeout: 1500 });
    else setTimeout(decide, 600);
  }, []);

  // Scroll progress (0..1 while the hero leaves) and on-screen state.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      progressRef.current = Math.min(Math.max(-r.top / (r.height || 1), 0), 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), {
      rootMargin: "120px",
    });
    io.observe(el);
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  // Pointer: feeds the WebGL light and the headline's "follow" lean.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.setProperty("--px", cx.toFixed(4));
      el.style.setProperty("--py", cy.toFixed(4));
      pointerRef.current = { x: cx, y: -cy };
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="introduction"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-surface-0 pt-[var(--nav-h)]"
    >
      <h1 id="hero-title" className="sr-only">
        {COMPANY.statement}
      </h1>

      {/* 2. The monolith (z-20): poster, then WebGL once it has drawn. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 max-sm:opacity-55">
        <div className="s7-dot-reveal absolute inset-0">
          <div
            className={`absolute inset-0 transition-opacity duration-700 ${
              ready ? "opacity-0" : "opacity-100"
            }`}
          >
            <Poster theme="dark" />
            <Poster theme="light" />
          </div>
          {use3D && (
            <div
              className={`absolute inset-0 transition-opacity duration-700 ${
                ready ? "opacity-100" : "opacity-0"
              }`}
            >
              <StrataScene
                progressRef={progressRef}
                pointerRef={pointerRef}
                active={active}
                onReady={() => setReady(true)}
              />
            </div>
          )}
        </div>
        <div className="s7-dot-field absolute inset-0 [mask-image:radial-gradient(ellipse_45%_60%_at_68%_50%,black,transparent)] max-md:[mask-image:radial-gradient(ellipse_70%_45%_at_60%_45%,black,transparent)]" />
      </div>

      <div className="s7-container relative flex flex-1 flex-col">
        <SectionLabel className="relative z-30 mt-8 sm:mt-10">
          Introduction
        </SectionLabel>

        {/* Headline: back lines (z-10) and front lines (z-30) share one grid. */}
        <div
          aria-hidden="true"
          className="relative flex flex-1 flex-col justify-center py-10 font-display text-hero font-bold uppercase sm:py-12"
        >
          <div className="relative z-10 max-sm:z-30">
            {BACK_LINES.map((line, i) => (
              <span
                key={line}
                className="s7-rise-line s7-follow"
                style={{ "--i": i, "--depth": 0.55 } as React.CSSProperties}
              >
                <span className={i === 1 ? "text-ink-muted" : "text-ink"}>{line}</span>
              </span>
            ))}
          </div>
          <div className="relative z-30 sm:pl-[9%]">
            <span
              className="s7-rise-line s7-follow"
              style={{ "--i": 2, "--depth": 1.2 } as React.CSSProperties}
            >
              <span className="text-ink">Better</span>
            </span>
            <span
              className="s7-rise-line s7-follow"
              style={{ "--i": 3, "--depth": 1.35 } as React.CSSProperties}
            >
              <span className="text-accent-text">Technology.</span>
            </span>
          </div>
        </div>

        {/* Statement + calls to action */}
        <div className="relative z-30 grid gap-8 border-t border-line pb-10 pt-7 sm:pb-12 lg:grid-cols-12 lg:items-end">
          <p
            className="s7-fade-up s7-balance max-w-xl text-lead text-ink-2 lg:col-span-6"
            style={{ "--delay": "650ms" } as React.CSSProperties}
          >
            {COMPANY.positioning}
          </p>
          <div
            className="s7-fade-up flex flex-wrap items-center gap-x-6 gap-y-3 lg:col-span-6 lg:justify-end"
            style={{ "--delay": "780ms" } as React.CSSProperties}
          >
            <Button href="/services" size="lg">
              Explore what we do
            </Button>
            <Button href="/contact" variant="text" size="lg">
              Let&apos;s talk
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#reality"
        className="s7-scroll-cue absolute bottom-0 right-[var(--gutter)] z-30 hidden h-24 w-px bg-line-strong after:absolute after:inset-0 after:bg-accent after:content-[''] lg:block"
        aria-label="Scroll to the next chapter"
      >
        <span className="s7-label absolute -left-2 bottom-28 origin-bottom-left -rotate-90 whitespace-nowrap text-ink-muted">
          Scroll
        </span>
      </a>
    </section>
  );
}
