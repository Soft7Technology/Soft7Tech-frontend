"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * Scroll reveal. Marks its element with data-reveal; one shared
 * IntersectionObserver adds data-revealed the first time it enters the
 * viewport, and CSS in globals.css does the motion.
 *
 *  - "up"   text and blocks: fade + 24px rise   (default)
 *  - "fade" opacity only
 *  - "mask" images: unmask from the bottom edge
 *
 * Content is hidden only while JS runs (html.js), and never with
 * prefers-reduced-motion. Reveals play once; scrolling back up does not
 * hide anything again.
 */

type Variant = "up" | "fade" | "mask";

let observer: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "");
            observer?.unobserve(entry.target);
          }
        }
      },
      // Start slightly before the element is fully in view.
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 }
    );
  }
  return observer;
}

export default function Reveal({
  as: Tag = "div",
  variant = "up",
  delay = 0,
  className = "",
  children,
}: {
  as?: ElementType;
  variant?: Variant;
  /** ms; use small steps (60–120) to stagger siblings. */
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.setAttribute("data-revealed", "");
      return;
    }
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
