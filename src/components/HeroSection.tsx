"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const Soft7StructureCanvas = dynamic(
  () => import("@/components/Soft7StructureCanvas"),
  {
    ssr: false,
    loading: () => <div className="w-full h-full bg-[var(--bg-primary)]" />,
  }
);

const EASE = [0.22, 1, 0.36, 1] as const;

const CAPABILITY_PILLARS = [
  "Digital Engineering",
  "Intelligent Automation",
  "Business Systems",
  "Digital Infrastructure",
];

/**
 * Chapter 01 — Introduction (Concept A: The Kinetic Monolith)
 * Theme-aware full-screen architectural composition uniting oversized
 * Space Grotesk typography with the basalt & brushed-emerald monolith.
 */
export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef(0);
  const { theme } = useTheme();
  const isLight = theme === "light";

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height || window.innerHeight;
      scrollRef.current = Math.min(Math.max(-rect.top / total, 0), 1);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Chapter 01: Introduction"
      className="relative min-h-screen w-full bg-[var(--bg-primary)] text-[var(--text-primary)] overflow-hidden flex flex-col justify-between pt-24 pb-10 sm:pt-28 sm:pb-12 transition-colors duration-300"
    >
      {/* Theme-Calibrated Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          isLight
            ? "bg-[radial-gradient(ellipse_75%_65%_at_64%_46%,rgba(220,231,223,0.75)_0%,rgba(246,245,240,0.96)_72%,#F6F5F0_100%)]"
            : "bg-[radial-gradient(ellipse_75%_65%_at_64%_46%,rgba(10,61,44,0.48)_0%,rgba(8,28,21,0.95)_72%,#081C15_100%)]"
        }`}
      />

      {/* Full-Viewport Monumental Basalt & Brushed-Emerald Monolith (z-20) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 pointer-events-none"
      >
        <Soft7StructureCanvas scrollRef={scrollRef} stage="assembled" />
      </div>

      {/* Top Editorial Index */}
      <div className="relative z-30 max-w-[1360px] w-full mx-auto px-5 sm:px-10 flex items-center justify-between">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
          <span className="inline-block w-6 h-[1px] bg-[var(--text-accent-strong)]" />
          <span>01 / Introduction</span>
        </div>
        <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
          Digital Technology Agency
        </span>
      </div>

      {/* Layered Typographic Composition */}
      <div className="relative flex-1 flex items-center my-6 sm:my-0">
        <div className="max-w-[1360px] w-full mx-auto px-5 sm:px-10">
          <h1 className="sr-only">Ideas deserve better technology.</h1>

          {/* Back Layer on Desktop (z-10), Foreground on Mobile (z-30) */}
          <div
            aria-hidden="true"
            className="relative z-30 md:z-10 select-none pointer-events-none"
          >
            <div className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[12vw] sm:text-[9vw] lg:text-[8rem] text-[var(--text-primary)]">
              Ideas
            </div>
            <div className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[12vw] sm:text-[9vw] lg:text-[8rem] text-[var(--text-muted)] opacity-80 sm:pl-[3%]">
              Deserve
            </div>
          </div>

          {/* Front Layer (z-30): Passes cleanly in front of the monolith */}
          <motion.div
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="relative z-30 mt-2 sm:mt-3 pointer-events-none"
          >
            <div className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[10.8vw] sm:text-[8.8vw] lg:text-[7.8rem] text-[var(--text-primary)] sm:pl-[10%]">
              Better{" "}
              <span className="block sm:inline text-[var(--text-accent)]">
                Technology.
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Balanced Bottom Architectural Footer */}
      <motion.div
        initial={{ opacity: 1, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
        className="relative z-30 max-w-[1360px] w-full mx-auto px-5 sm:px-10 pt-6 border-t border-[var(--border-subtle)] grid lg:grid-cols-12 gap-8 items-end"
      >
        <div className="lg:col-span-6 space-y-2">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-accent-strong)]">
            Strategy &middot; Creativity &middot; Engineering
          </div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-lg leading-relaxed">
            SOFT7 turns ambitious ideas into digital reality—helping businesses
            build, evolve, and grow through purposeful technology.
          </p>
        </div>

        <div className="lg:col-span-6 lg:pr-16 flex flex-col lg:items-end gap-5">
          <div className="grid grid-cols-2 gap-x-8 gap-y-2 font-mono text-[11px] text-[var(--text-muted)]">
            {CAPABILITY_PILLARS.map((pillar, i) => (
              <div key={pillar} className="flex items-center gap-2">
                <span className="text-[var(--text-accent-strong)]">
                  0{i + 1}
                </span>
                <span className="whitespace-nowrap">{pillar}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/contact"
              className="px-6 py-3 bg-[var(--cta-bg)] hover:bg-[var(--cta-hover-bg)] text-[var(--cta-text)] hover:text-[var(--cta-hover-text)] font-display font-semibold text-sm rounded-full transition-colors"
            >
              Start a conversation
            </Link>
            <Link
              href="/services"
              className="py-2 text-[var(--text-primary)] hover:text-[var(--text-accent)] font-display font-semibold text-sm inline-flex items-center gap-1.5 transition-colors"
            >
              Explore capabilities <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
