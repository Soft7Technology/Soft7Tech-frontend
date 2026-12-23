"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";

const Soft7StructureCanvas = dynamic(
  () => import("@/components/Soft7StructureCanvas"),
  {
    ssr: false,
    loading: () => <div className="w-full h-full bg-[var(--bg-stage)]" />,
  }
);

const EASE = [0.22, 1, 0.36, 1] as const;

const FRICTION_POINTS = [
  {
    index: "01",
    label: "Fragmented Systems",
    detail:
      "Customer conversations, CRMs, and internal operations run in separate silos.",
  },
  {
    index: "02",
    label: "Manual Handoffs",
    detail:
      "Teams bridge disconnected platforms by hand, slowing response and delivery.",
  },
  {
    index: "03",
    label: "Lost Momentum",
    detail:
      "Without a unified technical foundation, scaling multiplies operational friction.",
  },
];

/**
 * Chapter 02 — Reality: "Business moves fast. Technology should keep up."
 * Theme-aware editorial typography paired with the fragmented Soft7 Structure.
 */
export default function DisconnectedWorldSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      id="reality"
      aria-label="Chapter 02: Reality"
      className="relative bg-[var(--bg-secondary)] text-[var(--text-primary)] py-24 sm:py-32 border-t border-[var(--border-subtle)] overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
        {/* Top Chapter Index */}
        <div className="flex items-center justify-between mb-14 sm:mb-20">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
            <span className="inline-block w-6 h-[1px] bg-[var(--text-accent-strong)]" />
            <span>02 / Reality</span>
          </div>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            The Operational Gap
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Strong Editorial Typography */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-6 min-w-0 space-y-8"
          >
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.04] text-[var(--text-primary)]">
              Your business has all the tools.{" "}
              <span className="text-[var(--text-accent)] block mt-1.5">
                But nothing works together.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed">
              Leads get lost. Conversations get scattered. Teams switch between
              platforms. And opportunities slip through the cracks.
            </p>

            {/* Editorial Hairline List (Zero Rounded Cards) */}
            <div className="pt-4 border-t border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
              {FRICTION_POINTS.map((item) => (
                <div
                  key={item.index}
                  className="py-4 grid grid-cols-12 gap-4 items-baseline"
                >
                  <span className="col-span-2 sm:col-span-1 font-mono text-xs text-[var(--text-accent-strong)]">
                    {item.index}
                  </span>
                  <span className="col-span-10 sm:col-span-4 font-display text-sm font-semibold text-[var(--text-primary)]">
                    {item.label}
                  </span>
                  <span className="col-span-12 sm:col-span-7 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {item.detail}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Fragmented Architectural Monolith Stage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="lg:col-span-6 min-w-0"
          >
            <div className="relative h-[380px] sm:h-[480px] w-full bg-[var(--bg-stage)] border border-[var(--border-strong)] overflow-hidden transition-colors duration-300">
              {/* Subtle Interrupted Architectural Alignment Grid */}
              <svg
                viewBox="0 0 600 480"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full z-10"
              >
                <line
                  x1="40"
                  y1="140"
                  x2="245"
                  y2="140"
                  stroke={
                    isLight
                      ? "rgba(10, 61, 44, 0.28)"
                      : "rgba(44, 200, 77, 0.28)"
                  }
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <line
                  x1="355"
                  y1="140"
                  x2="560"
                  y2="140"
                  stroke={
                    isLight
                      ? "rgba(10, 61, 44, 0.28)"
                      : "rgba(44, 200, 77, 0.28)"
                  }
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <line
                  x1="300"
                  y1="40"
                  x2="300"
                  y2="185"
                  stroke={
                    isLight
                      ? "rgba(18, 23, 20, 0.14)"
                      : "rgba(255, 255, 255, 0.12)"
                  }
                  strokeWidth="1"
                />
                <line
                  x1="300"
                  y1="295"
                  x2="300"
                  y2="440"
                  stroke={
                    isLight
                      ? "rgba(18, 23, 20, 0.14)"
                      : "rgba(255, 255, 255, 0.12)"
                  }
                  strokeWidth="1"
                />
              </svg>

              <Soft7StructureCanvas stage="fragmented" />

              <div className="absolute bottom-0 left-0 right-0 px-5 py-3 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 backdrop-blur-xs flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  The SOFT7 Structure &middot; Fragmented
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-accent-strong)]">
                  Interrupted Alignment
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
