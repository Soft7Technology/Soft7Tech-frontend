"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ALL_SERVICES } from "@/data/capabilities";
import { PROJECTS } from "@/data/projects";

/**
 * "Exploded view" from the reference reels, applied to software: a product
 * taken apart into its four layers, shown stacked in an isometric view. The
 * top layer is a real screen (this site's own homepage); below it, the code,
 * the data model and the deploy steps behind it. The stack arrives closed
 * and lifts apart as you scroll it up the screen.
 *
 * Desktop: each layer's name and line sit beside it and move with it.
 * Phones: the stack sits above a plain list.
 * Reduced motion: shown half open, no movement.
 *
 * Interactive: each layer is a tab. Choosing one (click, tap, arrow keys)
 * slides that plane out of the stack and shows, underneath, the services
 * SOFT7 offers at that layer and a project where we built it.
 */

const LAYERS = [
  {
    name: "Interface",
    text: "What your customers and team see and use.",
    services: ["web-development", "mobile-app-development"],
    project: "startup-delivery-app",
  },
  {
    name: "Logic & APIs",
    text: "The rules of your business, written as code.",
    services: ["custom-software-development", "ai-business-automation", "whatsapp-api"],
    project: "soft7-whatsapp",
  },
  {
    name: "Data",
    text: "Leads, orders and records, kept in one place.",
    services: ["crm-lead-management", "system-integration"],
    project: "real-estate-leads-crm",
  },
  {
    name: "Infrastructure",
    text: "Servers, security and monitoring that keep it running.",
    services: ["white-label-saas-development", "it-consulting-managed-services"],
    project: "collabix",
  },
];

const serviceBySlug = (slug: string) => ALL_SERVICES.find((x) => x.slug === slug);
const projectBySlug = (slug: string) => PROJECTS.find((x) => x.slug === slug);

const TONES = ["bg-surface-0", "bg-surface-1", "bg-surface-2", "bg-surface-3"];

// What each lower layer shows: the code, data model and deploy steps
// behind a contact form, the kind of thing SOFT7 builds.
const PLANE_TEXT = [
  "",
  `export async function POST(req) {
  const form = await req.json();
  const lead = validate(form);
  if (!lead.ok) return error(400);

  await db.leads.insert(lead.data);
  await notify.team(lead.data);
  return ok({ received: true });
}`,
  `table leads
  id          uuid   primary key
  name        text   not null
  email       text   not null
  company     text
  requirement text
  message     text
  created_at  timestamp`,
  `$ npm run build
  compiled successfully
$ deploy --env production
  health check  /api/health  200
  backups       daily
  monitoring    on`,
];

export default function ExplodedStack() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Arrow keys move between layers (roving focus inside each tab list).
  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + LAYERS.length) % LAYERS.length;
    setActive(next);
    e.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  };

  const tab = (i: number) => ({
    role: "tab" as const,
    type: "button" as const,
    "aria-selected": i === active,
    "aria-controls": "s7-layer-panel",
    tabIndex: i === active ? 0 : -1,
    onClick: () => setActive(i),
  });

  const layer = LAYERS[active];
  const project = projectBySlug(layer.project);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--e", "0.6");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Closed while the stack comes into view; opens as its top moves from
      // 70% to 25% of the screen, then stays open.
      const p = Math.min(Math.max((vh * 0.7 - r.top) / (vh * 0.45), 0), 1);
      const e = p * p * (3 - 2 * p);
      el.style.setProperty("--e", e.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="s7-exploded">
      <div className="s7-exploded-stage" role="tablist" aria-label="Layers of a product" onKeyDown={onTabKey}>
        <div className="s7-exploded-stack" aria-hidden="true">
          {LAYERS.map((l, i) => (
            <div
              key={l.name}
              className={`s7-exploded-plane cursor-pointer ${TONES[i]}`}
              data-active={i === active ? "" : undefined}
              style={{ "--i": i } as React.CSSProperties}
              onClick={() => setActive(i)}
            >
              {i === 0 ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src="/images/layer-interface.jpg"
                  alt=""
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              ) : (
                <pre className="h-full overflow-hidden p-[6%] font-mono text-[clamp(6px,0.7vw,10px)] leading-relaxed text-ink-2">
                  {PLANE_TEXT[i]}
                </pre>
              )}
            </div>
          ))}
        </div>
        {/* Desktop: the layer names beside their planes are the tabs. */}
        {LAYERS.map((l, i) => (
          <button
            key={l.name}
            {...tab(i)}
            className="s7-exploded-label group hidden text-left lg:block"
            data-active={i === active ? "" : undefined}
            style={{ "--i": i } as React.CSSProperties}
          >
            <span className="block font-display text-lg font-bold text-ink transition-colors group-hover:text-accent-text group-data-[active]:text-accent-text">
              {l.name}
            </span>
            <span className="mt-1 block max-w-[28ch] text-body text-ink-2">{l.text}</span>
          </button>
        ))}
      </div>

      {/* Phones and tablets: the same tabs as a plain list under the stack. */}
      <div role="tablist" aria-label="Layers of a product" onKeyDown={onTabKey} className="mt-8 grid gap-2 sm:grid-cols-2 lg:hidden">
        {LAYERS.map((l, i) => (
          <button
            key={l.name}
            {...tab(i)}
            data-active={i === active ? "" : undefined}
            className="group border-l-2 border-line py-2 pl-4 text-left data-[active]:border-accent"
          >
            <span className="block font-display text-lg font-bold text-ink group-data-[active]:text-accent-text">{l.name}</span>
            <span className="mt-1 block text-body text-ink-2">{l.text}</span>
          </button>
        ))}
      </div>

      <div
        id="s7-layer-panel"
        role="tabpanel"
        aria-label={layer.name}
        className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2"
      >
        <div>
          <p className="text-body text-ink-muted">What we build at this layer</p>
          <ul className="mt-3 grid gap-2">
            {layer.services.map((slug) => {
              const sv = serviceBySlug(slug);
              return sv ? (
                <li key={slug}>
                  <Link href={`/services/${slug}`} className="text-lead font-semibold text-ink underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:text-accent-text">
                    {sv.name}
                  </Link>
                </li>
              ) : null;
            })}
          </ul>
        </div>
        {project && (
          <Link href={`/work/${project.slug}`} className="group grid grid-cols-[5.5rem_1fr] items-center gap-4 self-start">
            <span className="relative block aspect-square overflow-hidden bg-surface-2">
              {project.photo && (
                <Image src={project.photo.src} alt="" fill sizes="88px" className="object-cover" />
              )}
            </span>
            <span>
              <span className="block text-body text-ink-muted">From our work</span>
              <span className="mt-1 block font-display text-lg font-bold text-ink transition-colors group-hover:text-accent-text">
                {project.name}
              </span>
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}
