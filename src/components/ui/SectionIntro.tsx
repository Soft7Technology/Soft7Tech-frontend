import type { ReactNode } from "react";
import SectionLabel from "./SectionLabel";
import Reveal from "@/components/motion/Reveal";

/**
 * The standard opening of a homepage section, on the editorial split:
 * label in the narrow column, large headline (and optional intro) in the
 * wide one. Keeps every section's hierarchy identical without repeating
 * markup.
 */
export default function SectionIntro({
  label,
  title,
  titleId,
  children,
  className = "",
  titleAs: Title = "h2",
}: {
  /** h1 when the section opens an inner page. */
  titleAs?: "h1" | "h2";
  /** Optional; leave out when it would only repeat the headline. */
  label?: string;
  title: ReactNode;
  /** id for aria-labelledby on the section. */
  titleId?: string;
  /** Optional intro paragraph or actions under the headline. */
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`s7-split ${className}`}>
      {label ? (
        <SectionLabel className="self-start lg:pt-4">{label}</SectionLabel>
      ) : (
        <span aria-hidden="true" />
      )}
      <div>
        <Reveal>
          <Title
            id={titleId}
            className="s7-balance max-w-[16ch] font-display text-display-l font-bold text-ink"
          >
            {title}
          </Title>
        </Reveal>
        {children && (
          <Reveal delay={90} className="mt-8 max-w-2xl text-lead text-ink-2">
            {children}
          </Reveal>
        )}
      </div>
    </div>
  );
}
