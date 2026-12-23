import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/**
 * SOFT7 button / link-button.
 * - primary:   solid CTA (ivory on dark theme, forest on light theme)
 * - secondary: outlined
 * - text:      quiet link with a moving arrow
 * Square-edged (2px), at least 48px tall, one primary per view.
 * Pass `href` for navigation (internal -> next/link, external/mailto/tel ->
 * <a>), otherwise it renders a <button>.
 */

type Variant = "primary" | "secondary" | "text";
type Size = "md" | "lg";

type Common = {
  variant?: Variant;
  size?: Size;
  /** Show the arrow (default: on for text links, off otherwise). */
  arrow?: boolean;
  children: ReactNode;
  className?: string;
};

type AsLink = Common & { href: string } & Omit<
    ComponentPropsWithoutRef<"a">,
    "href" | "className" | "children"
  >;
type AsButton = Common & { href?: undefined } & Omit<
    ComponentPropsWithoutRef<"button">,
    "className" | "children"
  >;

const BASE =
  "group/btn inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-display font-semibold tracking-[-0.01em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";

const VARIANTS: Record<Variant, string> = {
  primary:
    "rounded-s7 bg-cta text-cta-fg hover:bg-cta-hover hover:text-cta-hover-fg",
  secondary:
    "rounded-s7 border border-line-strong text-ink hover:border-ink",
  text: "text-ink hover:text-accent-text underline-offset-[6px] decoration-1 hover:underline",
};

const SIZES: Record<Variant, Record<Size, string>> = {
  primary: { md: "min-h-12 px-6 text-base", lg: "min-h-14 px-8 text-lg" },
  secondary: { md: "min-h-12 px-6 text-base", lg: "min-h-14 px-8 text-lg" },
  text: { md: "min-h-12 text-base", lg: "min-h-12 text-lg" },
};

function isExternal(href: string) {
  return /^(https?:|mailto:|tel:)/.test(href);
}

export default function Button(props: AsLink | AsButton) {
  const {
    variant = "primary",
    size = "md",
    arrow,
    children,
    className = "",
    ...rest
  } = props;

  const showArrow = arrow ?? variant === "text";
  const cls = `${BASE} ${VARIANTS[variant]} ${SIZES[variant][size]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          aria-hidden="true"
          className="h-[1.1em] w-[1.1em] transition-transform duration-300 ease-s7-out group-hover/btn:translate-x-1 motion-reduce:transition-none"
        />
      )}
    </>
  );

  if (typeof props.href === "string") {
    const { href, ...anchorRest } = rest as Omit<AsLink, keyof Common>;
    if (isExternal(href)) {
      return (
        <a href={href} className={cls} {...anchorRest}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...anchorRest}>
        {content}
      </Link>
    );
  }

  const buttonRest = rest as Omit<AsButton, keyof Common>;
  return (
    <button type="button" className={cls} {...buttonRest}>
      {content}
    </button>
  );
}
