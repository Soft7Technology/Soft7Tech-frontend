import Image from "next/image";
import Button from "@/components/ui/Button";
import { WORK_SUMMARY } from "@/data/projects";
import { CAPABILITIES } from "@/data/capabilities";
import { Serif, Sparkle } from "./Bits";

const SERVICE_COUNT = CAPABILITIES.reduce((n, a) => n + a.services.length, 0);

/**
 * Capabilities hero, after the reference: grid background, large headline
 * with one italic serif word, a floating drop-shaped photo, two glass fact cards,
 * sparkles, and a short line with a button at the bottom right. Both facts
 * are real (projects delivered, number of services).
 */
export default function SvcHero() {
  return (
    <section className="s7-grid-bg relative overflow-hidden bg-surface-0 pt-[calc(var(--nav-h)+3rem)] pb-16 lg:min-h-[100svh] lg:pb-12">
      <div className="s7-container relative">
        <div className="grid gap-8 lg:grid-cols-12">
          <h1 className="font-sans text-[clamp(2.75rem,6.2vw,6rem)] font-normal leading-[1.02] tracking-tight text-ink lg:col-span-8">
            Turning ideas into <Serif>working</Serif> software for business
          </h1>
          <p className="max-w-[34ch] text-body text-ink-2 lg:col-span-3 lg:col-start-10 lg:pt-4 lg:text-right">
            We plan, design and build software that fits how your business works.
          </p>
        </div>

        {/* Centre image in a drop shape, floating gently. */}
        <div className="relative mt-10 lg:-mt-8 lg:h-[34rem]">
          <div className="s7-hero-float relative mx-auto aspect-square w-[min(100%,26rem)] overflow-hidden rounded-[50%_50%_50%_0] lg:absolute lg:left-1/2 lg:top-6 lg:-translate-x-1/2">
            <Image
              src="/images/capabilities/digital-engineering.webp"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 30rem, 90vw"
              className="object-cover"
            />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-0 lg:block">
            <div className="s7-glass rounded-2xl p-6 lg:absolute lg:right-[12%] lg:top-2 lg:w-72">
              <p className="font-sans text-display-m font-normal text-ink">{WORK_SUMMARY.title.split(" ")[0]}</p>
              <p className="mt-3 text-body font-medium text-ink">Projects delivered</p>
              <p className="mt-2 text-sm text-ink-2">
                Web apps, mobile apps, CRMs and automation for startups and growing businesses.
              </p>
            </div>
            <div className="s7-glass rounded-2xl p-6 lg:absolute lg:left-[6%] lg:top-56 lg:w-64">
              <p className="font-sans text-display-m font-normal text-ink">{SERVICE_COUNT}</p>
              <p className="mt-3 text-body font-medium text-ink">Services</p>
              <p className="mt-2 text-sm text-ink-2">In four areas, from engineering to infrastructure.</p>
            </div>
          </div>

          <div className="mt-10 lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:w-80">
            <p className="text-body text-ink-2">
              Good software is more than launching on time. It has to keep working long after.
            </p>
            <div className="mt-6">
              <Button href="/contact">Book a call</Button>
            </div>
          </div>
        </div>
      </div>
      <Sparkle className="left-[8%] top-[46%] hidden lg:block" />
      <Sparkle className="right-[22%] top-[66%] hidden size-5 lg:block" />
    </section>
  );
}
