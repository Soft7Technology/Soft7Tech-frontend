import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import ProjectTeam from "@/components/sections/ProjectTeam";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { FactPlaceholder, MediaPlaceholder } from "@/components/ui/Placeholder";
import { MILESTONES } from "@/data/about";
import { CAPABILITIES } from "@/data/capabilities";
import { FAQS } from "@/data/engagement";
import { PROJECTS } from "@/data/projects";

export const metadata = {
  title: "About",
  description:
    "SOFT7 plans, designs and builds software for businesses, and runs products of its own.",
};

const photo = (slug: string) => PROJECTS.find((p) => p.slug === slug)?.photo;

// One photo per milestone. The founding year has no photo yet.
const MILESTONE_PHOTOS = [null, photo("soft7-whatsapp"), photo("real-estate-leads-crm")];

/** One word set off in accent brackets. Used twice on the page, no more. */
function Bracket({ children }: { children: ReactNode }) {
  return (
    <span className="whitespace-nowrap">
      <span className="font-light text-accent-text">[</span>
      <span className="px-[0.12em]">{children}</span>
      <span className="font-light text-accent-text">]</span>
    </span>
  );
}

/**
 * /about, after the editorial studio page in the reference shot: uppercase
 * grotesk headlines, a tall image beside the opening, a photo timeline,
 * services over a full-bleed dark photo, the team, questions, and a
 * full-bleed closing with a contact table. SOFT7 colours and tokens, so
 * light and dark both work. Everything SOFT7 has not confirmed stays
 * [CONFIRM].
 */
export default function AboutPage() {
  return (
    <>
      {/* Opening: headline and line on the left, tall photo on the right. */}
      <section className="bg-surface-0 pt-[calc(var(--nav-h)+4rem)] pb-[var(--section-y)]">
        <div className="s7-container grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <h1 className="font-display text-display-xl font-bold uppercase text-ink">
                We build software that <Bracket>keeps</Bracket> working
              </h1>
            </Reveal>
            <p className="mt-10 max-w-[44ch] text-lead text-ink-2">
              SOFT7 is a technology company. Strategists, designers and engineers plan, design and
              build software for businesses, and run products of our own.
            </p>
            <div className="mt-10">
              <Button href="#team" size="md">
                Meet the team
              </Button>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <MediaPlaceholder label="the SOFT7 team at work, a real photo (no stock)" ratio="4 / 5" />
          </div>
        </div>
      </section>

      {/* How SOFT7 grew: a column per milestone, photo under the year. */}
      <section aria-labelledby="timeline-title" className="s7-section border-t border-line bg-surface-0">
        <div className="s7-container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="timeline-title" className="font-display text-display-l font-bold uppercase text-ink">
              How SOFT7 grew
            </h2>
            <p className="text-body text-ink-2">
              <FactPlaceholder what="milestones and years" />
            </p>
          </div>
          <ol className="mt-14 grid gap-10 sm:mt-20 sm:grid-cols-3 sm:gap-6">
            {MILESTONES.map((m, i) => {
              const p = MILESTONE_PHOTOS[i];
              return (
                <li key={m.title}>
                  <Reveal delay={i * 100}>
                    <p className="border-t border-line-strong pt-3 font-display text-lead font-bold text-ink">
                      {m.yearLabel === "today" ? "Today" : <FactPlaceholder what={m.yearLabel} />}
                    </p>
                    <div className="mt-4">
                      {p ? (
                        <span className="s7-media relative block aspect-[3/4] overflow-hidden bg-surface-2">
                          <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
                        </span>
                      ) : (
                        <MediaPlaceholder label="SOFT7 in its first year" ratio="3 / 4" />
                      )}
                    </div>
                    <h3 className="mt-5 font-display text-lead font-bold text-ink">{m.title}</h3>
                    <p className="mt-2 max-w-[36ch] text-body text-ink-2">{m.text}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* What we do: services over a full-bleed dark photo. */}
      <section data-theme="dark" aria-labelledby="do-title" className="relative isolate overflow-hidden bg-surface-0">
        <Image
          src="/images/work/startup-delivery-app.webp"
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-surface-0/60" />
        <div className="s7-container py-[var(--section-y)]">
          <h2 id="do-title" className="max-w-[18ch] font-display text-display-l font-bold uppercase text-ink">
            Built to run long after launch
          </h2>
          <ul className="mt-14 grid border-t border-line sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((g) => (
              <li key={g.slug} className="border-b border-line py-7 sm:pr-8">
                <Link href={`/services#${g.slug}`} className="group block">
                  <span className="block font-display text-lead font-bold text-ink transition-colors group-hover:text-accent-text">
                    {g.name}
                  </span>
                  <span className="mt-2 block max-w-[36ch] text-body text-ink-2">{g.summary}</span>
                </Link>
              </li>
            ))}
            <li className="border-b border-line py-7 sm:pr-8">
              <Link href="/products" className="group block">
                <span className="block font-display text-lead font-bold text-ink transition-colors group-hover:text-accent-text">
                  Our own products
                </span>
                <span className="mt-2 block max-w-[36ch] text-body text-ink-2">
                  Software we build and run ourselves, every day.
                </span>
              </Link>
            </li>
            <li className="border-b border-line py-7 sm:pr-8">
              <Link href="/contact" className="group block">
                <span className="block font-display text-lead font-bold text-ink transition-colors group-hover:text-accent-text">
                  Not on the list?
                </span>
                <span className="mt-2 block max-w-[36ch] text-body text-ink-2">
                  Ask anyway. Tell us the problem and we will say honestly if we can help.
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Team. */}
      <div id="team" className="scroll-mt-[var(--nav-h)]">
        <ProjectTeam />
      </div>

      {/* Questions: headline left, answers right. */}
      <section aria-labelledby="ask-title" className="s7-section border-t border-line bg-surface-0">
        <div className="s7-container grid gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <h2
              id="ask-title"
              className="max-w-[11ch] font-display text-4xl sm:text-5xl lg:text-[clamp(2.5rem,4.2vw,3.75rem)] leading-[0.96] tracking-[-0.03em] font-bold uppercase text-ink"
            >
              Questions we hear first
            </h2>
            <p className="mt-6 max-w-[36ch] text-body text-ink-2">
              Short answers to what clients ask us first. Anything else, write to us.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="secondary">
                Ask us anything
              </Button>
            </div>
          </div>
          <div className="min-w-0 border-t border-line lg:col-span-7">
            {FAQS.map((f, i) => (
              <details key={f.q} open={i === 0} className="s7-faq border-b border-line">
                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-6 font-display text-lead font-semibold text-ink transition-colors hover:text-accent-text">
                  {f.q}
                  <span aria-hidden="true" className="s7-faq-mark shrink-0 text-ink-muted" />
                </summary>
                <p className="max-w-[60ch] pb-7 text-body text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing: full-bleed photo, headline left, contact table right. */}
      <section data-theme="dark" aria-labelledby="idea-title" className="relative isolate overflow-hidden bg-surface-0">
        <Image src="/images/work/collabix.webp" alt="" fill sizes="100vw" className="-z-10 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-surface-0/60" />
        <div className="s7-container grid items-end gap-14 py-[calc(var(--section-y)*1.4)] lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="idea-title" className="font-display text-display-l font-bold uppercase text-ink">
              Got an idea? Let&apos;s <Bracket>build</Bracket> it
            </h2>
            <p className="mt-6 max-w-[40ch] text-body text-ink-2">
              Tell us what you want to make. We reply by email.
            </p>
            <div className="mt-8">
              <Button href="/contact" size="lg">
                Start a project
              </Button>
            </div>
          </div>
          <dl className="border-t border-line lg:col-span-4 lg:col-start-9">
            {[
              { k: "New projects", v: <FactPlaceholder what="business email" /> },
              { k: "Careers", v: <Link href="/careers" className="underline decoration-1 underline-offset-4 hover:text-accent-text">See open roles</Link> },
              { k: "Products", v: <Link href="/products" className="underline decoration-1 underline-offset-4 hover:text-accent-text">See products</Link> },
              { k: "Based in", v: <FactPlaceholder what="city" /> },
            ].map((row) => (
              <div key={row.k} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                <dt className="text-body text-ink-2">{row.k}</dt>
                <dd className="text-right text-body text-ink">{row.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
