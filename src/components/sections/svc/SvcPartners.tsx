import { FactPlaceholder } from "@/components/ui/Placeholder";
import { Kicker, Serif } from "./Bits";

/**
 * "Our clients" after the reference's partners block: a line with the
 * company name in the italic accent and a row of client logos. No client
 * has confirmed we may show their logo, so the row is a [CONFIRM] for now.
 */
export default function SvcPartners() {
  return (
    <section aria-labelledby="svc-clients" className="bg-surface-0 pb-[var(--section-y)]">
      <div className="s7-container">
        <Kicker as="h2" id="svc-clients">
          Our clients
        </Kicker>
        <p className="mt-8 max-w-[52ch] font-sans text-[clamp(1.15rem,1.7vw,1.5rem)] leading-relaxed text-ink">
          <Serif accent>SOFT7</Serif> works as an extension of the teams we build for, from startups to growing
          businesses, on software that has to keep running.
        </p>
        <p className="mt-12 text-body">
          <FactPlaceholder what="client logos, with each client's permission to show them" />
        </p>
      </div>
    </section>
  );
}
