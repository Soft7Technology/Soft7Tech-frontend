"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { KinesisTiltCard } from "@/components/MotionPrimitives";
import type { Project } from "@/data/projects";

const SUITE_ITEMS = [
  {
    num: "(1)",
    label: "SOFT7 WhatsApp API",
    slug: "soft7-whatsapp",
    note: "Official Meta Cloud API broadcasts, shared team inbox & automated sales flows.",
    externalUrl: "https://app.soft7.in",
  },
  {
    num: "(2)",
    label: "Collabix Workspace",
    slug: "collabix",
    note: "Assign work, track progress & monitor team activity in real time.",
  },
  {
    num: "(3)",
    label: "Shared Team Inbox",
    slug: "shared-team-inbox",
    note: "Multi-agent WhatsApp customer support & lead routing from one screen.",
    externalUrl: "https://app.soft7.in",
  },
  {
    num: "(4)",
    label: "No-Code AI Chatbots",
    slug: "no-code-ai-chatbots",
    note: "Automated 24/7 customer qualification & instant FAQ resolution.",
    externalUrl: "https://app.soft7.in",
  },
  {
    num: "(5)",
    label: "White-Label SaaS",
    slug: "white-label-saas",
    note: "Deploy SOFT7 platforms under your own domain and brand identity.",
  },
];

const COLLAGE_IMAGES = [
  {
    src: "/images/work/soft7-whatsapp.webp",
    alt: "SOFT7 WhatsApp API",
    href: "/work/soft7-whatsapp",
  },
  {
    src: "/images/work/collabix.webp",
    alt: "Collabix Workspace",
    href: "/work/collabix",
  },
  {
    src: "/images/workspace-product.jpg",
    alt: "Product interface",
    href: "/services",
  },
  {
    src: "/images/work/real-estate-leads-crm.webp",
    alt: "CRM module",
    href: "/work/real-estate-leads-crm",
  },
];

function CornerSparkle({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`w-3.5 h-3.5 text-accent-text ${className}`}
    >
      <path d="M8 0 L9.6 6.4 L16 8 L9.6 9.6 L8 16 L6.4 9.6 L0 8 L6.4 6.4 Z" />
    </svg>
  );
}

/**
 * /products Hero & 4-Column Bento — Exact layout adaptation of Dribbble 27797370:
 * 1. Asymmetric 2-column hero: 1:1 left walkthrough trigger + Figma-style
 *    1px 4-sparkle framed 3-line mixed-media headline with inline photo chips
 *    and inline green callout block.
 * 2. 4-column bottom bento: (1)-(5) numbered index list, 2x2 collage square,
 *    contextual studio photo square, and solid green ↗ CTA square.
 */
export default function ProductsStage({ products }: { products: Project[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeSuite = SUITE_ITEMS[activeIdx] ?? SUITE_ITEMS[0];

  return (
    <div className="space-y-12 sm:space-y-14">
      {/* UPPER HERO: ASYMMETRIC 2-COLUMN SPLIT */}
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Rail (~17%): 1:1 Square Preview + Play Trigger */}
        <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-stretch gap-4">
          <a
            href="#product-details"
            className="group relative w-28 sm:w-36 lg:w-full aspect-square bg-[#081C15] overflow-hidden border border-line rounded-[2px] block shrink-0"
            aria-label="Explore SOFT7 products below"
          >
            <Image
              src={products[0]?.photo?.src ?? "/images/work/soft7-whatsapp.webp"}
              alt="SOFT7 in-house products overview"
              fill
              sizes="180px"
              className="object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="w-10 h-10 rounded-full bg-ink text-surface-0 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </span>
            </span>
          </a>
          <a
            href="#product-details"
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink hover:text-accent-text transition-colors"
          >
            Watch Overview
          </a>
        </div>

        {/* Right Main Hero Column (~83%) */}
        <div className="lg:col-span-10 space-y-4">
          {/* Top Metadata Strip */}
          <div className="flex items-center justify-between gap-4 font-mono text-[11px] text-ink-muted">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-accent-text inline-block" />
              <span>[SOFT7 Products]</span>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex -space-x-1.5">
                <span className="w-5 h-5 rounded-full bg-[#0A3D2C] border border-surface-0" />
                <span className="w-5 h-5 rounded-full bg-[#2CC84D] border border-surface-0" />
                <span className="w-5 h-5 rounded-full bg-ink border border-surface-0" />
              </div>
              <span>[In-House Software]</span>
            </div>
          </div>

          {/* Figma-Style 1px Framed Display Block with 4 Corner Sparkles */}
          <div className="relative border border-line bg-surface-0 p-6 sm:p-10 lg:p-12 rounded-[2px]">
            <CornerSparkle className="absolute -top-[7px] -left-[7px]" />
            <CornerSparkle className="absolute -top-[7px] -right-[7px]" />
            <CornerSparkle className="absolute -bottom-[7px] -left-[7px]" />
            <CornerSparkle className="absolute -bottom-[7px] -right-[7px]" />

            <h1 className="font-display font-medium tracking-[-0.035em] leading-[1.05] text-[2.35rem] sm:text-[3.75rem] lg:text-[4.85rem] text-ink">
              {/* Line 1 */}
              <span className="block">Software Built</span>

              {/* Line 2: Text + 2 Inline Media Chips + Trailing Text */}
              <span className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-2 mt-1">
                <span>to run</span>

                <span className="relative inline-block w-20 sm:w-28 lg:w-36 h-10 sm:h-12 lg:h-14 overflow-hidden border border-line bg-surface-1 align-middle">
                  <Image
                    src="/images/work/soft7-whatsapp.webp"
                    alt="WhatsApp automation"
                    fill
                    sizes="144px"
                    className="object-cover"
                  />
                </span>

                <Link
                  href="#product-details"
                  className="relative inline-flex items-center justify-center w-24 sm:w-32 lg:w-40 h-10 sm:h-12 lg:h-14 overflow-hidden bg-[#081C15] border border-line align-middle group"
                >
                  <Image
                    src="/images/work/collabix.webp"
                    alt="Our suite"
                    fill
                    sizes="160px"
                    className="object-cover opacity-50 group-hover:opacity-65 transition-opacity"
                  />
                  <span className="relative z-10 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F6F5F0]">
                    Our Suite
                  </span>
                </Link>

                <span>your</span>
              </span>

              {/* Line 3: Inline Green Callout Block + Closing Display Text */}
              <span className="flex flex-wrap items-center gap-x-4 gap-y-3 mt-2">
                <span className="inline-block bg-accent-text text-surface-0 px-3.5 py-2.5 max-w-[230px] sm:max-w-[260px] text-[11px] sm:text-xs font-sans font-normal leading-snug tracking-normal rounded-[2px]">
                  Ready-to-use platforms built and operated by SOFT7—engineered
                  for teams to adopt today.
                </span>
                <span>daily scale</span>
              </span>
            </h1>
          </div>
        </div>
      </div>

      {/* LOWER BENTO BAND: 4-COLUMN SHOWCASE */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-5 items-stretch">
        {/* Col 1: (1)-(5) Numbered Index List (Hover previews, Click navigates) */}
        <div className="lg:col-span-3 flex flex-col justify-between border-t border-line">
          {SUITE_ITEMS.map((item, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <Link
                key={item.num}
                href={`/work/${item.slug}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                className={`py-3.5 border-b border-line flex items-baseline justify-between gap-3 text-left transition-colors ${
                  isSelected ? "text-accent-text" : "text-ink hover:text-accent-text"
                }`}
              >
                <span className="font-mono text-xs text-ink-muted">
                  {item.num}
                </span>
                <span className="font-display text-sm sm:text-base font-medium text-right">
                  {item.label}
                </span>
              </Link>
            );
          })}
          <p className="pt-3 font-mono text-[11px] text-ink-muted leading-relaxed">
            {activeSuite.note}
          </p>
        </div>

        {/* Col 2: 2x2 Collage Square Tile (Each tile links to its project/service) */}
        <div className="lg:col-span-3">
          <div className="aspect-square grid grid-cols-2 gap-1.5 border border-line p-1.5 bg-surface-1 rounded-[2px]">
            {COLLAGE_IMAGES.map((img) => (
              <Link
                key={img.src}
                href={img.href}
                className="group relative w-full h-full overflow-hidden bg-[#081C15] block"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="160px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
            ))}
          </div>
        </div>

        {/* Col 3: Contextual Studio Photo Square Tile -> Links to /about */}
        <div className="lg:col-span-3">
          <Link href="/about" className="block" aria-label="Meet the SOFT7 team">
            <KinesisTiltCard maxTilt={5} className="aspect-square">
              <div className="relative w-full h-full overflow-hidden border border-line bg-surface-1 rounded-[2px]">
                <Image
                  src="/images/studio-team.jpg"
                  alt="SOFT7 engineers building and running in-house platforms"
                  fill
                  sizes="(min-width: 1024px) 24vw, 100vw"
                  className="object-cover"
                />
              </div>
            </KinesisTiltCard>
          </Link>
        </div>

        {/* Col 4: Solid Brand-Green Square CTA Tile */}
        <div className="lg:col-span-3">
          <Link
            href="/contact"
            className="group relative aspect-square w-full bg-accent-text hover:opacity-95 text-surface-0 p-6 flex flex-col justify-between rounded-[2px] transition-opacity"
          >
            <div className="flex justify-end">
              <ArrowUpRight className="w-7 h-7 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>

            <div className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight leading-[1.05]">
              <span className="block">Book A</span>
              <span className="block">Live Demo</span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
