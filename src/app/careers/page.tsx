import Button from "@/components/ui/Button";
import { FactPlaceholder } from "@/components/ui/Placeholder";

export const metadata = {
  title: "Careers",
  description: "Work with SOFT7: how to apply and how we hire.",
};

// Draft steps (18 Dec 2026), to confirm with SOFT7 with the rest of this page.
const STEPS = [
  { name: "Apply", text: "Send your CV and a few things you've built or designed." },
  { name: "Talk", text: "If there's a fit, we set up a call to hear about your work and tell you about ours." },
  { name: "Try", text: "A short practical task or a walk through code you've written, close to the real job." },
  { name: "Decide", text: "We reply either way, with an offer or with honest feedback." },
];

/** /careers: how to apply. Roles and contact stay placeholders until SOFT7 confirms them. */
export default function CareersPage() {
  return (
    <>
      <section className="s7-section bg-surface-0 pt-[calc(var(--nav-h)+4rem)]">
        <div className="s7-container">
          <h1 className="s7-balance max-w-[14ch] font-display text-display-xl font-bold text-ink">
            Build software with us.
          </h1>
          <p className="mt-8 max-w-[52ch] text-lead text-ink-2">
            We plan, design and build software for businesses. If you like seeing your
            work used by real customers, we&apos;d like to hear from you.
          </p>
        </div>
      </section>

      <section aria-labelledby="roles-title" className="s7-section border-t border-line bg-surface-0">
        <div className="s7-container s7-split">
          <h2 id="roles-title" className="self-start font-display text-display-s font-bold text-ink">
            Open roles
          </h2>
          <div>
            <p className="text-lead text-ink-2">
              <FactPlaceholder what="open roles, or 'no open roles right now'" />
            </p>
            <p className="mt-6 max-w-[52ch] text-body text-ink-2">
              No role that fits? Send us your work anyway. We keep good applications for
              when one opens.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="hire-title" className="s7-section border-t border-line bg-surface-0">
        <div className="s7-container s7-split">
          <div className="self-start">
            <h2 id="hire-title" className="font-display text-display-s font-bold text-ink">
              How we hire
            </h2>
            <p className="mt-4 text-body text-ink-2">
              <FactPlaceholder what="hiring steps" />
            </p>
          </div>
          <ol className="grid gap-10 sm:grid-cols-2">
            {STEPS.map((s) => (
              <li key={s.name} className="border-t border-line-strong pt-6">
                <h3 className="font-display text-display-s font-bold text-ink">{s.name}</h3>
                <p className="mt-3 max-w-[36ch] text-body text-ink-2">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="s7-section border-t border-line bg-surface-0">
        <div className="s7-container s7-split">
          <span aria-hidden="true" />
          <div>
            <p className="max-w-[20ch] font-display text-display-m font-bold text-ink">
              Send your CV and your work.
            </p>
            <p className="mt-6 text-lead text-ink-2">
              <FactPlaceholder what="hiring email address" />
            </p>
            <div className="mt-10">
              <Button href="/about" variant="secondary" size="lg">
                About SOFT7
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
