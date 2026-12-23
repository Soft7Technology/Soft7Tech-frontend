"use client";

import { useState } from "react";
import { FactPlaceholder } from "@/components/ui/Placeholder";
import { FAQS } from "@/data/engagement";
import { Kicker } from "./Bits";

/**
 * FAQ after the reference: a centred list; the chosen question opens in a
 * lighter panel with the question in the accent colour and its answer;
 * the other questions fade the further they are from it.
 * Answers are drafts [CONFIRM] until SOFT7 checks them.
 */
export default function SvcFaq() {
  const [active, setActive] = useState(2);

  return (
    <section aria-labelledby="svc-faq" className="bg-surface-0 py-[var(--section-y)]">
      <div className="s7-container">
        <Kicker as="h2" id="svc-faq">
          FAQ
        </Kicker>
        <p className="mt-2 text-sm">
          <FactPlaceholder what="answers" />
        </p>

        <ul className="mx-auto mt-10 max-w-4xl text-center">
          {FAQS.map((f, i) => {
            const on = i === active;
            const dist = Math.abs(i - active);
            return (
              <li key={f.q} className={on ? "my-3 bg-surface-2 px-6 py-6 sm:px-10" : ""}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setActive(i)}
                    className={`w-full py-2 font-sans transition-[color,font-size,opacity] duration-500 ${
                      on
                        ? "text-[clamp(1.25rem,2vw,1.75rem)] font-medium text-accent-text"
                        : `text-[clamp(1rem,1.3vw,1.2rem)] text-ink hover:text-accent-text ${dist === 1 ? "" : dist === 2 ? "opacity-90" : "opacity-80"}`
                    }`}
                  >
                    {f.q}
                  </button>
                </h3>
                <div id={`faq-a-${i}`} hidden={!on}>
                  <p className="mx-auto mt-3 max-w-[62ch] text-sm leading-relaxed text-ink">{f.a}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
