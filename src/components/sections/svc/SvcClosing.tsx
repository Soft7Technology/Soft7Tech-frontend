import Link from "next/link";
import { Globe, Mail } from "lucide-react";
import { FactPlaceholder } from "@/components/ui/Placeholder";

/**
 * Closing after the reference's footer: large drop shapes in the
 * background, round contact buttons, and the company name set huge.
 * The site footer follows with the links and copyright. Social accounts
 * are not confirmed, so only email (via the contact page) and the website
 * are shown, plus a [CONFIRM].
 */
export default function SvcClosing() {
  const circle = "grid size-11 place-items-center rounded-full bg-accent text-on-accent transition-transform hover:-translate-y-0.5";
  return (
    <section aria-label="Get in touch" className="relative overflow-hidden bg-surface-0 pt-[var(--section-y)]">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-10 grid w-[min(36rem,90vw)] -translate-x-1/2 grid-cols-2 gap-3 opacity-60">
        <span className="aspect-square rounded-[50%_50%_0_50%] bg-surface-2" />
        <span className="aspect-square rounded-[50%_50%_50%_0] bg-surface-2" />
        <span className="aspect-square rounded-[50%_0_50%_50%] bg-surface-2" />
        <span className="aspect-square rounded-[0_50%_50%_50%] bg-surface-2" />
      </div>

      <div className="s7-container relative pt-[18vw] sm:pt-48">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/contact" aria-label="Email us" className={circle}>
            <Mail aria-hidden="true" className="size-5" />
          </Link>
          <Link href="/" aria-label="SOFT7 website" className={circle}>
            <Globe aria-hidden="true" className="size-5" />
          </Link>
        </div>
        <p className="mt-3 text-center text-sm">
          <FactPlaceholder what="social profile links" />
        </p>
        <p className="mt-6 text-center font-sans text-[clamp(4rem,17vw,16rem)] font-medium leading-[0.9] tracking-tighter text-ink">
          SOFT7
        </p>
      </div>
    </section>
  );
}
