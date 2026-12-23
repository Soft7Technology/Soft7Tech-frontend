"use client";

import { useEffect, useRef, useState } from "react";
import { scramble } from "@/lib/scramble";

/**
 * The hero headline as a set of typographic editions of the same words.
 * Every 10 seconds it moves to the next edition (case, weight, outline,
 * indent, size); the switch runs the "scramble" effect from the reference
 * reels, letter by letter, left to right.
 *
 *  - The words never change; screen readers get the plain sentence once
 *    (visual lines are aria-hidden).
 *  - Pauses while the hero is off screen or the tab is hidden.
 *  - prefers-reduced-motion: stays on the first edition, no scramble.
 */

const INTERVAL = 10_000;

type Edition = {
  name: string;
  /** Classes on the h1 (case, tracking). */
  title: string;
  /** Size relative to the hero token. */
  scale: number;
  /** Line 2 ("better") and line 3 ("technology.") placement. */
  line2: string;
  line3: string;
  /** Per-word treatments. */
  ideas: string;
  better: string;
  technology: string;
};

const EDITIONS: Edition[] = [
  {
    name: "Editorial",
    title: "",
    scale: 1,
    line2: "pl-[12%] sm:pl-[18%]",
    line3: "",
    ideas: "text-ink",
    better: "text-ink",
    technology: "text-accent-text",
  },
  {
    name: "Capitals",
    title: "uppercase tracking-[-0.035em]",
    scale: 0.8,
    line2: "pl-[22%] sm:pl-[34%]",
    line3: "pl-[4%] sm:pl-[8%]",
    ideas: "text-ink",
    better: "s7-type-outline",
    technology: "text-accent-text",
  },
  {
    name: "Contrast",
    title: "",
    scale: 1,
    line2: "pl-[22%] sm:pl-[30%]",
    line3: "",
    ideas: "font-medium text-ink-muted",
    better: "font-medium text-ink-muted",
    technology: "s7-type-outline",
  },
];

export default function HeroHeadline({ text }: { text: string }) {
  const [index, setIndex] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const visible = useRef(true);
  const ed = EDITIONS[index];

  // Advance every 10s while the hero is on screen and the tab is visible.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = titleRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
    });
    io.observe(el);
    const id = window.setInterval(() => {
      if (!visible.current || document.visibilityState !== "visible") return;
      setIndex((i) => (i + 1) % EDITIONS.length);
    }, INTERVAL);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, []);

  // Scramble the words whenever the edition changes (not on first paint).
  useEffect(() => {
    if (index === 0 && !titleRef.current?.dataset.cycled) return;
    const el = titleRef.current;
    if (!el) return;
    el.dataset.cycled = "1";
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-word]"));
    const stops = words.map((w, i) => scramble(w, { delay: i * 70 }));
    return () => stops.forEach((stop) => stop());
  }, [index]);

  return (
    <h1
      ref={titleRef}
      id="hero-title"
      data-edition={ed.name}
      className={`s7-hero-size w-full font-display font-bold text-ink ${ed.title}`}
      style={{ "--hero-scale": ed.scale } as React.CSSProperties}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        <span className="s7-hero-line" style={{ "--i": 0 } as React.CSSProperties}>
          <span data-word className={ed.ideas}>Ideas</span>
          {" "}
          <br className="sm:hidden" />
          <span data-word className={ed.ideas}>deserve</span>
        </span>
        <span className={`s7-hero-line ${ed.line2}`} style={{ "--i": 1 } as React.CSSProperties}>
          <span data-word className={ed.better}>better</span>
        </span>
        <span className={`s7-hero-line ${ed.line3}`} style={{ "--i": 2 } as React.CSSProperties}>
          <span data-word className={ed.technology}>technology.</span>
        </span>
      </span>
    </h1>
  );
}
