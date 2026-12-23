import type { ReactNode } from "react";

/** Small italic serif label that opens each section, as in the reference. */
export function Kicker({ children, id, as: Tag = "p" }: { children: ReactNode; id?: string; as?: "p" | "h2" }) {
  return (
    <Tag id={id} className="font-serif text-lead italic text-ink">
      {children}
    </Tag>
  );
}

/** Four-point sparkle. Decorative; twinkles slowly when motion is allowed. */
export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`s7-sparkle pointer-events-none absolute size-6 text-ink ${className}`}>
      <path
        fill="currentColor"
        d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z"
      />
    </svg>
  );
}

/** Accent word set in the italic serif. */
export function Serif({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return <span className={`font-serif font-normal italic ${accent ? "text-accent-text" : ""}`}>{children}</span>;
}
