"use client";

import { useRef, useState, type FormEvent } from "react";
import SectionIntro from "@/components/ui/SectionIntro";
import Button from "@/components/ui/Button";
import { FactPlaceholder } from "@/components/ui/Placeholder";
import { ALL_SERVICES } from "@/data/capabilities";
import { validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";

/**
 * Homepage 06: Contact. A working enquiry form:
 * - Name, Email, Company (optional), Project requirement, Message.
 * - Checked in the browser on submit (errors under each field, focus moves
 *   to the first problem) and again on the server (/api/contact).
 * - A hidden "website" field catches simple bots.
 */

const EMPTY: ContactInput = { name: "", email: "", company: "", requirement: "", message: "" };
const FIELD_ORDER: (keyof ContactInput)[] = ["name", "email", "company", "requirement", "message"];

const inputClass =
  "mt-2 block w-full rounded-s7 border bg-transparent px-4 py-3 text-body text-ink outline-none transition-colors duration-200 placeholder:text-ink-muted focus-visible:border-ink aria-[invalid=true]:border-accent-text";

export default function Contact({ titleAs = "h2" }: { titleAs?: "h1" | "h2" }) {
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const set = (k: keyof ContactInput) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validateContact(values);
    setErrors(found);
    const first = FIELD_ORDER.find((k) => found[k]);
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const website = (form.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website }),
      });
      if (res.status === 400) {
        const data = (await res.json().catch(() => ({}))) as { errors?: ContactErrors };
        setErrors(data.errors ?? {});
        setStatus("idle");
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setValues(EMPTY);
    } catch {
      setStatus("failed");
    }
  };

  const field = (k: keyof ContactInput) => ({
    id: `contact-${k}`,
    name: k,
    value: values[k],
    onChange: set(k),
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `contact-${k}-error` : undefined,
    className: `${inputClass} border-line-strong`,
  });

  const fieldError = (k: keyof ContactInput) =>
    errors[k] ? (
      <p id={`contact-${k}-error`} className="mt-2 text-sm text-accent-text">
        {errors[k]}
      </p>
    ) : null;

  const label = (k: keyof ContactInput, children: string) => (
    <label htmlFor={`contact-${k}`} className="font-display text-base font-semibold text-ink">
      {children}
    </label>
  );

  return (
    <section id="contact" aria-labelledby="contact-title" className="s7-section bg-surface-0">
      <div className="s7-container">
        <SectionIntro titleId="contact-title" titleAs={titleAs} title="Have an idea? Let's make it happen.">
          <p>
            Tell us what you want to build. We reply by email, usually with a few questions and a
            time to talk. Prefer email? Write to <FactPlaceholder what="business email" />.
          </p>
        </SectionIntro>

        <div className="s7-split mt-14 sm:mt-20">
          <span aria-hidden="true" />
          <div aria-live="polite">
            {status === "sent" ? (
              <div className="border-t border-line pt-8">
                <h3 className="font-display text-display-s font-bold text-ink">
                  Thank you. Your message is with us.
                </h3>
                <p className="mt-4 max-w-[52ch] text-lead text-ink-2">
                  We will reply to the email address you gave us.
                </p>
                <div className="mt-8">
                  <Button variant="secondary" onClick={() => setStatus("idle")}>
                    Send another message
                  </Button>
                </div>
              </div>
            ) : (
              <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-7 sm:grid-cols-2">
                <div>
                  {label("name", "Name")}
                  <input {...field("name")} type="text" autoComplete="name" />
                  {fieldError("name")}
                </div>
                <div>
                  {label("email", "Email")}
                  <input {...field("email")} type="email" autoComplete="email" inputMode="email" />
                  {fieldError("email")}
                </div>
                <div>
                  {label("company", "Company (optional)")}
                  <input {...field("company")} type="text" autoComplete="organization" />
                  {fieldError("company")}
                </div>
                <div>
                  {label("requirement", "Project requirement")}
                  <select {...field("requirement")} className={`${inputClass} border-line-strong bg-surface-0`}>
                    <option value="">Choose one</option>
                    {ALL_SERVICES.map((s) => (
                      <option key={s.slug} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                  {fieldError("requirement")}
                </div>
                <div className="sm:col-span-2">
                  {label("message", "Message")}
                  <textarea {...field("message")} rows={6} className={`${inputClass} border-line-strong resize-y`} />
                  {fieldError("message")}
                </div>

                {/* Bots fill this in; people never see it. */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
                  <Button type="submit" size="lg" disabled={status === "sending"}>
                    {status === "sending" ? "Sending…" : "Send message"}
                  </Button>
                  {status === "failed" && (
                    <p className="text-body text-accent-text">
                      Your message did not send. Please try again in a moment.
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
