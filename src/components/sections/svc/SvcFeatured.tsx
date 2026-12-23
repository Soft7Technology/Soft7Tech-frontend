import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { Kicker } from "./Bits";

const BIG = PROJECTS.find((p) => p.slug === "startup-delivery-app")!;
const SMALL = PROJECTS.find((p) => p.slug === "real-estate-leads-crm")!;

const short = (name: string) => name.split(":")[0];

/**
 * Featured work after the reference: a large card with a notched corner
 * holding a "View project" button, and a smaller card with the project's
 * summary underneath. Real SOFT7 projects; stock photos for now.
 */
export default function SvcFeatured() {
  return (
    <section aria-labelledby="svc-featured" className="bg-surface-0 py-[var(--section-y)]">
      <div className="s7-container">
        <Kicker as="h2" id="svc-featured">
          Featured work
        </Kicker>

        <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative">
              <Link
                href={`/work/${BIG.slug}`}
                className="s7-cutcorner group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-surface-2"
              >
                {BIG.photo && (
                  <Image src={BIG.photo.src} alt={BIG.photo.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                )}
                <span data-theme="dark" className="absolute bottom-5 right-6 font-sans text-display-s font-normal uppercase text-ink [text-shadow:0_1px_12px_rgb(0_0_0/0.45)]">
                  {short(BIG.name)}
                </span>
              </Link>
              <Link
                href={`/work/${BIG.slug}`}
                className="absolute right-0 top-0 inline-flex h-10 items-center rounded-full bg-accent px-5 text-sm font-semibold text-on-accent transition-transform hover:-translate-y-0.5"
              >
                View project
              </Link>
            </div>
            <p className="mt-4 text-sm uppercase tracking-tight text-ink">Project — 001</p>
          </div>

          <div className="lg:col-span-5">
            <Link href={`/work/${SMALL.slug}`} className="group relative block aspect-square overflow-hidden rounded-2xl bg-surface-2 lg:aspect-[6/5]">
              {SMALL.photo && (
                <Image src={SMALL.photo.src} alt={SMALL.photo.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              )}
              <span data-theme="dark" className="absolute bottom-5 right-6 font-sans text-display-s font-normal uppercase text-ink [text-shadow:0_1px_12px_rgb(0_0_0/0.45)]">
                {short(SMALL.name)}
              </span>
            </Link>
            <p className="mt-4 text-sm uppercase tracking-tight text-ink">Project — 002</p>
            <p className="mt-6 max-w-[48ch] text-body text-ink-2">{SMALL.summary}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
