import Button from "@/components/ui/Button";
import ParticleMark from "@/components/motion/ParticleMark";
import CapabilityTrail from "@/components/motion/CapabilityTrail";
import HeroHeadline from "./HeroHeadline";
import { COMPANY } from "@/data/company";

/**
 * Homepage 01: Hero. Editorial and typographic: the headline is the
 * artwork. No 3D, no left-text/right-object split.
 *
 * Reel effects: "photo trail" (tiles naming SOFT7's services follow the
 * cursor; CapabilityTrail), "particle scatter" (the SOFT7 mark in dots,
 * blown apart by the cursor; ParticleMark) and the headline's typographic
 * edition change every 10 seconds (HeroHeadline). All respect reduced
 * motion.
 */
export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-surface-0 pt-[var(--nav-h)]"
    >
      <CapabilityTrail />

      <div className="s7-container relative z-20 flex flex-1 flex-col">
        {/* Headline: the artwork. Real text in the h1; spaces kept for
            screen readers, lines are blocks visually. */}
        <div className="relative flex flex-1 items-center py-12 sm:py-16 lg:py-12">
          {/* Particle scatter: the SOFT7 mark in dots, in the open space
              right of the headline (desktop only). */}
          <ParticleMark className="pointer-events-none absolute right-0 top-1/2 hidden w-[clamp(15rem,24vw,24rem)] -translate-y-[12%] lg:block" />
          {/* Typographic editions rotate every 10s (see HeroHeadline). */}
          <div className="relative z-10 w-full">
            <HeroHeadline text={COMPANY.statement} />
          </div>
        </div>

        {/* Statement, calls to action, cue to the work. */}
        <div data-trail-stop className="grid gap-8 border-t border-line pb-10 pt-7 sm:pb-12 lg:grid-cols-12 lg:items-end">
          <p
            className="s7-fade-up s7-balance max-w-xl text-lead text-ink-2 lg:col-span-6"
            style={{ "--delay": "520ms" } as React.CSSProperties}
          >
            {COMPANY.positioning}
          </p>
          <div
            className="s7-fade-up flex flex-wrap items-center gap-x-6 gap-y-3 lg:col-span-6 lg:justify-end"
            style={{ "--delay": "640ms" } as React.CSSProperties}
          >
            <Button href="/work" size="lg">
              Explore our work
            </Button>
            <Button href="/contact" variant="text" size="lg">
              Let&apos;s talk
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
