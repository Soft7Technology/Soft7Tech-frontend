"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const LEAD = "At SOFT7 — we believe software is not just about clean code";
const REST = "but also about keeping a business running long after launch";

/**
 * Statement after the reference: the first half is bright, the second
 * starts grey and lights up word by word as you scroll; a small photo pill
 * sits inside the sentence, photo tiles float to the right and an accent
 * arc sweeps behind them. Reduced motion: everything bright, nothing moves.
 */
export default function SvcStatement() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const words = Array.from(root.querySelectorAll<HTMLElement>("[data-w]"));
    const tiles = Array.from(root.querySelectorAll<HTMLElement>("[data-speed]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => w.setAttribute("data-lit", ""));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = root.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.2), 0), 1);
      const lit = Math.round(p * 1.4 * words.length);
      words.forEach((w, i) => (i < lit ? w.setAttribute("data-lit", "") : w.removeAttribute("data-lit")));
      const mid = r.top + r.height / 2 - vh / 2;
      tiles.forEach((t) => (t.style.translate = `0 ${(-mid * Number(t.dataset.speed)).toFixed(1)}px`));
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
    <section ref={ref} aria-label="What we believe" className="relative overflow-hidden bg-surface-0 py-[var(--section-y)]">
      {/* Accent arc and floating tiles (desktop). */}
      <svg aria-hidden="true" viewBox="0 0 600 600" fill="none" className="pointer-events-none absolute -right-24 top-0 hidden h-[115%] text-accent lg:block">
        <path d="M40 0C40 330 270 560 600 560" stroke="currentColor" strokeWidth="18" strokeLinecap="round" opacity="0.55" />
      </svg>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <span data-speed="0.15" className="absolute left-[8%] top-[10%] block h-24 w-36 overflow-hidden rounded-xl">
          <Image src="/images/capabilities/digital-engineering.webp" alt="" fill sizes="144px" className="object-cover" />
        </span>
        <span data-speed="0.3" className="absolute left-[48%] top-[24%] block h-24 w-32 overflow-hidden rounded-xl">
          <Image src="/images/capabilities/intelligent-automation.webp" alt="" fill sizes="128px" className="object-cover" />
        </span>
        <span data-speed="0.22" className="absolute left-[60%] top-[58%] block h-32 w-44 overflow-hidden rounded-xl">
          <Image src="/images/capabilities/business-systems.webp" alt="" fill sizes="176px" className="object-cover" />
        </span>
      </div>

      <div className="s7-container relative">
        <p className="max-w-[24ch] font-sans text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium leading-snug tracking-tight lg:mt-40">
          {LEAD.split(" ").map((w, i) => (
            <span key={`a${i}`} className="text-ink">
              {w}{" "}
            </span>
          ))}
          <span aria-hidden="true" className="relative mr-[0.25em] inline-block h-[0.95em] w-[2.6em] translate-y-[0.12em] overflow-hidden rounded-full align-baseline">
            <Image src="/images/capabilities/digital-infrastructure.webp" alt="" fill sizes="80px" className="object-cover" />
          </span>
          {REST.split(" ").map((w, i) => (
            <span key={`b${i}`} data-w className="s7-word">
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
