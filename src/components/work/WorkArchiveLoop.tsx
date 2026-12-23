"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  KinesisParallaxLayer,
  KinesisTiltCard,
} from "@/components/MotionPrimitives";
import { PROJECTS } from "@/data/projects";

const DIVISION_TABS = [
  {
    id: "api",
    label: "SOFT7 API",
    pillColor: "bg-[#2CC84D] text-[#081C15]",
    statement:
      "WE BUILD MESSAGING INFRASTRUCTURE AND AI WORKFLOWS THAT TURN EVERY CUSTOMER CONVERSATION INTO MEASURABLE REVENUE.",
    items: [
      {
        src: "/images/work/soft7-whatsapp.webp",
        alt: "WhatsApp Business API",
        tilt: "-rotate-3",
        tag: "Flagship SaaS",
      },
      {
        src: "/images/workspace-product.jpg",
        alt: "Shared Team Inbox",
        tilt: "rotate-2",
        tag: null,
      },
      {
        src: "/images/work/real-estate-leads-crm.webp",
        alt: "Lead Sync",
        tilt: "-rotate-2",
        tag: "Auto-Routing",
      },
      {
        src: "/images/studio-team.jpg",
        alt: "Engineering",
        tilt: "rotate-3",
        tag: null,
      },
      {
        src: "/images/work/collabix.webp",
        alt: "Workflows",
        tilt: "-rotate-1",
        tag: null,
      },
    ],
  },
  {
    id: "connect",
    label: "SOFT7 Connect",
    pillColor: "bg-[#9FE870] text-[#081C15]",
    statement:
      "WE DESIGN CONVERSION FUNNELS, LEAD CAPTURE SYSTEMS AND AUTOMATED FOLLOW-UPS THAT SCALE ACQUISITION WITHOUT MANUAL EFFORT.",
    items: [
      {
        src: "/images/work/real-estate-leads-crm.webp",
        alt: "Real Estate CRM",
        tilt: "-rotate-3",
        tag: "CRM Pipeline",
      },
      {
        src: "/images/work/soft7-whatsapp.webp",
        alt: "Click-to-WhatsApp",
        tilt: "rotate-2",
        tag: null,
      },
      {
        src: "/images/architecture-office.jpg",
        alt: "Growth Strategy",
        tilt: "-rotate-2",
        tag: "Lead Gen",
      },
      {
        src: "/images/work/startup-delivery-app.webp",
        alt: "Mobile Funnel",
        tilt: "rotate-3",
        tag: null,
      },
      {
        src: "/images/workspace-product.jpg",
        alt: "Analytics",
        tilt: "-rotate-1",
        tag: null,
      },
    ],
  },
  {
    id: "core",
    label: "SOFT7 Core",
    pillColor: "bg-[#14C8D4] text-[#081C15]",
    statement:
      "WE ENGINEER CUSTOM WEB PLATFORMS, MOBILE APPS, WHITE-LABEL SAAS AND ENTERPRISE INTEGRATIONS BUILT TO RUN LONG AFTER LAUNCH.",
    items: [
      {
        src: "/images/work/collabix.webp",
        alt: "Collabix Platform",
        tilt: "-rotate-3",
        tag: "Custom SaaS",
      },
      {
        src: "/images/work/startup-delivery-app.webp",
        alt: "Delivery Platform",
        tilt: "rotate-2",
        tag: "iOS & Android",
      },
      {
        src: "/images/studio-team.jpg",
        alt: "Core Engineering",
        tilt: "-rotate-2",
        tag: null,
      },
      {
        src: "/images/architecture-office.jpg",
        alt: "Architecture",
        tilt: "rotate-3",
        tag: null,
      },
      {
        src: "/images/work/real-estate-leads-crm.webp",
        alt: "System Integration",
        tilt: "-rotate-1",
        tag: null,
      },
    ],
  },
] as const;

const ARCHIVE_FILTERS = ["All", "In-House", "Client", "Automation"] as const;

const ARCHIVE_GRID_ITEMS = [
  {
    slug: "soft7-whatsapp",
    micro: "Messaging SaaS",
    title: "SOFT7 WHATSAPP API",
    kindLabel: "In-House",
    filterKey: "In-House",
    aspect: "aspect-[4/3]",
    src: "/images/work/soft7-whatsapp.webp",
  },
  {
    slug: "collabix",
    micro: "Team Productivity",
    title: "COLLABIX PLATFORM",
    kindLabel: "In-House",
    filterKey: "In-House",
    aspect: "aspect-[3/4]",
    src: "/images/work/collabix.webp",
  },
  {
    slug: "real-estate-leads-crm",
    micro: "Lead Management",
    title: "REAL ESTATE CRM",
    kindLabel: "Client",
    filterKey: "Client",
    aspect: "aspect-square",
    src: "/images/work/real-estate-leads-crm.webp",
  },
  {
    slug: "startup-delivery-app",
    micro: "Mobile Engineering",
    title: "STARTUP DELIVERY APP",
    kindLabel: "Client",
    filterKey: "Client",
    aspect: "aspect-[3/4]",
    src: "/images/work/startup-delivery-app.webp",
  },
  {
    slug: "soft7-whatsapp",
    micro: "No-Code Workflows",
    title: "AI CHATBOT ENGINE",
    kindLabel: "Automation",
    filterKey: "Automation",
    aspect: "aspect-[4/3]",
    src: "/images/workspace-product.jpg",
  },
  {
    slug: "real-estate-leads-crm",
    micro: "Pipeline Sync",
    title: "OMNICHANNEL ROUTING",
    kindLabel: "Automation",
    filterKey: "Automation",
    aspect: "aspect-[4/3]",
    src: "/images/studio-team.jpg",
  },
];

/**
 * Dribbble 25430647 ("The Good Troops - Works Page") Loop Section:
 * 1. Collage Display Hero ("WHAT WE'VE BEEN BUSY BUILDING")
 * 2. Full-width 3-Tab Category Switcher + Fanned Tilted Strip + Statement
 * 3. Filterable Variable-Aspect 3-Column Archive Grid ("Our Archive Works")
 * 4. Dark Fanned-Card CTA Banner + Giant Tracked SOFT7 Wordmark Band
 */
export default function WorkArchiveLoop() {
  const [activeTabId, setActiveTabId] = useState<string>("api");
  const [isPaused, setIsPaused] = useState(false);
  const [archiveFilter, setArchiveFilter] = useState<string>("All");
  const [emailInput, setEmailInput] = useState("");

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveTabId((prev) => {
        const idx = DIVISION_TABS.findIndex((t) => t.id === prev);
        const nextIdx = (idx + 1) % DIVISION_TABS.length;
        return DIVISION_TABS[nextIdx].id;
      });
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeTab =
    DIVISION_TABS.find((t) => t.id === activeTabId) ?? DIVISION_TABS[0];

  const visibleItems = useMemo(() => {
    if (archiveFilter === "All") return ARCHIVE_GRID_ITEMS;
    return ARCHIVE_GRID_ITEMS.filter(
      (item) => item.filterKey === archiveFilter
    );
  }, [archiveFilter]);

  return (
    <div id="work" className="bg-surface-0 text-ink border-t border-line">
      {/* 1. COLLAGE DISPLAY INTRO ("WHAT WE'VE BEEN BUSY BUILDING") */}
      <section className="py-20 sm:py-28 overflow-hidden">
        <div className="s7-container">
          <div className="relative select-none">
            <h2 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[13vw] sm:text-[6.5rem] lg:text-[8.8rem] text-ink">
              <span className="block">What</span>
              <span className="block">We&apos;ve</span>
              <span className="block">Been Busy</span>
              <span className="block text-accent-text">Building</span>
            </h2>

            {/* Overlapping Tilted Miniature Project Cards Cutting Directly Across Lines 1 & 3 */}
            <KinesisParallaxLayer
              depth={22}
              className="hidden sm:block absolute top-[2%] left-[40%] lg:left-[38%] w-32 lg:w-44 z-10"
            >
              <Link
                href="/work/soft7-whatsapp"
                aria-label="View SOFT7 WhatsApp project"
                className="block relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-xl rotate-6 border border-line hover:scale-105 transition-transform"
              >
                <Image
                  src={PROJECTS[0].photo?.src ?? "/images/work/soft7-whatsapp.webp"}
                  alt="SOFT7 WhatsApp"
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </Link>
            </KinesisParallaxLayer>

            <KinesisParallaxLayer
              depth={-18}
              className="hidden sm:block absolute top-[48%] left-[52%] lg:left-[48%] w-28 lg:w-40 z-10"
            >
              <Link
                href="/work/collabix"
                aria-label="View Collabix project"
                className="block relative w-full aspect-[3/4] rounded-xl overflow-hidden shadow-xl -rotate-6 border border-line hover:scale-105 transition-transform"
              >
                <Image
                  src={PROJECTS[1].photo?.src ?? "/images/work/collabix.webp"}
                  alt="Collabix"
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </Link>
            </KinesisParallaxLayer>
          </div>
        </div>
      </section>

      {/* 2. FULL-WIDTH 3-TAB CATEGORY SWITCHER + FANNED STRIP (AUTO-TRANSITIONING) */}
      <section
        aria-label="SOFT7 Divisions Archive"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* 3 Equal-Width Horizontal Tabs */}
        <div className="grid grid-cols-3 border-y border-line">
          {DIVISION_TABS.map((tab, idx) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`relative py-4 sm:py-5 px-3 text-center font-display text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  idx > 0 ? "border-l border-line" : ""
                } ${
                  isActive
                    ? "bg-surface-0 text-ink"
                    : "bg-[#141414] text-[#F6F5F0] hover:bg-[#1E2420]"
                }`}
              >
                <span>{tab.label}</span>
                {isActive && !isPaused && (
                  <motion.span
                    key={`progress-${activeTabId}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 4.5, ease: "linear" }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-accent-text"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Fanned Overlapping Thumbnail Strip + Floating Accent Pills */}
        <div className="py-16 sm:py-24 overflow-hidden">
          <div className="s7-container flex flex-col items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center w-full"
              >
                <div className="flex items-center justify-center -space-x-4 sm:-space-x-6 py-6">
                  {activeTab.items.map((item, idx) => (
                    <KinesisTiltCard
                      key={`${activeTab.id}-${idx}`}
                      maxTilt={10}
                      className={`relative w-24 sm:w-36 lg:w-44 aspect-[3/4] rounded-xl overflow-visible transition-transform duration-300 hover:scale-105 hover:z-20 ${item.tilt}`}
                    >
                      <Link
                        href={
                          activeTab.id === "api"
                            ? "/work/soft7-whatsapp"
                            : activeTab.id === "connect"
                            ? "/work/real-estate-leads-crm"
                            : "/work/collabix"
                        }
                        className="block w-full h-full"
                      >
                        {item.tag && (
                          <span
                            className={`absolute -top-4 left-1/2 -translate-x-1/2 z-20 px-2.5 py-1 rounded-full font-mono text-[10px] font-bold whitespace-nowrap shadow-sm ${activeTab.pillColor}`}
                          >
                            {item.tag}
                          </span>
                        )}
                        <div className="relative w-full h-full rounded-xl overflow-hidden border border-line shadow-md bg-surface-1">
                          <Image
                            src={item.src}
                            alt={item.alt}
                            fill
                            sizes="(min-width: 1024px) 176px, 120px"
                            className="object-cover"
                          />
                        </div>
                      </Link>
                    </KinesisTiltCard>
                  ))}
                </div>

                {/* Centered 3-Line Editorial Statement */}
                <p className="mt-10 max-w-[54ch] text-center font-display text-sm sm:text-base font-medium uppercase tracking-wide leading-relaxed text-ink">
                  {activeTab.statement}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. FILTERABLE VARIABLE-ASPECT 3-COLUMN ARCHIVE GRID ("Our Legacy Works") */}
      <section className="py-16 sm:py-24 border-t border-line">
        <div className="s7-container space-y-10">
          {/* Header Row: Title Left + Filter Links Right */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              Our Archive Works
            </h3>

            <div className="flex flex-wrap items-center gap-6">
              {ARCHIVE_FILTERS.map((f) => {
                const active = archiveFilter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setArchiveFilter(f)}
                    className={`text-sm font-medium pb-1 transition-colors cursor-pointer ${
                      active
                        ? "text-ink border-b-2 border-accent-text"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Column Variable-Aspect Grid (Borderless Rounded Thumbnails) */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 items-start">
            {visibleItems.map((item, idx) => (
              <Link
                key={`${item.title}-${idx}`}
                href={`/work/${item.slug}`}
                className="group block space-y-3"
              >
                <div
                  className={`relative w-full ${item.aspect} rounded-xl overflow-hidden bg-surface-1`}
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Clean 3-Line Caption Stack */}
                <div className="space-y-0.5">
                  <div className="text-xs text-ink-muted">{item.micro}</div>
                  <div className="font-display text-sm font-bold uppercase tracking-wide text-ink group-hover:text-accent-text transition-colors">
                    {item.title}
                  </div>
                  <div className="font-mono text-[11px] text-ink-muted">
                    {item.kindLabel}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DARK INTERACTIVE FANNED-CARD CTA + GIANT TRACKED SOFT7 WORDMARK */}
      <section className="relative bg-[#141715] text-[#F6F5F0] pt-24 pb-16 overflow-hidden">
        {/* Subtle Stepped Corner Accent Blocks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-24 h-24 bg-[#1C221E] opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-24 h-24 bg-[#1C221E] opacity-60"
        />

        <div className="s7-container relative z-10 space-y-20">
          {/* Fanned Dimmed Cards Behind Centered Headline */}
          <div className="relative py-12 flex flex-col items-center text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:flex items-center justify-center gap-10 opacity-30 mb-[-140px]"
            >
              <div className="relative w-44 aspect-[3/4] rounded-xl overflow-hidden -rotate-12">
                <Image
                  src="/images/work/soft7-whatsapp.webp"
                  alt=""
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
              <div className="relative w-48 aspect-[3/4] rounded-xl overflow-hidden -translate-y-6">
                <Image
                  src="/images/work/collabix.webp"
                  alt=""
                  fill
                  sizes="192px"
                  className="object-cover"
                />
              </div>
              <div className="relative w-44 aspect-[3/4] rounded-xl overflow-hidden rotate-12">
                <Image
                  src="/images/work/startup-delivery-app.webp"
                  alt=""
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#2CC84D] text-[#081C15] font-mono text-[10px] font-bold">
                  SOFT7 API
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#9FE870] text-[#081C15] font-mono text-[10px] font-bold">
                  SOFT7 Connect
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#14C8D4] text-[#081C15] font-mono text-[10px] font-bold">
                  SOFT7 Core
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-4xl font-bold leading-snug text-[#F6F5F0]">
                Let&apos;s connect and work together to transform your ambitious
                idea into something real and extraordinary.
              </h3>

              <div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#9FE870] hover:underline"
                >
                  Let&apos;s Connect <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Upper Split + Pill Email Input */}
          <div className="pt-12 border-t border-white/10 grid md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-6 space-y-1">
              <p className="text-xs text-[#9AA8A0]">
                SOFT7 Technology delivers from
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold text-[#F6F5F0]">
                Global Studios &amp; Beyond.
              </p>
            </div>

            <div className="md:col-span-6 flex flex-col sm:flex-row sm:items-center md:justify-end gap-4">
              <form
                action="/contact"
                method="GET"
                className="flex items-center rounded-full border border-white/20 bg-[#1C211E] pl-4 pr-1.5 py-1.5 w-full sm:w-72"
              >
                <input
                  type="email"
                  name="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Enter your email to start a conversation"
                  className="bg-transparent text-xs text-[#F6F5F0] placeholder:text-[#8E9C95] flex-1 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Continue to contact"
                  className="w-7 h-7 rounded-full bg-[#F6F5F0] text-[#141715] flex items-center justify-center hover:bg-[#9FE870] transition-colors cursor-pointer shrink-0"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>

          {/* Giant Tracked S O F T 7 Wordmark */}
          <div
            aria-hidden="true"
            className="pt-4 font-display font-extrabold uppercase text-center text-[15vw] sm:text-[13vw] lg:text-[11.5rem] leading-[0.85] tracking-[0.22em] text-white/[0.08] select-none"
          >
            SOFT7
          </div>
        </div>
      </section>
    </div>
  );
}
