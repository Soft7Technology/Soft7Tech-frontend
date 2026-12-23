import Link from "next/link";
import Logo from "@/components/brand/Logo";
import { FactPlaceholder } from "@/components/ui/Placeholder";
import { CAPABILITIES } from "@/data/capabilities";

/**
 * Homepage 07 / site footer. Always on the dark palette (data-theme), in
 * both themes, so the page ends on a solid base. Only confirmed facts:
 * contact details stay as visible placeholders until SOFT7 confirms them.
 */

const PAGES = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Capabilities" },
  { href: "/work", label: "Our Work" },
  { href: "/products", label: "Products" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

const LEGAL = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

const linkClass = "text-body text-ink-2 transition-colors duration-200 hover:text-ink";

export default function SiteFooter() {
  return (
    <footer data-theme="dark" className="bg-surface-0 text-ink">
      <div className="s7-container pb-10 pt-20 sm:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="max-w-[14ch] font-display text-display-m font-bold">
              Let&apos;s build what comes next.
            </p>
            <div className="mt-8">
              <Link href="/contact" className="font-display text-lead font-semibold text-ink underline decoration-1 underline-offset-[6px] hover:text-accent-text">
                Start a project
              </Link>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="font-display text-base font-semibold text-ink">Pages</h2>
              <ul className="mt-4 grid gap-2">
                {PAGES.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className={linkClass}>{p.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-ink">Capabilities</h2>
              <ul className="mt-4 grid gap-2">
                {CAPABILITIES.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/services#${g.slug}`} className={linkClass}>{g.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-ink">Contact</h2>
              <ul className="mt-4 grid gap-2 text-body text-ink-2">
                <li><FactPlaceholder what="business email" /></li>
                <li><FactPlaceholder what="social profile links" /></li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between sm:pr-20">
          <Link href="/" aria-label="SOFT7 Technology, home">
            <Logo height={26} />
          </Link>
          <ul className="flex flex-wrap items-center gap-6 text-sm text-ink-muted">
            <li>© SOFT7 Technology</li>
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-ink">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
