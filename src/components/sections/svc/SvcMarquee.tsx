/**
 * "Why SOFT7" banner after the reference: a full-width accent band with the
 * line repeating and scrolling sideways. Reduced motion: it stands still.
 */
export default function SvcMarquee() {
  const item = (k: number) => (
    <span key={k} className="flex shrink-0 items-center gap-[0.5em] pr-[0.5em]">
      Why SOFT7
      <span aria-hidden="true" className="inline-block size-[0.42em] rounded-full bg-on-accent" />
    </span>
  );
  return (
    <div className="overflow-hidden bg-accent py-4 text-on-accent sm:py-5">
      <p className="sr-only">Why SOFT7</p>
      <div aria-hidden="true" className="s7-marquee flex w-max font-sans text-[clamp(2.5rem,7vw,6.5rem)] font-medium uppercase leading-none tracking-tight">
        <div className="flex">{[0, 1, 2, 3].map(item)}</div>
        <div className="flex">{[4, 5, 6, 7].map(item)}</div>
      </div>
    </div>
  );
}
