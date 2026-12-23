import Image from "next/image";

/**
 * Project and editorial imagery. One frame for every image on the site:
 * fixed aspect ratio (no layout shift), square corners, theme-directed tone
 * (see --media-* tokens) and an optional slow zoom on hover.
 *
 * Without `src` it renders a visible placeholder in the same frame, so
 * layouts can be built before SOFT7 supplies real screenshots and nothing
 * invented can pass as a real project.
 */
export default function Media({
  src,
  alt,
  ratio = "16 / 10",
  placeholder,
  sizes = "100vw",
  priority = false,
  hover = false,
  scrim = false,
  className = "",
}: {
  src?: string;
  /** Required for real images. Describe what is shown, not "screenshot". */
  alt?: string;
  /** CSS aspect-ratio, e.g. "4 / 5". */
  ratio?: string;
  /** Used when there is no src: what the real image should show. */
  placeholder?: string;
  /** Responsive sizes hint for next/image, e.g. "(min-width: 1024px) 50vw, 100vw". */
  sizes?: string;
  priority?: boolean;
  /** Slow zoom on hover (also triggers when a parent link is hovered). */
  hover?: boolean;
  /** Darken the bottom edge so text can sit on the image. */
  scrim?: boolean;
  className?: string;
}) {
  const frame = `s7-media ${hover ? "s7-media-hover" : ""} ${scrim ? "s7-scrim" : ""} ${className}`;

  if (!src) {
    const label = placeholder ?? "image to be supplied";
    return (
      <div className={frame} style={{ aspectRatio: ratio }}>
        <div
          data-media-inner
          role="img"
          aria-label={`Placeholder for an image: ${label}`}
          className="absolute inset-0 flex items-end bg-surface-2 p-5 outline-1 -outline-offset-8 outline-line-strong outline-dashed"
        >
          {/* Same marker as MediaPlaceholder: the launch check fails on it. */}
          <span className="s7-label max-w-[40ch] text-ink-muted">PHOTO: {label}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={frame} style={{ aspectRatio: ratio }}>
      <Image
        src={src}
        alt={alt ?? ""}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
