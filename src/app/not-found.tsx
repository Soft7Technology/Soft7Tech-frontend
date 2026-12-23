import Link from "next/link";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Page not found",
};

const WAYS_ON = [
  { href: "/work", label: "Our work" },
  { href: "/services", label: "Capabilities" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Shown for any unknown URL, including pages removed in the redesign. */
export default function NotFound() {
  return (
    <section className="s7-section flex min-h-[80svh] items-center bg-surface-0 pt-[calc(var(--nav-h)+3rem)]">
      <div className="s7-container s7-split">
        <p className="self-start font-display text-display-s font-bold text-ink-muted">404</p>
        <div>
          <h1 className="s7-balance max-w-[16ch] font-display text-display-xl font-bold text-ink">
            This page doesn&apos;t exist.
          </h1>
          <p className="mt-8 max-w-[48ch] text-lead text-ink-2">
            It may have moved when we rebuilt the site, or the link has a typo.
          </p>
          <div className="mt-10">
            <Button href="/" size="lg">
              Back to the homepage
            </Button>
          </div>
          <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6">
            {WAYS_ON.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-body text-ink-2 underline decoration-1 underline-offset-[6px] transition-colors hover:text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
