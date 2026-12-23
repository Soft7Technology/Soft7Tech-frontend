import Image from "next/image";

/**
 * Official SOFT7 logo, exactly as published on soft7.in (files copied
 * byte-for-byte into /public/brand). Never recolour, redraw or stretch it.
 *
 * Both artworks are rendered; CSS tokens (--logo-on-dark / --logo-on-light)
 * show the right one for the nearest [data-theme], so there is no wrong-logo
 * flash before hydration and it also works inside a scoped theme panel.
 */

const FULL = {
  onDark: { src: "/brand/soft7-logo-on-dark.png", width: 1000, height: 275 },
  onLight: { src: "/brand/soft7-logo-on-light.png", width: 1024, height: 281 },
} as const;

const MARK = { src: "/brand/soft7-mark-512.png", width: 512, height: 512 } as const;

type LogoProps = {
  /** "full" = mark + wordmark, "mark" = symbol only (same in both themes). */
  variant?: "full" | "mark";
  /** Rendered height in px; width follows the artwork's own proportions. */
  height?: number;
  priority?: boolean;
  className?: string;
};

export default function Logo({
  variant = "full",
  height = 28,
  priority = false,
  className = "",
}: LogoProps) {
  if (variant === "mark") {
    return (
      <Image
        src={MARK.src}
        alt="SOFT7 Technology"
        width={height}
        height={height}
        priority={priority}
        className={className}
      />
    );
  }

  const widthFor = (a: { width: number; height: number }) =>
    Math.round((a.width / a.height) * height);

  return (
    <span className={`inline-flex ${className}`}>
      <Image
        src={FULL.onDark.src}
        alt="SOFT7 Technology"
        width={widthFor(FULL.onDark)}
        height={height}
        priority={priority}
        className="s7-logo-on-dark"
      />
      <Image
        src={FULL.onLight.src}
        alt="SOFT7 Technology"
        width={widthFor(FULL.onLight)}
        height={height}
        priority={priority}
        className="s7-logo-on-light"
      />
    </span>
  );
}
