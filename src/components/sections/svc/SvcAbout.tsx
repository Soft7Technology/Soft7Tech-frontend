import Image from "next/image";
import Logo from "@/components/brand/Logo";
import { Kicker, Serif, Sparkle } from "./Bits";

const RING = "SOFT7 TECHNOLOGY · SOFT7 TECHNOLOGY · SOFT7 TECHNOLOGY · ";

/**
 * "About us" after the reference: an oval photo ringed by slowly turning
 * text, then one centred line with the company name in the italic accent,
 * and the SOFT7 mark. Photo is stock until SOFT7 supplies a team photo.
 */
export default function SvcAbout() {
  return (
    <section aria-labelledby="svc-about" className="s7-grid-bg relative bg-surface-0 py-[var(--section-y)]">
      <div className="s7-container relative">
        <Kicker as="h2" id="svc-about">
          About us
        </Kicker>

        <div className="relative mx-auto mt-6 size-[19rem] sm:size-[22rem]">
          <svg aria-hidden="true" viewBox="0 0 300 300" className="s7-ring absolute inset-0 size-full text-accent-text">
            <defs>
              <path id="s7-ring-path" d="M150 18a102 132 0 1 1 0 264a102 132 0 1 1 0-264" />
            </defs>
            <text className="font-sans text-[13px] tracking-[0.18em]" fill="currentColor">
              <textPath href="#s7-ring-path">{RING}</textPath>
            </text>
          </svg>
          <div className="absolute left-1/2 top-1/2 h-[76%] w-[56%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[50%]">
            <Image
              src="/images/capabilities/business-systems.webp"
              alt="An office at night, people at work inside"
              fill
              sizes="13rem"
              className="object-cover"
            />
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-[48ch] text-center font-sans text-[clamp(1.15rem,1.7vw,1.5rem)] leading-relaxed text-ink">
          <Serif accent>SOFT7</Serif> is a technology company. We plan, design and build software for businesses, and
          run products of our own, so we know what it takes to keep software working.
        </p>
        <div className="mt-10 flex justify-center">
          <Logo variant="mark" height={32} />
        </div>
      </div>
      <Sparkle className="left-[16%] top-[34%] hidden size-4 lg:block" />
      <Sparkle className="right-[20%] top-[56%] hidden size-4 lg:block" />
    </section>
  );
}
