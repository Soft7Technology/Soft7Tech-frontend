"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface TeamStackCard {
  index: string;
  tagline: string;
  title: string;
  excerpt: string;
  scope: string;
  image: string;
  alt: string;
}

const TEAM_CARDS: TeamStackCard[] = [
  {
    index: "01",
    tagline: "Strategy & Ownership",
    title: "Project Manager / Delivery Lead",
    excerpt:
      "Your single point of contact from kickoff to launch. Translates business goals into a written weekly plan, tracks milestones, and keeps every sprint on schedule.",
    scope: "Website · Mobile App · CRM · Automation",
    image: "/images/studio-team.jpg",
    alt: "SOFT7 delivery lead collaborating with engineering team",
  },
  {
    index: "02",
    tagline: "Product & Interface",
    title: "UI/UX & Systems Designer",
    excerpt:
      "Crafts editorial interfaces, interactive prototypes, and scalable design systems—ensuring every screen is intuitive, accessible, and built for real users.",
    scope: "Website · Mobile App · CRM",
    image: "/images/workspace-product.jpg",
    alt: "SOFT7 product design workspace",
  },
  {
    index: "03",
    tagline: "Web & Mobile Engineering",
    title: "Frontend & Mobile Engineers",
    excerpt:
      "Engineers fast, responsive web applications in Next.js and native/cross-platform iOS and Android apps with smooth motion and crisp performance.",
    scope: "Website · Mobile App · CRM",
    image: "/images/work/collabix.webp",
    alt: "SOFT7 frontend and mobile engineering",
  },
  {
    index: "04",
    tagline: "APIs, AI & Integrations",
    title: "Backend & Automation Engineers",
    excerpt:
      "Architects databases, WhatsApp Business API pipelines, AI workflows, and third-party ERP/CRM integrations that run reliably at scale.",
    scope: "Mobile App · CRM · Automation",
    image: "/images/work/soft7-whatsapp.webp",
    alt: "SOFT7 backend and WhatsApp automation systems",
  },
  {
    index: "05",
    tagline: "Quality & Long-Term Scale",
    title: "QA & Managed Support",
    excerpt:
      "Verifies cross-device reliability, security, and edge cases before every release—and stays onboard post-launch for monitoring and iteration.",
    scope: "Website · Mobile App · CRM · Automation",
    image: "/images/architecture-office.jpg",
    alt: "SOFT7 studio architecture and operations",
  },
];

/**
 * /about: GSAP ScrollTrigger Stacked Cards ("Who Would Work On Your Project").
 * Each card pins smoothly below the navbar and scales down slightly as the
 * next card glides over it on desktop; stacks cleanly on mobile.
 */
export default function ProjectTeam() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(
        section.querySelectorAll(".s7-stack-card")
      );
      if (cards.length < 2) return;

      const lastIndex = cards.length - 1;
      const lastCardST = ScrollTrigger.create({
        trigger: cards[lastIndex],
        start: "top 120px",
      });

      cards.forEach((card, index) => {
        const targetScale = index === lastIndex ? 1 : 0.68 + index * 0.06;
        const topOffset = 92 + index * 18;
        const overlay = card.querySelector<HTMLElement>(".s7-stack-dim");

        const tl = gsap.timeline();
        tl.to(card, {
          scale: targetScale,
          ease: "none",
        });

        if (overlay && index !== lastIndex) {
          tl.to(
            overlay,
            {
              opacity: 0.42,
              ease: "none",
            },
            0
          );
        }

        ScrollTrigger.create({
          trigger: card,
          start: `top ${topOffset}px`,
          end: () => lastCardST.start,
          pin: true,
          pinSpacing: false,
          scrub: 0.35,
          animation: tl,
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="team-pick-title"
      className="s7-section border-t border-line bg-surface-0 overflow-x-clip"
    >
      <div className="s7-container">
        {/* Centered Editorial Header */}
        <header className="max-w-3xl mx-auto text-center space-y-5 pb-14 sm:pb-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-text">
            Delivery Team
          </p>
          <h2
            id="team-pick-title"
            className="font-display text-display-l font-bold uppercase text-ink"
          >
            Who would work on your project
          </h2>
          <p className="text-lead text-ink-2 max-w-[54ch] mx-auto leading-relaxed">
            Every engagement is staffed with dedicated specialists across
            strategy, design, engineering, automation, and quality—working as
            one unified team.
          </p>
        </header>

        {/* GSAP Stacked Cards Container */}
        <div className="max-w-[1160px] mx-auto space-y-8 lg:space-y-16">
          {TEAM_CARDS.map((card, idx) => (
            <article
              key={card.index}
              style={{ zIndex: idx + 1 }}
              className="s7-stack-card relative grid lg:grid-cols-2 gap-0 w-full min-h-[460px] lg:h-[76vh] lg:min-h-[540px] bg-surface-1 border border-line-strong overflow-hidden shadow-[0_30px_70px_-15px_rgba(0,0,0,0.45)] origin-top"
            >
              {/* Subtle Depth Dimming Overlay as Card Scales Back */}
              <div
                aria-hidden="true"
                className="s7-stack-dim pointer-events-none absolute inset-0 bg-[#081C15] opacity-0 z-20"
              />
              {/* Left: Description */}
              <div className="flex flex-col justify-center p-8 sm:p-12 space-y-5">
                <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent-text">
                  {card.index} &middot; {card.tagline}
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-bold text-ink leading-[1.1]">
                  {card.title}
                </h3>

                <p className="text-sm sm:text-base text-ink-2 leading-relaxed max-w-[44ch]">
                  {card.excerpt}
                </p>

                <div className="font-mono text-[11px] text-ink-muted pt-1">
                  Active on: {card.scope}
                </div>

                <div className="pt-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2.5 px-5 py-3 border border-ink text-ink hover:bg-ink hover:text-surface-0 font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                  >
                    <span>Start a project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Right: Full-Bleed Visual */}
              <figure className="relative min-h-[260px] lg:min-h-full overflow-hidden bg-[#081C15]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(min-width: 1024px) 580px, 100vw"
                  className="object-cover"
                />
              </figure>
            </article>
          ))}
        </div>

        {/* Breathing Spacer for Clean Unpin Transition */}
        <div className="hidden lg:block h-[36vh]" aria-hidden="true" />
      </div>
    </section>
  );
}
