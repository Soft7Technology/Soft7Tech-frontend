"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef } from "react";
import { useRouter } from "next/navigation";
import { FactPlaceholder } from "@/components/ui/Placeholder";
import { scramble } from "@/lib/scramble";
import type { Project } from "@/data/projects";

/**
 * One project in Selected Work. Reel effects, all fine-pointer only and off
 * with reduced motion:
 *  - liquid distortion: the image ripples once on hover (SVG displacement,
 *    applied only while it runs)
 *  - scramble: the project name resolves letter by letter on hover
 *  - walkthrough zoom: on click the image grows to fill the screen, then
 *    the page changes (keyboard, touch and modified clicks navigate as usual)
 */

const TONE: Record<Project["tone"], string> = {
  accent: "bg-accent text-on-accent",
  deep: "bg-surface-inverse text-ink-inverse",
  paper: "bg-surface-2 text-ink",
};

const RIPPLE_MS = 1100;
const ZOOM_MS = 650;

function motionOk() {
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function WorkCard({
  project,
  index,
  ratio,
  href = "/work",
}: {
  project: Project;
  index: number;
  ratio: string;
  href?: string;
}) {
  const router = useRouter();
  const filterId = `s7-liquid-${useId().replace(/:/g, "")}`;
  const posterRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<SVGFEDisplacementMapElement>(null);
  const noiseRef = useRef<SVGFETurbulenceElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const busy = useRef(false);

  const onEnter = () => {
    if (busy.current || !motionOk()) return;
    const poster = posterRef.current;
    const map = mapRef.current;
    const noise = noiseRef.current;
    if (!poster || !map || !noise) return;
    busy.current = true;
    if (nameRef.current) scramble(nameRef.current, { duration: 600 });
    poster.style.filter = `url(#${filterId})`;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(Math.max((t - start) / RIPPLE_MS, 0), 1);
      // Swell then settle: sin curve with decay.
      const amount = Math.sin(p * Math.PI) * (1 - p * 0.35) * 46;
      map.setAttribute("scale", amount.toFixed(2));
      noise.setAttribute("baseFrequency", `${(0.008 + p * 0.006).toFixed(4)} ${(0.016 + p * 0.01).toFixed(4)}`);
      if (p < 1) requestAnimationFrame(tick);
      else {
        poster.style.filter = "";
        map.setAttribute("scale", "0");
        busy.current = false;
      }
    };
    requestAnimationFrame(tick);
  };

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const poster = posterRef.current;
    if (!poster || !motionOk()) return;
    e.preventDefault();
    const r = poster.getBoundingClientRect();
    const clone = poster.cloneNode(true) as HTMLDivElement;
    clone.style.cssText = `position:fixed;z-index:80;margin:0;filter:none;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;`;
    clone.setAttribute("aria-hidden", "true");
    document.body.appendChild(clone);
    const grow = clone.animate(
      [
        { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` },
        { left: "0px", top: "0px", width: "100vw", height: "100vh" },
      ],
      { duration: ZOOM_MS, easing: "cubic-bezier(0.76, 0, 0.24, 1)", fill: "forwards" },
    );
    grow.finished.then(() => {
      router.push(href);
      // Let the next page paint under the cover, then lift it.
      window.setTimeout(() => {
        clone
          .animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: "forwards" })
          .finished.then(() => clone.remove());
      }, 350);
    });
  };

  return (
    <article className="group">
      <Link
        href={href}
        onMouseEnter={onEnter}
        onClick={onClick}
        className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
      >
        {/* Filter used only while the ripple runs. */}
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <filter id={filterId} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence ref={noiseRef} type="fractalNoise" baseFrequency="0.008 0.016" numOctaves={2} seed={index + 3} />
            <feDisplacementMap ref={mapRef} in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>

        <div className="s7-media s7-media-hover" style={{ aspectRatio: ratio }}>
          {/* Plain colour block until SOFT7 supplies the real image. */}
          <div
            ref={posterRef}
            data-media-inner
            role={project.photo ? undefined : "img"}
            aria-label={project.photo ? undefined : `Placeholder for an image: ${project.image}`}
            className={`absolute inset-0 flex items-end overflow-hidden p-5 sm:p-7 ${TONE[project.tone]}`}
          >
            {project.photo ? (
              <Image
                src={project.photo.src}
                alt={project.photo.alt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            ) : (
              // Launch check fails on this marker until a real image is in.
              <span className="s7-label relative max-w-[40ch] opacity-70">PHOTO: {project.image}</span>
            )}
          </div>
        </div>

        <h3 className="mt-5 font-display text-display-s font-bold text-ink transition-colors group-hover:text-accent-text">
          <span ref={nameRef}>{project.name}</span>
        </h3>
      </Link>

      <p className="mt-2 text-lead text-ink">{project.headline}</p>
      <p className="mt-3 text-body text-ink-muted">
        {project.kind} · {project.services.join(", ")}
      </p>
      <p className="mt-3 max-w-[48ch] text-body text-ink-2">{project.summary}</p>
      {project.confirm && (
        <p className="mt-3">
          <FactPlaceholder what={project.confirm} />
        </p>
      )}
    </article>
  );
}
