"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import SectionIntro from "@/components/ui/SectionIntro";
import { CAPABILITIES } from "@/data/capabilities";

/**
 * Homepage 03: Capabilities as a four-piece puzzle. Each capability area is
 * one piece holding its services; tabs and blanks interlock, because the
 * services are meant to be used together.
 *
 * Desktop: a 2 x 2 puzzle. Phones and tablets: one column, each piece
 * locking into the one below.
 *
 * Motion (off with reduced motion): the pieces start slightly apart and
 * snap together when the section arrives; a hovered piece pulls a little
 * out of the puzzle (fine pointers).
 *
 * How the shapes work: a tab is a circle in the piece's own colour sitting
 * across its edge; a blank is a circle in the section colour cut into the
 * neighbour at the same point. Assembled, the tab covers the blank exactly.
 * Pieces stack top-left over bottom-right (z-index) so tabs paint on top.
 */

type Side = "right" | "bottom" | "left" | "top";
type Notch = { side: Side; kind: "tab" | "blank"; when: "all" | "lg" | "sm" };

// Notches per piece for the 2 x 2 (lg) and stacked layouts.
const PIECES: {
  fill: string;
  text: string;
  z: string;
  from: string;
  /** Hover: how far the piece pulls out of the puzzle. */
  pull: string;
  notches: Notch[];
}[] = [
  {
    fill: "bg-accent",
    text: "text-on-accent",
    z: "z-40",
    from: "-6% -10% -2deg",
    pull: "-0.75rem -0.75rem",
    notches: [
      { side: "right", kind: "tab", when: "lg" },
      { side: "bottom", kind: "tab", when: "all" },
    ],
  },
  {
    fill: "bg-surface-inverse",
    text: "text-ink-inverse",
    z: "z-30",
    from: "6% -12% 2.5deg",
    pull: "0.75rem -0.75rem",
    notches: [
      { side: "left", kind: "blank", when: "lg" },
      { side: "top", kind: "blank", when: "sm" },
      { side: "bottom", kind: "tab", when: "all" },
    ],
  },
  {
    fill: "bg-surface-3",
    text: "text-ink",
    z: "z-20",
    from: "-8% 10% 2deg",
    pull: "-0.75rem 0.75rem",
    notches: [
      { side: "top", kind: "blank", when: "all" },
      { side: "right", kind: "tab", when: "lg" },
      { side: "bottom", kind: "tab", when: "sm" },
    ],
  },
  {
    fill: "bg-accent",
    text: "text-on-accent",
    z: "z-10",
    from: "7% 12% -2.5deg",
    pull: "0.75rem 0.75rem",
    notches: [
      { side: "left", kind: "blank", when: "lg" },
      { side: "top", kind: "blank", when: "all" },
    ],
  },
];

const WHEN = { all: "", lg: "hidden lg:block", sm: "lg:hidden" } as const;

export default function Capabilities() {
  const puzzleRef = useRef<HTMLDivElement>(null);

  // Snap together once on arrival.
  useEffect(() => {
    const el = puzzleRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.assembled = "";
        // After the snap, hover moves should be quick and unstaggered.
        window.setTimeout(() => (el.dataset.settled = ""), 1600);
        io.disconnect();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="s7-section overflow-x-clip bg-surface-0">
      <div className="s7-container">
        <SectionIntro titleId="capabilities-title" title="Technology capabilities. Business outcomes.">
          <p>Nine services in four areas.</p>
        </SectionIntro>

        <div ref={puzzleRef} className="s7-puzzle mt-14 grid sm:mt-20 lg:grid-cols-2">
          {CAPABILITIES.map((g, i) => {
            const p = PIECES[i];
            const [fx, fy, fr] = p.from.split(" ");
            return (
              <article
                key={g.slug}
                aria-labelledby={`cap-${g.slug}`}
                className={`s7-piece relative ${p.z} ${p.fill} ${p.text}`}
                style={{ "--n": i, "--fx": fx, "--fy": fy, "--fr": fr, "--pull": p.pull } as React.CSSProperties}
              >
                {p.notches.map((n) => (
                  <span
                    key={`${n.side}-${n.when}`}
                    aria-hidden="true"
                    className={`s7-notch s7-notch-${n.side} ${
                      n.kind === "tab" ? `z-20 ${p.fill}` : "z-10 bg-surface-0"
                    } ${WHEN[n.when]}`}
                  />
                ))}
                <div className="relative z-30 flex h-full min-h-[22rem] flex-col justify-between gap-12 px-8 py-14 sm:px-14 lg:min-h-[26rem] lg:px-16 lg:py-16">
                  <h3 id={`cap-${g.slug}`} className="max-w-[12ch] font-display text-display-m font-bold leading-none">
                    {g.name}
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {g.services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="text-lead transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                        >
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
