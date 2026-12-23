import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/ui/Button";
import { FactPlaceholder } from "@/components/ui/Placeholder";
import { ALL_SERVICES, CAPABILITIES } from "@/data/capabilities";
import { PROJECTS } from "@/data/projects";
import { SERVICES } from "@/data/soft7Data";

/**
 * /services/[slug]: one service. The headline line is the approved
 * outcome; the "What's included" list is carried over from the old site's
 * copy (its metrics are not) and stays flagged until SOFT7 confirms it.
 * Related work is matched by service name.
 */

export function generateStaticParams() {
  return ALL_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = ALL_SERVICES.find((x) => x.slug === slug);
  return s ? { title: s.name, description: s.outcome } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = ALL_SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const group = CAPABILITIES.find((g) => g.name === s.group)!;
  // Drop lines that promise uptime or round-the-clock cover: unverified.
  const included = (SERVICES.find((x) => x.slug === slug)?.features ?? []).filter(
    (f) => !/\d%|24\/7/.test(f),
  );
  const work = PROJECTS.filter((p) =>
    p.services.some((name) => s.name.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(s.short.toLowerCase())),
  );
  const others = group.services.filter((x) => x.slug !== slug);

  return (
    <article>
      <header className="bg-surface-0 pb-16 pt-[calc(var(--nav-h)+3rem)] sm:pb-24">
        <div className="s7-container">
          <Link href={`/services#${group.slug}`} className="text-body text-ink-2 hover:text-ink">
            {group.name}
          </Link>
          <h1 className="s7-balance mt-10 max-w-[18ch] font-display text-display-xl font-bold text-ink">
            {s.name}
          </h1>
          <p className="mt-6 max-w-[44ch] text-lead text-ink">{s.outcome}</p>
        </div>
      </header>

      <section className="border-t border-line bg-surface-0 py-[var(--section-y)]">
        <div className="s7-container grid gap-16">
          {included.length > 0 && (
            <div className="s7-split">
              <div className="self-start">
                <h2 className="font-display text-display-s font-bold text-ink">What&apos;s included</h2>
                <p className="mt-4 text-sm">
                  <FactPlaceholder what="list from the current site" />
                </p>
              </div>
              <ul className="grid gap-x-10 sm:grid-cols-2">
                {included.map((f) => (
                  <li key={f} className="border-t border-line py-5 text-lead text-ink">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {work.length > 0 && (
            <div className="s7-split">
              <h2 className="self-start font-display text-display-s font-bold text-ink">Related work</h2>
              <ul className="grid">
                {work.map((p) => (
                  <li key={p.slug} className="border-t border-line py-5">
                    <Link href={`/work/${p.slug}`} className="group block">
                      <span className="block font-display text-2xl font-bold text-ink group-hover:text-accent-text">
                        {p.name}
                      </span>
                      <span className="mt-2 block text-body text-ink-2">{p.headline}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {others.length > 0 && (
            <div className="s7-split">
              <h2 className="self-start font-display text-display-s font-bold text-ink">
                Also in {group.name}
              </h2>
              <ul className="grid">
                {others.map((o) => (
                  <li key={o.slug} className="border-t border-line py-5">
                    <Link href={`/services/${o.slug}`} className="group block">
                      <span className="block font-display text-2xl font-bold text-ink group-hover:text-accent-text">
                        {o.name}
                      </span>
                      <span className="mt-2 block text-body text-ink-2">{o.outcome}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-line bg-surface-0">
        <div className="s7-container flex flex-col gap-8 py-16 sm:flex-row sm:items-end sm:justify-between sm:py-24">
          <p className="max-w-[20ch] font-display text-display-m font-bold text-ink">
            Have an idea? Let&apos;s make it happen.
          </p>
          <Button href="/contact" size="lg">
            Start a project
          </Button>
        </div>
      </section>
    </article>
  );
}
