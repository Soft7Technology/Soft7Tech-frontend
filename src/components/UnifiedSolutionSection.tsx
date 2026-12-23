"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const CAPABILITY_PILLARS = [
  {
    index: "01",
    title: "Digital Engineering",
    services:
      "Custom Software Development · Mobile App Development · Web Development",
    href: "/services/custom-software-development",
  },
  {
    index: "02",
    title: "Intelligent Automation",
    services:
      "AI & Business Automation · WhatsApp Business API & Marketing Solutions",
    href: "/services/ai-business-automation",
  },
  {
    index: "03",
    title: "Business Systems",
    services: "CRM & Lead Management · White-Label & SaaS Development",
    href: "/services/crm-lead-management",
  },
  {
    index: "04",
    title: "Digital Infrastructure",
    services: "System Integration · IT Consulting & Managed Services",
    href: "/services/system-integration",
  },
];

/**
 * Chapter 03 — Possibility: "Different challenges. One capable technology partner."
 * Theme-aware editorial layout pairing real studio photography with the 4 capability pillars.
 */
export default function UnifiedSolutionSection() {
  return (
    <section
      aria-label="Chapter 03: Possibility"
      className="relative bg-[var(--bg-tertiary)] text-[var(--text-primary)] py-24 sm:py-32 border-y border-[var(--border-subtle)] transition-colors duration-300"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
        {/* Top Chapter Index */}
        <div className="flex items-center justify-between mb-14 sm:mb-20">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-accent-strong)]">
            <span className="inline-block w-6 h-[1px] bg-[var(--text-accent-strong)]" />
            <span>03 / Possibility</span>
          </div>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            Unified Agency Architecture
          </span>
        </div>

        {/* Asymmetric Editorial Top Row */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.035em] leading-[1.03] text-[var(--text-primary)]">
              Different challenges.{" "}
              <span className="text-[var(--text-accent)] block mt-1">
                One capable technology partner.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="lg:col-span-5 space-y-5"
          >
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              We replace fragmented tools and disconnected vendors with
              cohesive engineering—connecting strategy, design, automation, and
              infrastructure under one roof.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--text-accent)] transition-colors"
            >
              Explore all nine capabilities <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        {/* Lower Split: Real Studio Imagery + 4 Architectural Capability Pillars */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[380px] bg-[var(--bg-stage)] overflow-hidden border border-[var(--border-subtle)]">
            <Image
              src="/images/workspace-product.jpg"
              alt="SOFT7 engineering and product architecture workspace"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between border-t border-[var(--border-subtle)]">
            {CAPABILITY_PILLARS.map((pillar) => (
              <Link
                key={pillar.index}
                href={pillar.href}
                className="group py-6 border-b border-[var(--border-subtle)] grid grid-cols-12 gap-4 items-center hover:bg-[var(--bg-hover)] px-2 -mx-2 transition-colors"
              >
                <span className="col-span-2 sm:col-span-1 font-mono text-xs font-semibold text-[var(--text-accent-strong)]">
                  {pillar.index}
                </span>
                <div className="col-span-8 sm:col-span-4 font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--text-accent)] transition-colors">
                  {pillar.title}
                </div>
                <div className="col-span-12 sm:col-span-6 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed order-last sm:order-none">
                  {pillar.services}
                </div>
                <div className="col-span-2 sm:col-span-1 flex justify-end">
                  <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-accent)] group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
