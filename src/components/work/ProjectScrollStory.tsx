"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

// Distinct SOFT7 palette bands scrubbed by GSAP ScrollTrigger (#40)
const CHAPTER_THEMES = [
  { bg: "#081C15", ink: "#F6F5F0", muted: "#9AA8A0", accent: "#9FE870" },
  { bg: "#0A3D2C", ink: "#F6F5F0", muted: "#C4D0C9", accent: "#2CC84D" },
  { bg: "#121714", ink: "#F6F5F0", muted: "#9AA8A0", accent: "#9FE870" },
  { bg: "#F6F5F0", ink: "#121714", muted: "#5D6A63", accent: "#0A3D2C" },
];

const FEATURE_MEDIA_POOL = [
  { src: "/images/capabilities/intelligent-automation.webp", alt: "AI & business automation" },
  { src: "/images/work/customer-support.webp", alt: "Shared team inbox & customer support" },
  { src: "/images/capabilities/digital-engineering.webp", alt: "Custom software engineering" },
  { src: "/images/work/security-shield.webp", alt: "Official API & enterprise security" },
  { src: "/images/capabilities/business-systems.webp", alt: "CRM & business systems" },
  { src: "/images/capabilities/digital-infrastructure.webp", alt: "Cloud infrastructure & integration" },
  { src: "/images/layer-interface.jpg", alt: "Layered interface architecture" },
  { src: "/images/workspace-product.jpg", alt: "Product engineering workspace" },
  { src: "/images/studio-team.jpg", alt: "Team collaboration and workflow" },
  { src: "/images/architecture-office.jpg", alt: "Enterprise architecture and operations" },
];

function getChapterMedia(project: Project, index: number) {
  if (project.slug === "soft7-whatsapp") {
    const map = [
      { src: "/images/work/soft7-whatsapp.webp", alt: "Bulk WhatsApp campaigns" },
      { src: "/images/capabilities/intelligent-automation.webp", alt: "No-code AI chatbot workflows" },
      { src: "/images/work/customer-support.webp", alt: "Shared team inbox for customer chats" },
      { src: "/images/work/security-shield.webp", alt: "Official WhatsApp Business API infrastructure" },
    ];
    return map[index % map.length];
  }
  if (project.slug === "collabix") {
    const map = [
      { src: "/images/work/collabix.webp", alt: "Assign work across teams" },
      { src: "/images/capabilities/business-systems.webp", alt: "Track project progress in real time" },
      { src: "/images/layer-interface.jpg", alt: "Monitor screen activity and velocity" },
      { src: "/images/studio-team.jpg", alt: "Built for in-office, remote and hybrid teams" },
    ];
    return map[index % map.length];
  }
  if (project.slug === "shared-team-inbox") {
    const map = [
      { src: "/images/work/customer-support.webp", alt: "Multi-agent conversation routing" },
      { src: "/images/studio-team.jpg", alt: "Internal team notes & mentions" },
      { src: "/images/capabilities/digital-infrastructure.webp", alt: "Real-time SLA & response tracking" },
      { src: "/images/capabilities/business-systems.webp", alt: "Full customer timeline in one view" },
    ];
    return map[index % map.length];
  }
  if (project.slug === "no-code-ai-chatbots") {
    const map = [
      { src: "/images/capabilities/intelligent-automation.webp", alt: "Visual drag-and-drop flow builder" },
      { src: "/images/layer-interface.jpg", alt: "AI answers trained on your docs" },
      { src: "/images/work/customer-support.webp", alt: "Instant human-agent escalation" },
      { src: "/images/work/real-estate-leads-crm.webp", alt: "Automated lead capture into CRM" },
    ];
    return map[index % map.length];
  }
  if (project.slug === "white-label-saas") {
    const map = [
      { src: "/images/capabilities/digital-engineering.webp", alt: "Custom domain & brand identity" },
      { src: "/images/work/security-shield.webp", alt: "Multi-tenant workspace isolation" },
      { src: "/images/workspace-product.jpg", alt: "Partner & reseller admin portals" },
      { src: "/images/capabilities/digital-infrastructure.webp", alt: "Managed cloud & ongoing updates" },
    ];
    return map[index % map.length];
  }
  if (index === 0 && project.photo) {
    return project.photo;
  }
  return FEATURE_MEDIA_POOL[(index + 1) % FEATURE_MEDIA_POOL.length];
}

/**
 * Prismic #40: Change background color with GSAP ScrollTrigger.
 * Smoothly scrubs the page background & text colors across each feature
 * chapter as the visitor scrolls through the project/product story.
 */
export default function ProjectScrollStory({
  project,
  nextProject,
}: {
  project: Project;
  nextProject: Project;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const bands = gsap.utils.toArray<HTMLElement>(
        wrapper.querySelectorAll("[data-bg-band]")
      );

      bands.forEach((band) => {
        const bg = band.dataset.bgBand;
        const ink = band.dataset.inkBand;
        if (!bg || !ink) return;

        ScrollTrigger.create({
          trigger: band,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => {
            gsap.to(wrapper, {
              backgroundColor: bg,
              color: ink,
              duration: 0.65,
              ease: "power2.out",
            });
          },
          onEnterBack: () => {
            gsap.to(wrapper, {
              backgroundColor: bg,
              color: ink,
              duration: 0.65,
              ease: "power2.out",
            });
          },
        });
      });

      // Subtle scroll-linked parallax on each chapter visual
      const visuals = gsap.utils.toArray<HTMLElement>(
        wrapper.querySelectorAll(".s7-story-visual")
      );
      visuals.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, scale: 0.96 },
          {
            y: -16,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, [project.slug]);

  return (
    <div
      ref={wrapperRef}
      style={{ backgroundColor: "#F6F5F0", color: "#121714" }}
      className="transition-colors duration-300"
    >
      {/* OPENING HEADER BAND */}
      <section
        data-bg-band="#F6F5F0"
        data-ink-band="#121714"
        className="pt-[calc(var(--nav-h)+3rem)] pb-16 sm:pb-24"
      >
        <div className="s7-container space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] opacity-75 hover:opacity-100 transition-opacity"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Products
            </Link>
            <span className="font-mono text-xs uppercase tracking-[0.16em] opacity-65">
              {project.kind} &middot; {project.services.join(" / ")}
            </span>
          </div>

          <div className="max-w-4xl space-y-6">
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-[-0.035em] leading-[1.03]">
              {project.name}
            </h1>
            <p className="text-xl sm:text-2xl opacity-85 max-w-[42ch] leading-snug">
              {project.headline}
            </p>
            <p className="text-base opacity-75 max-w-[56ch] leading-relaxed">
              {project.summary}
            </p>
          </div>

          {project.photo && (
            <div className="relative aspect-[16/9] overflow-hidden border border-current/15 bg-[#081C15]">
              <Image
                src={project.photo.src}
                alt={project.photo.alt}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* FEATURE CHAPTERS: #27 CSS INVERTED REVEAL SCROLLER + #40 GSAP BG COLOR */}
      <div
        className="s7-inv-scroller border-t border-current/15"
        style={{ "--count": project.features.length } as React.CSSProperties}
      >
        {project.features.map((feature, idx) => {
          const theme = CHAPTER_THEMES[idx % CHAPTER_THEMES.length];
          const media = getChapterMedia(project, idx);

          return (
            <article
              key={feature}
              id={`chapter-${idx}`}
              data-bg-band={theme.bg}
              data-ink-band={theme.ink}
              style={{ "--index": idx } as React.CSSProperties}
              className="s7-inv-article py-16 lg:py-0 scroll-mt-[var(--nav-h)] border-b border-current/10 lg:border-b-0"
            >
              <div className="s7-container h-full grid lg:block gap-8 items-center">
                {/* Left 44% Info Column (scrolls naturally over subtle bg) */}
                <div className="s7-inv-info space-y-6 lg:pr-10">
                  <div
                    style={{ color: theme.accent }}
                    className="font-mono text-xs font-semibold uppercase tracking-[0.2em]"
                  >
                    0{idx + 1} / Capability Module
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.06]">
                    {feature}
                  </h2>

                  <p className="text-base opacity-80 leading-relaxed max-w-[40ch]">
                    Engineered as a core pillar of {project.name}—designed for
                    speed, clarity, and daily operational reliability across your
                    team.
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-5">
                    <Link
                      href="/contact"
                      style={{
                        backgroundColor: theme.accent,
                        color: theme.bg === "#F6F5F0" ? "#F6F5F0" : "#081C15",
                      }}
                      className="px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
                    >
                      Book a demo <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    {project.slug === "soft7-whatsapp" && (
                      <a
                        href="https://app.soft7.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] underline underline-offset-4 opacity-85 hover:opacity-100"
                      >
                        Launch app.soft7.in{" "}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right 54% Inverted Curtain-Reveal Image Panel */}
                <div className="s7-inv-img-wrap">
                  <div className="s7-inv-img-media relative aspect-[4/3] lg:aspect-auto lg:w-full lg:h-full overflow-hidden border border-current/15 lg:border-0 bg-[#081C15]">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      sizes="(min-width: 1024px) 54vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* NEXT PROJECT FOOTER BAND */}
      <section
        data-bg-band="#081C15"
        data-ink-band="#F6F5F0"
        className="py-20 sm:py-28 border-t border-current/15"
      >
        <div className="s7-container flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#9FE870]">
              Next in Suite
            </p>
            <Link
              href={`/work/${nextProject.slug}`}
              className="block font-display text-3xl sm:text-5xl font-bold hover:text-[#9FE870] transition-colors"
            >
              {nextProject.name}
            </Link>
          </div>

          <Link
            href="/contact"
            className="px-6 py-3.5 bg-[#9FE870] text-[#081C15] font-mono text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] inline-flex items-center gap-2 self-start sm:self-auto"
          >
            Start a project <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
