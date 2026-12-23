"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import SectionIntro from "@/components/ui/SectionIntro";

/**
 * Homepage 05: Approach. Six stages, in order, no numbering (order is the
 * reading order). /about tells the same stages through one real project.
 *
 * "Pour scroll" from the reference reels: each stage name fills with the
 * accent colour from the bottom up, like liquid, as it rises through the
 * middle of the screen. It is per word, never a page progress bar.
 * Reduced motion: names are shown filled.
 */

const STAGES = [
  {
    name: "Discover",
    text: "We learn how your business works today, who it serves and where time or money is lost.",
  },
  {
    name: "Strategise",
    text: "We agree what to build first, what it should achieve and how we will measure it.",
  },
  {
    name: "Design",
    text: "Screens, flows and content, shaped around the people who will use them.",
  },
  {
    name: "Engineer",
    text: "We build in short cycles and show you working software as we go.",
  },
  {
    name: "Launch",
    text: "Release, data migration, training and monitoring, planned before go-live.",
  },
  {
    name: "Evolve",
    text: "After launch we look after it: fixes, improvements and new features as you grow.",
  },
];

export default function Approach() {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const names = Array.from(list.querySelectorAll<HTMLElement>("[data-pour]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      names.forEach((n) => n.style.setProperty("--fill", "100%"));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const n of names) {
        const r = n.getBoundingClientRect();
        // Empty while the word's bottom is below 80% of the screen,
        // full once it reaches 45%.
        const p = Math.min(Math.max((vh * 0.8 - r.bottom) / (vh * 0.35), 0), 1);
        n.style.setProperty("--fill", `${(p * 100).toFixed(1)}%`);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="approach" aria-labelledby="approach-title" className="s7-section">
      <div className="s7-container">
        <SectionIntro titleId="approach-title" title="From the first conversation to what comes next." />

        <ol ref={listRef} className="mt-14 border-t border-line sm:mt-20">
          {STAGES.map((s) => (
            <li
              key={s.name}
              className="grid gap-3 border-b border-line py-8 sm:py-10 lg:grid-cols-12 lg:items-end lg:gap-10"
            >
              <h3 className="lg:col-span-7">
                <span data-pour className="s7-pour font-display text-display-xl font-bold">
                  {s.name}
                </span>
              </h3>
              <p className="max-w-[44ch] text-body text-ink-2 lg:col-span-5 lg:pb-3">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-body text-ink-2">
          <Link href="/work/startup-delivery-app" className="font-semibold text-ink underline decoration-1 underline-offset-[6px] hover:text-accent-text">
            See how this went on a real project
          </Link>
        </p>
      </div>
    </section>
  );
}
