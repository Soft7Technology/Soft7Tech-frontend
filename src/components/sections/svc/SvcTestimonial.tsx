import { ArrowLeft, ArrowRight } from "lucide-react";
import { FactPlaceholder, MediaPlaceholder } from "@/components/ui/Placeholder";
import { Kicker } from "./Bits";

/**
 * Testimonial after the reference: arrows either side, the quote on the
 * left, a portrait in the middle, name and role on the right. SOFT7 has no
 * approved client quote yet, so every part is a [CONFIRM]; the arrows stay
 * disabled until there is more than one quote.
 */
export default function SvcTestimonial() {
  const arrow = "grid size-9 shrink-0 place-items-center rounded-full bg-surface-3 text-ink disabled:opacity-60";
  return (
    <section aria-labelledby="svc-quote" className="bg-surface-0 py-[var(--section-y)]">
      <div className="s7-container">
        <Kicker as="h2" id="svc-quote">
          Testimonial
        </Kicker>

        <div className="mt-12 flex items-center gap-4 lg:gap-10">
          <button type="button" disabled aria-label="Previous testimonial" className={`${arrow} hidden sm:grid`}>
            <ArrowLeft aria-hidden="true" className="size-4" />
          </button>

          <figure className="grid flex-1 items-center gap-8 lg:grid-cols-12">
            <blockquote className="lg:col-span-4 lg:col-start-2">
              <span aria-hidden="true" className="block font-serif text-[4rem] leading-none text-accent-text">
                &ldquo;
              </span>
              <p className="mt-2 text-body text-ink">
                <FactPlaceholder what="a client quote, with the client's permission" />
              </p>
            </blockquote>
            <div className="lg:col-span-3">
              <MediaPlaceholder label="the client's portrait" ratio="4 / 5" className="rounded-2xl" />
            </div>
            <figcaption className="self-start lg:col-span-3 lg:pt-4">
              <p className="font-sans text-display-s font-normal text-ink">
                <FactPlaceholder what="client name" />
              </p>
              <p className="mt-2 text-body text-ink-2">
                <FactPlaceholder what="role and company" />
              </p>
            </figcaption>
          </figure>

          <button type="button" disabled aria-label="Next testimonial" className={`${arrow} hidden sm:grid`}>
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
