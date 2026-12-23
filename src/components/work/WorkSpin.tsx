"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import type { Project } from "@/data/projects";

/**
 * "Flavor spin" from the reference reels, for Selected Work on desktop.
 * One frame sits in a pinned stage; as you scroll, it spins half a turn
 * between projects and comes round showing the next one, while the stage
 * colour and the text beside it change with it. Scrolling is never
 * slowed or captured: the stage is simply sticky inside a tall block.
 *
 * Shown only on wide screens with motion allowed (see .s7-spin in
 * globals.css); phones and reduced motion get the card grid instead.
 */

// Stage colour per project: a theme for the tokens, plus the background.
const STAGE: Record<Project["tone"], { theme: "light" | "dark"; bg: string }> = {
  accent: { theme: "light", bg: "var(--accent)" },
  deep: { theme: "dark", bg: "var(--surface-0)" },
  paper: { theme: "light", bg: "var(--surface-2)" },
};

const ease = (t: number) => t * t * (3 - 2 * t);

export default function WorkSpin({ projects }: { projects: Project[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const currentRef = useRef(0);
  const router = useRouter();

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const frame = frameRef.current;
    if (!root || !stage || !frame) return;
    const n = projects.length;
    let raf = 0;
    let current = -1;

    const show = (i: number) => {
      if (i === current) return;
      current = i;
      currentRef.current = i;
      const s = STAGE[projects[i].tone];
      stage.dataset.theme = s.theme;
      stage.style.setProperty("--spin-bg", s.bg);
      root.querySelectorAll<HTMLElement>("[data-spin-item]").forEach((el) => {
        el.toggleAttribute("data-active", Number(el.dataset.spinItem) === i);
      });
    };

    const update = () => {
      raf = 0;
      const r = root.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      const p = travel > 0 ? Math.min(Math.max(-r.top / travel, 0), 1) : 0;
      // Hold on each project, spin in the middle third between two.
      const s = p * (n - 1);
      const k = Math.min(Math.floor(s), n - 2);
      const f = s - k;
      const turn = k + ease(Math.min(Math.max((f - 0.33) / 0.34, 0), 1));
      const angle = turn * 180;
      const face = Math.min(Math.floor((angle + 90) / 180), n - 1);
      const a = angle - face * 180; // -90..90: edge-on at the swap
      const lift = Math.sin((Math.abs(a) * Math.PI) / 180);
      frame.style.transform = `rotateY(${a.toFixed(2)}deg) scale(${(1 - lift * 0.08).toFixed(3)})`;
      show(face);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [projects]);

  return (
    <div ref={rootRef} className="s7-spin" style={{ "--n": projects.length } as React.CSSProperties}>
      <div
        ref={stageRef}
        className="s7-spin-stage"
        data-theme={STAGE[projects[0].tone].theme}
        style={{ "--spin-bg": STAGE[projects[0].tone].bg } as React.CSSProperties}
      >
        <div className="s7-container grid h-full items-center gap-10 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            {projects.map((p, i) => (
              <div key={p.slug} data-spin-item={i} data-active={i === 0 ? "" : undefined} className="s7-spin-text">
                <p className="text-body text-ink-2">
                  {p.kind} · {p.services.join(", ")}
                </p>
                <h3 className="mt-4 font-display text-display-m font-bold text-ink">{p.name}</h3>
                <p className="mt-4 text-lead text-ink">{p.headline}</p>
                <p className="mt-4 max-w-[46ch] text-body text-ink-2">{p.summary}</p>
                <div className="mt-6">
                  <Button href={`/work/${p.slug}`} variant="text" arrow>
                    Read about {p.name.split(":")[0]}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="s7-spin-view lg:col-span-6 lg:col-start-7">
            {/* The frame opens the project on show; the text link is the
                keyboard route, so the frame itself stays out of tab order. */}
            <div
              className="block cursor-pointer"
              aria-hidden="true"
              onClick={() => router.push(`/work/${projects[currentRef.current].slug}`)}
            >
              <div ref={frameRef} className="s7-spin-frame">
                {projects.map((p, i) =>
                  p.photo ? (
                    <Image
                      key={p.slug}
                      data-spin-item={i}
                      data-active={i === 0 ? "" : undefined}
                      src={p.photo.src}
                      alt={p.photo.alt}
                      fill
                      sizes="45vw"
                      className="s7-spin-img object-cover"
                    />
                  ) : null,
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
