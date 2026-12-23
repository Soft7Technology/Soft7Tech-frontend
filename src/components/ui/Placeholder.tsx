/**
 * Visible placeholders for content SOFT7 has not supplied or confirmed yet.
 * They are deliberately obvious so nothing invented can pass as real, and the
 * launch check (Phase 8) fails while any "PHOTO:" or "[CONFIRM:" remains.
 */

/** A media slot with the final aspect ratio, so layout will not shift later. */
export function MediaPlaceholder({
  label,
  ratio = "16 / 9",
  className = "",
}: {
  /** What the real photo should show, e.g. "SOFT7 team at work, Nagpur office". */
  label: string;
  /** CSS aspect-ratio, e.g. "4 / 5". */
  ratio?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Placeholder for a photo: ${label}`}
      style={{ aspectRatio: ratio }}
      className={`flex w-full items-end border border-dashed border-line-strong bg-surface-2 p-5 ${className}`}
    >
      <span className="s7-label text-ink-muted">PHOTO: {label}</span>
    </div>
  );
}

/** An inline fact we may not state until SOFT7 confirms it in writing. */
export function FactPlaceholder({ what }: { what: string }) {
  return (
    <span className="border-b border-dashed border-current text-accent-text">
      [CONFIRM: {what}]
    </span>
  );
}
