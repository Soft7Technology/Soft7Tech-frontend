import { FactPlaceholder } from "@/components/ui/Placeholder";
import { WAYS_TO_WORK } from "@/data/engagement";

/** How a client can work with SOFT7. No prices: those come after a call. */
export default function WaysToWork() {
  return (
    <section aria-labelledby="ways-title" className="s7-section border-t border-line bg-surface-0">
      <div className="s7-container s7-split">
        <div className="self-start">
          <h2 id="ways-title" className="max-w-[14ch] font-display text-display-s font-bold text-ink">
            Ways to work with us
          </h2>
          <p className="mt-4 text-body text-ink-2">
            <FactPlaceholder what="models SOFT7 offers" />
          </p>
        </div>
        <ul className="grid gap-10 sm:grid-cols-3 sm:gap-8">
          {WAYS_TO_WORK.map((w) => (
            <li key={w.name} className="border-t border-line-strong pt-6">
              <h3 className="font-display text-display-s font-bold text-ink">{w.name}</h3>
              <p className="mt-4 text-body font-medium text-ink">{w.fit}</p>
              <p className="mt-3 text-body text-ink-2">{w.how}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
