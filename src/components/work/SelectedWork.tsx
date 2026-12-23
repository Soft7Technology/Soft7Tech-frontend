"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Plus,
  Search,
  Compass,
  Layers,
  Code2,
  Rocket,
  MessageSquare,
  Sparkles,
  Database,
  Smartphone,
  Globe,
  Cpu,
} from "lucide-react";
import { PROJECTS, WORK_SUMMARY } from "@/data/projects";

const FILTER_OPTIONS = [
  { id: "all", label: "Category" },
  { id: "In-house product", label: "In-House" },
  { id: "Client project", label: "Client Builds" },
] as const;

const PROCESS_STEPS = [
  {
    title: "Discovery",
    desc: "Map workflows, bottlenecks & technical scope",
    icon: Compass,
  },
  {
    title: "Architecture",
    desc: "Design systems, data models & clean UI",
    icon: Layers,
  },
  {
    title: "Engineering",
    desc: "Build web, mobile, CRM & AI automation",
    icon: Code2,
  },
  {
    title: "Launch & Scale",
    desc: "Deploy, integrate & support long-term",
    icon: Rocket,
  },
];

const WORK_PLATFORMS = [
  { label: "WhatsApp API", href: "/services/whatsapp-api", icon: MessageSquare },
  { label: "AI Automation", href: "/services/ai-business-automation", icon: Sparkles },
  { label: "CRM Systems", href: "/services/crm-lead-management", icon: Database },
  { label: "Custom Software", href: "/services/custom-software-development", icon: Cpu },
  { label: "Mobile Apps", href: "/services/mobile-app-development", icon: Smartphone },
  { label: "Web Platforms", href: "/services/web-development", icon: Globe },
];

/**
 * Homepage & /work Showcase — Closely matched to Dribbble Shot 26579522:
 * 1. Compact filter pills + right search (no divider) -> Asymmetric 2-column
 *    split (left corner-bracketed tri-tone headline + CTA, right 2x2 grid)
 * 2. Featured Spotlight split (clean photo left, open watermarked right panel
 *    with focal headline, CTA, and 3 thumbnail switchers + 3-col value strip)
 * 3. Contained deep-emerald 4-step Delivery Timeline card
 * 4. Compact 6-card sharp hairline capability strip
 */
export default function SelectedWork({
  showSeeAll = true,
}: {
  showSeeAll?: boolean;
}) {
  const [filter, setFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [spotlightIdx, setSpotlightIdx] = useState(0);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchesKind = filter === "all" || p.kind === filter;
      if (!matchesKind) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.headline.toLowerCase().includes(q) ||
        p.services.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [filter, query]);

  const spotlightProjects = PROJECTS.slice(0, 3);
  const spotlight = spotlightProjects[spotlightIdx] ?? PROJECTS[0];

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative bg-surface-0"
    >
      {/* PART 1: COMPACT FILTER BAR + ASYMMETRIC 2x2 WORK GRID */}
      <div className="py-14 sm:py-20">
        <div className="s7-container space-y-10">
          {/* Top Filter Pills & Compact Search (no divider line) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {FILTER_OPTIONS.map((opt) => {
                const active = filter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFilter(opt.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                      active
                        ? "bg-ink text-surface-0"
                        : "bg-surface-1 text-ink-2 hover:text-ink"
                    }`}
                  >
                    <span>{opt.label}</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-65" />
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-52">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search selected work"
                className="w-full h-9 pl-3.5 pr-9 text-xs bg-surface-1 text-ink placeholder:text-ink-muted rounded-sm focus:outline-none focus:ring-1 focus:ring-accent-text"
              />
              <Search className="w-3.5 h-3.5 text-ink-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Asymmetric 2-Zone Split: Left Editorial Anchor + Right 2x2 Grid */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Editorial Column (~38%) */}
            <div className="min-w-0 lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="inline-flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="inline-flex items-center gap-[2px] h-3.5"
                >
                  <span className="w-[1.5px] h-full bg-ink-muted" />
                  <span className="w-[1px] h-3 bg-ink-muted/70" />
                  <span className="w-[2px] h-full bg-ink-muted" />
                  <span className="w-[1px] h-2.5 bg-ink-muted/70" />
                </span>
                <span className="px-2 py-0.5 font-mono text-[11px] font-semibold bg-accent-text text-surface-0 rounded-[2px]">
                  02
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-2">
                  Selected Work
                </span>
              </div>

              {/* Corner-Bracketed Tri-Tone Headline */}
              <div className="relative inline-block py-3 px-4">
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-line-strong"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-line-strong"
                />

                <h2
                  id="work-title"
                  className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.03em] leading-[0.98]"
                >
                  <span className="block text-accent-text">Discover</span>
                  <span className="block text-ink">Our Digital</span>
                  <span className="block text-ink-muted">Products</span>
                </h2>
              </div>

              <p className="text-sm sm:text-base text-ink-2 max-w-[38ch] leading-relaxed">
                Products we build and run ourselves, alongside custom platforms,
                CRMs, and automation engineered for growing teams.
              </p>

              {/* Sharp Architectural CTA with White Square Arrow Prefix */}
              <div className="pt-2">
                <Link
                  href={showSeeAll ? "/work" : "/contact"}
                  className="group inline-flex items-center gap-3 bg-accent-text hover:opacity-90 text-surface-0 px-3 py-2.5 rounded-[2px] font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-opacity"
                >
                  <span className="w-6 h-6 bg-surface-0 text-ink flex items-center justify-center rounded-[1px]">
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="pr-1">
                    {showSeeAll ? "See All Work" : "Start A Project"}
                  </span>
                </Link>
              </div>
            </div>

            {/* Right 2x2 Sharp Hairline Project Grid (~62%) */}
            <div className="min-w-0 lg:col-span-7">
              {filteredProjects.length === 0 ? (
                <div className="border border-line p-12 text-center text-sm text-ink-muted">
                  No projects match &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  {filteredProjects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/work/${project.slug}`}
                      className="group min-w-0 border border-line bg-surface-0 hover:border-accent-text transition-colors flex flex-col justify-between rounded-[2px]"
                    >
                      {/* Clean Centered Media Zone (tall near-square proportions) */}
                      <div className="p-6 pb-3 flex-1 flex items-center">
                        <div className="relative aspect-[1/0.92] w-full overflow-hidden bg-surface-1">
                          {project.photo ? (
                            <Image
                              src={project.photo.src}
                              alt={project.photo.alt}
                              fill
                              sizes="(min-width: 1024px) 28vw, (min-width: 640px) 46vw, 100vw"
                              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center font-mono text-xs text-ink-muted">
                              {project.name}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Clean 2-Line Footer + Borderless [+] Icon (zero truncation) */}
                      <div className="px-5 pb-4 pt-1 flex items-end justify-between gap-3">
                        <div className="min-w-0 space-y-1">
                          <h3 className="font-display text-sm font-semibold text-ink leading-snug group-hover:text-accent-text transition-colors">
                            {project.name}
                          </h3>
                          <p className="font-mono text-[11px] text-ink-muted">
                            {project.services[0]}
                          </p>
                        </div>

                        <span
                          aria-hidden="true"
                          className="w-6 h-6 shrink-0 flex items-center justify-center text-ink-2 group-hover:text-accent-text transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* PART 2: FEATURED SPOTLIGHT SPLIT (Dribbble Section 04) */}
      <div className="py-14 sm:py-20 bg-surface-0">
        <div className="s7-container space-y-12">
          {/* Split Section Header */}
          <div className="grid lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="inline-flex items-center gap-[2px] h-3.5"
                >
                  <span className="w-[1.5px] h-full bg-ink-muted" />
                  <span className="w-[1px] h-3 bg-ink-muted/70" />
                  <span className="w-[2px] h-full bg-ink-muted" />
                  <span className="w-[1px] h-2.5 bg-ink-muted/70" />
                </span>
                <span className="px-2 py-0.5 font-mono text-[11px] font-semibold bg-accent-text text-surface-0 rounded-[2px]">
                  03
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-2">
                  Flagship
                </span>
              </div>

              <div className="relative inline-block py-2.5 px-4">
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-line-strong"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-line-strong"
                />
                <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[-0.03em] leading-[0.98]">
                  <span className="block text-accent-text">Flagship</span>
                  <span className="block text-ink">Software, Built</span>
                  <span className="block text-ink-muted">For Teams</span>
                </h3>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-sm text-ink-2 leading-relaxed max-w-[40ch] lg:ml-auto">
                Every system we ship—whether our own product or a client
                platform—is engineered for long-term operational reliability.
              </p>
            </div>
          </div>

          {/* Spotlight Hero: Clean Dark Visual Left + Borderless Watermarked Panel Right */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left (~45%): Clean High-Contrast Visual (no overlaid text) */}
            <div className="lg:col-span-5 relative aspect-square bg-[#081C15] overflow-hidden rounded-[2px]">
              {spotlight.photo && (
                <Image
                  src={spotlight.photo.src}
                  alt={spotlight.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
              )}
            </div>

            {/* Right (~55%): Borderless, Open Watermark on Right, Focal Headline & Thumbnails */}
            <div className="lg:col-span-7 relative py-6 sm:py-10 overflow-hidden">
              {/* Giant Faint Watermark Sitting in Open Right-Hand Space */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute right-0 top-1/2 -translate-y-1/2 font-display font-bold uppercase text-[6.5rem] sm:text-[9rem] leading-[0.82] tracking-tighter text-ink/[0.04] text-right"
              >
                <div>SOFT7</div>
                <div>SOFT7</div>
                <div>SOFT7</div>
              </div>

              <div className="relative z-10 max-w-md space-y-5">
                <div className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                  {spotlight.kind}
                </div>

                <h4 className="font-display text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-[1.05]">
                  {spotlight.name}
                </h4>

                <p className="text-sm text-ink-2 leading-relaxed">
                  {spotlight.headline}
                </p>

                <div className="pt-1">
                  <Link
                    href={`/work/${spotlight.slug}`}
                    className="group inline-flex items-center gap-3 bg-accent-text hover:opacity-90 text-surface-0 px-3 py-2.5 rounded-[2px] font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-opacity"
                  >
                    <span className="w-6 h-6 bg-surface-0 text-ink flex items-center justify-center rounded-[1px]">
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span className="pr-1">Explore Case Study</span>
                  </Link>
                </div>

                {/* 3 Small Square Bordered Thumbnail Switchers */}
                <div className="pt-4 flex items-center gap-2.5">
                  {spotlightProjects.map((proj, idx) => {
                    const active = idx === spotlightIdx;
                    return (
                      <button
                        key={proj.slug}
                        type="button"
                        onClick={() => setSpotlightIdx(idx)}
                        aria-label={`Preview ${proj.name}`}
                        className={`relative w-12 h-12 rounded-[2px] overflow-hidden border transition-all cursor-pointer ${
                          active
                            ? "border-accent-text ring-1 ring-accent-text"
                            : "border-line opacity-65 hover:opacity-100"
                        }`}
                      >
                        {proj.photo && (
                          <Image
                            src={proj.photo.src}
                            alt=""
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column Value Strip Bounded by Hairline Rules (Cols 1-2 quiet, Col 3 bold emerald) */}
          <div className="border-y border-line py-7 grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 text-xs text-ink-muted leading-relaxed">
              <span className="block font-semibold text-ink-2 mb-0.5">
                {WORK_SUMMARY.title}
              </span>
              Web apps, mobile apps, CRMs &amp; automation.
            </div>
            <div className="md:col-span-4 text-xs text-ink-muted leading-relaxed">
              Built for startups and growing global teams with full code
              ownership.
            </div>
            <div className="md:col-span-4 font-display text-base sm:text-lg font-bold text-accent-text md:text-right leading-snug">
              {WORK_SUMMARY.headline}
            </div>
          </div>
        </div>
      </div>

      {/* PART 3: CONTAINED DEEP EMERALD 4-STEP PROCESS TIMELINE (Dribbble Section 05) */}
      <div className="py-10 sm:py-14">
        <div className="s7-container">
          <div className="relative overflow-hidden rounded-[2px] bg-gradient-to-br from-[#081C15] via-[#0A3D2C] to-[#062E22] text-[#F6F5F0] px-6 py-16 sm:px-12 sm:py-20">
            {/* Subtle Architectural Watermark Silhouette */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-display font-bold uppercase text-[10rem] sm:text-[15rem] tracking-tighter text-white/[0.03]"
            >
              SOFT7
            </div>

            <div className="relative z-10 space-y-14">
              <div className="text-center max-w-2xl mx-auto space-y-5">
                <div className="relative inline-block py-2 px-5">
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-white/40"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-white/40"
                  />
                  <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[-0.03em] leading-[1.02] text-[#F6F5F0]">
                    How We Deliver Every Build
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#C4D0C9]">
                  A disciplined four-stage engineering process from initial
                  discovery to production scale.
                </p>
                <div>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-3 bg-[#1F7A5A] hover:bg-[#258F6A] text-[#F6F5F0] px-3 py-2.5 rounded-[2px] font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                  >
                    <span className="w-6 h-6 bg-[#F6F5F0] text-[#081C15] flex items-center justify-center rounded-[1px]">
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span className="pr-1">Start A Project</span>
                  </Link>
                </div>
              </div>

              {/* 4-Node Horizontal Timeline Connected by Dashed Lines */}
              <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-2">
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute top-9 left-[12%] right-[12%] border-t border-dashed border-white/35"
                />
                {PROCESS_STEPS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="relative flex flex-col items-center text-center space-y-3"
                    >
                      <div className="w-14 h-14 rounded-full bg-[#F6F5F0] text-[#081C15] flex items-center justify-center shadow-sm relative z-10">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="font-display text-lg font-bold text-[#F6F5F0] pt-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-[#C4D0C9] max-w-[26ch] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PART 4: COMPACT 6-CARD SHARP HAIRLINE PLATFORM STRIP (Dribbble Section 06) */}
      <div className="py-10 sm:py-14 bg-surface-0">
        <div className="s7-container">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {WORK_PLATFORMS.map((plat) => {
              const Icon = plat.icon;
              return (
                <Link
                  key={plat.label}
                  href={plat.href}
                  className="group border border-line bg-surface-0 hover:border-accent-text p-4 aspect-[1.25/1] flex flex-col justify-between rounded-[2px] transition-colors"
                >
                  <Icon className="w-5 h-5 text-ink-muted group-hover:text-ink transition-colors" />
                  <span className="font-display text-sm font-semibold text-accent-text group-hover:underline">
                    {plat.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
