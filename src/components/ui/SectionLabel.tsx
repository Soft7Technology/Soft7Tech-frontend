/**
 * Section label: one short word or phrase, top-left of a section.
 * No numbering, no decorative rule: it must say something the headline
 * doesn't.
 */
export default function SectionLabel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={`s7-label text-ink-muted ${className}`}>{children}</p>
  );
}
