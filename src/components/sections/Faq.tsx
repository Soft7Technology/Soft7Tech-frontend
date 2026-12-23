import { FactPlaceholder } from "@/components/ui/Placeholder";
import { FAQS } from "@/data/engagement";

/**
 * Questions buyers ask before they enquire. Native <details>, so it works
 * without JavaScript and with the keyboard; one answer can be open or all.
 */
export default function Faq() {
  return (
    <section aria-labelledby="faq-title" className="s7-section border-t border-line bg-surface-0">
      <div className="s7-container s7-split">
        <div className="self-start">
          <h2 id="faq-title" className="max-w-[14ch] font-display text-display-s font-bold text-ink">
            Questions before you start
          </h2>
          <p className="mt-4 text-body text-ink-2">
            <FactPlaceholder what="answers" />
          </p>
        </div>
        <div className="border-t border-line">
          {FAQS.map((f) => (
            <details key={f.q} className="s7-faq group border-b border-line">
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
  );
}
