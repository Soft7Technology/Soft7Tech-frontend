"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CAPABILITIES } from "@/data/capabilities";

/**
 * /services: the four capability areas, a replica of the "Our Service"
 * list in the Aesthetic Labs reference, in SOFT7's colours.
 *
 * Rows: a label on the left, the area name centred in a plain grotesk,
 * a short justified line on the right. One row is open at a time: a
 * lighter panel with a full-width photo. The first is open to start;
 * clicking a row opens it.
 *
 * Entrance, once, when the list comes into view (as in the reference):
 * the open row's bar wipes out from a thin centre strip, its photo grows
 * down, then the other rows slide in from the left one by one.
 * Reduced motion: no entrance, rows switch without animating.
 */

// Unsplash stock (Unsplash License), temporary until SOFT7 supplies its
// own; IDs are listed in the QA report.
const AREA_PHOTO: Record<string, { src: string; alt: string }> = {
  "digital-engineering": {
    src: "/images/capabilities/digital-engineering.webp",
    alt: "A laptop screen showing code in a dark room",
  },
  "intelligent-automation": {
    src: "/images/capabilities/intelligent-automation.webp",
    alt: "A hand holding a lit phone in the dark",
  },
  "business-systems": {
    src: "/images/capabilities/business-systems.webp",
    alt: "An office seen through its windows at night, people at work inside",
  },
  "digital-infrastructure": {
    src: "/images/capabilities/digital-infrastructure.webp",
    alt: "Server racks lit green in a data centre",
  },
};

export default function CapabilityAreas() {
  const [open, setOpen] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  // Play the entrance once, when the list comes into view.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (typeof IntersectionObserver === "undefined") {
      list.setAttribute("data-in", "");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          list.setAttribute("data-in", "");
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(list);
    return () => io.disconnect();
  }, []);

  return (
    <section aria-labelledby="svc-title" className="bg-surface-0 py-[var(--section-y)]">
      <div className="s7-container">
        <h2 id="svc-title" className="font-serif text-lead italic text-ink">
          Our capabilities
        </h2>

        <ul ref={listRef} className="s7-svc mt-10 sm:mt-14">
          {CAPABILITIES.map((area, i) => {
            const isOpen = i === open;
            const photo = AREA_PHOTO[area.slug];
            return (
              <li
                key={area.slug}
                id={area.slug}
                data-open={isOpen ? "" : undefined}
                className="s7-svc-row scroll-mt-[var(--nav-h)] border-b border-line"
                style={{ "--i": i } as React.CSSProperties}
              >
                <div className="s7-svc-box">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${area.slug}-panel`}
                      onClick={() => setOpen(i)}
                      className="s7-svc-bar grid w-full items-center gap-3 px-4 py-7 text-left sm:px-6 lg:grid-cols-12 lg:gap-8"
                    >
                      <span className="text-body uppercase tracking-tight text-accent-text lg:col-span-3">
                        Area {String(i + 1).padStart(3, "0")}
                      </span>
                      <span className="s7-svc-name font-sans font-normal uppercase tracking-tight lg:col-span-6 lg:text-center lg:whitespace-nowrap">
                        {area.name}
                      </span>
                      <span className="s7-svc-desc max-w-[40ch] text-[0.8125rem] leading-relaxed text-ink lg:col-span-3 lg:justify-self-end">
                        {area.summary}
                      </span>
                    </button>
                  </h3>

                  <div id={`${area.slug}-panel`} className="s7-svc-panel" aria-hidden={!isOpen}>
                    <div className="min-h-0 overflow-hidden">
                      <div className="px-4 pb-6 sm:px-6">
                        <div className="s7-svc-photo relative aspect-[16/9] overflow-hidden rounded-xl bg-surface-3 lg:aspect-auto lg:h-[min(26rem,46svh)]">
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes="(min-width: 1024px) 85vw, 100vw"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
