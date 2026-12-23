import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Kicker } from "./Bits";

// Drawn from what the site already says about SOFT7, nothing new claimed.
const POINTS = [
  "One team, every layer",
  "Built to keep working",
  "One contact, every day",
  "Products of our own",
];

/**
 * "The advantage" after the reference: four overlapping drop-shaped cards
 * numbered 001–004 (the first filled with a photo; hovering moves the photo
 * to the card under the pointer), then a justified paragraph and a
 * "Learn more" link.
 */
export default function SvcAdvantage() {
  return (
    <section aria-labelledby="svc-adv" className="bg-surface-0 py-[var(--section-y)]">
      <div className="s7-container">
        <Kicker as="h2" id="svc-adv">
          The advantage
        </Kicker>

        <ol className="s7-drops mt-10 grid grid-cols-2 gap-3 sm:mt-14 lg:flex lg:gap-0">
          {POINTS.map((p, i) => (
            <li key={p} className="s7-drop relative aspect-square overflow-hidden bg-surface-3 lg:-ml-6 lg:w-[15.5rem] lg:first:ml-0" style={{ zIndex: 4 - i }}>
              <span className="s7-drop-photo absolute inset-0">
                <Image src="/images/capabilities/intelligent-automation.webp" alt="" fill sizes="16rem" className="object-cover" />
                <span className="absolute inset-0 bg-surface-0/60" />
              </span>
              <span className="relative flex h-full flex-col justify-center p-7 sm:p-9">
                <span className="font-sans text-display-m font-normal text-ink">{String(i + 1).padStart(3, "0")}</span>
                <span className="mt-4 max-w-[12ch] text-sm uppercase leading-snug tracking-tight text-ink">{p}</span>
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid items-end gap-8 lg:grid-cols-12">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-lead uppercase tracking-tight text-accent-text hover:underline lg:col-span-4"
          >
            Learn more <ArrowUpRight aria-hidden="true" className="size-5" />
          </Link>
          <p className="max-w-[46ch] text-sm leading-relaxed text-ink-2 lg:col-span-5 lg:col-start-8 lg:text-justify">
            Design, engineering, automation and infrastructure sit with one team, so nothing gets lost between
            handovers. And because we run products of our own, we build for what happens after launch, not only for
            launch day.
          </p>
        </div>
      </div>
    </section>
  );
}
