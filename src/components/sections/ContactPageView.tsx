"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageSquare, Phone, Calendar } from "lucide-react";
import { ALL_SERVICES } from "@/data/capabilities";
import { COMPANY_INFO } from "@/data/soft7Data";
import {
  validateContact,
  type ContactErrors,
  type ContactInput,
} from "@/lib/contact";

const DISCIPLINE_CARDS = [
  {
    name: "Strategy & Scope",
    role: "Product Planning",
    src: "/images/studio-team.jpg",
    alt: "SOFT7 product strategy and planning",
  },
  {
    name: "UI/UX & Systems",
    role: "Interface Design",
    src: "/images/workspace-product.jpg",
    alt: "SOFT7 interface and systems design",
  },
  {
    name: "Web & Mobile",
    role: "Full-Stack Engineering",
    src: "/images/layer-interface.jpg",
    alt: "SOFT7 web and mobile engineering",
  },
  {
    name: "AI & WhatsApp API",
    role: "Intelligent Automation",
    src: "/images/work/soft7-whatsapp.webp",
    alt: "SOFT7 WhatsApp API and AI automation",
  },
  {
    name: "Cloud & QA",
    role: "Managed Infrastructure",
    src: "/images/architecture-office.jpg",
    alt: "SOFT7 studio and cloud infrastructure",
  },
];

const EMPTY: ContactInput = {
  name: "",
  email: "",
  company: "",
  requirement: "",
  message: "",
};
const FIELD_ORDER: (keyof ContactInput)[] = [
  "name",
  "email",
  "company",
  "requirement",
  "message",
];

const inputClass =
  "mt-1.5 block w-full rounded-lg border border-line-strong bg-surface-0 px-3.5 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-ink-muted focus-visible:border-accent-text aria-[invalid=true]:border-accent-text";

/**
 * /contact — Adapted from Dribbble 22070946 (Untitled UI):
 * 1. Centered Hero over a radially masked square grid with oval-looped keyword
 *    and dual pill CTAs.
 * 2. Full-bleed horizontal grayscale-to-color discipline strip with inset
 *    nameplates (collapses to 2-column grid on mobile).
 * 3. Asymmetric 2-column direct channels + unboxed /api/contact form.
 */
export default function ContactPageView() {
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle"
  );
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
      const website =
        (form.elements.namedItem("website") as HTMLInputElement | null)?.value ??
        "";
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website }),
      });
      if (res.status === 400) {
        const data = (await res.json().catch(() => ({}))) as {
          errors?: ContactErrors;
        };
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
    className: inputClass,
  });

  return (
    <div className="bg-surface-0 text-ink">
      {/* 1. CENTERED HERO OVER RADIALLY FADED SQUARE GRID */}
      <section className="relative overflow-hidden pt-[calc(var(--nav-h)+4.5rem)] pb-14 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] bg-[size:44px_44px] opacity-55 [mask-image:radial-gradient(ellipse_65%_65%_at_50%_45%,#000_20%,transparent_100%)]"
        />

        <div className="s7-container relative z-10 text-center max-w-3xl mx-auto space-y-6">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.03em] leading-[1.08] text-ink">
            Talk to our{" "}
            <span className="relative inline-block px-2">
              <span className="relative z-10">dedicated</span>
              <svg
                viewBox="0 0 220 68"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-2 -inset-y-1 w-[calc(100%+16px)] h-[calc(100%+8px)] text-accent-text"
              >
                <ellipse
                  cx="110"
                  cy="34"
                  rx="102"
                  ry="26"
                  transform="rotate(-2 110 34)"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            engineering team
          </h1>

          <p className="text-base sm:text-lg text-ink-2 max-w-[48ch] mx-auto">
            Tell us what you want to build. We reply by email within one
            business day with clear next steps.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/book-demo"
              className="px-5 py-2.5 rounded-full border border-line-strong bg-surface-0 hover:border-accent-text text-ink text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <Calendar className="w-4 h-4 text-accent-text" />
              Book a call
            </Link>
            <a
              href="#contact-form"
              className="px-6 py-2.5 rounded-full bg-ink hover:bg-accent-text text-surface-0 text-sm font-semibold transition-colors"
            >
              Get in touch
            </a>
          </div>
        </div>
      </section>

      {/* 2. HORIZONTAL GRAYSCALE-TO-COLOR DISCIPLINE STRIP */}
      <section aria-label="SOFT7 Specialists" className="pb-16 sm:pb-24 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 sm:gap-5">
            {DISCIPLINE_CARDS.map((card) => (
              <div
                key={card.name}
                className="group relative aspect-[3/4] overflow-hidden bg-surface-1 border border-line"
              >
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes="(min-width: 768px) 20vw, 48vw"
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-3 bottom-3 bg-surface-0/95 backdrop-blur-xs border border-line p-3">
                  <div className="font-display text-sm font-bold text-ink leading-tight">
                    {card.name}
                  </div>
                  <div className="text-xs text-ink-muted mt-0.5">
                    {card.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ASYMMETRIC 2-COLUMN DIRECT CHANNELS + UNBOXED FORM */}
      <section
        id="contact-form"
        aria-labelledby="contact-form-title"
        className="s7-section border-t border-line scroll-mt-[var(--nav-h)]"
      >
        <div className="s7-container grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h2
                id="contact-form-title"
                className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight"
              >
                Get in touch
              </h2>
              <p className="text-sm sm:text-base text-ink-2 leading-relaxed">
                Our team is ready to discuss your software, automation, or
                integration roadmap.
              </p>
            </div>

            <div className="space-y-6 pt-2">
              <div className="space-y-1.5">
                <h3 className="font-display text-base font-semibold text-ink">
                  Chat with us
                </h3>
                <p className="text-xs text-ink-muted">
                  Direct email or WhatsApp with our solutions team.
                </p>
                <div className="pt-1 flex flex-col gap-2 text-sm font-semibold">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="inline-flex items-center gap-2 text-ink hover:text-accent-text transition-colors"
                  >
                    <Mail className="w-4 h-4 text-accent-text shrink-0" />
                    {COMPANY_INFO.email}
                  </a>
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-ink hover:text-accent-text transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-accent-text shrink-0" />
                    Message on WhatsApp
                  </a>
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-base font-semibold text-ink">
                  Call us
                </h3>
                <p className="text-xs text-ink-muted">
                  Mon–Sat from 10:00 AM to 7:00 PM IST.
                </p>
                <div className="pt-1 flex flex-col gap-1.5 text-sm font-semibold">
                  <a
                    href={`tel:${COMPANY_INFO.salesPhone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 text-ink hover:text-accent-text transition-colors"
                  >
                    <Phone className="w-4 h-4 text-accent-text shrink-0" />
                    {COMPANY_INFO.salesPhone} (Sales)
                  </a>
                  <a
                    href={`tel:${COMPANY_INFO.supportPhone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 text-ink-2 hover:text-accent-text transition-colors"
                  >
                    <Phone className="w-4 h-4 text-ink-muted shrink-0" />
                    {COMPANY_INFO.supportPhone} (Support)
                  </a>
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-base font-semibold text-ink">
                  Studio
                </h3>
                <p className="text-xs text-ink-muted">
                  Global delivery from our Nagpur studio.
                </p>
                <div className="pt-1 inline-flex items-start gap-2 text-xs text-ink-2 leading-relaxed">
                  <MapPin className="w-4 h-4 text-accent-text shrink-0 mt-0.5" />
                  <span>{COMPANY_INFO.address}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Unboxed Contact Form */}
          <div className="lg:col-span-7" aria-live="polite">
            {status === "sent" ? (
              <div className="border-t border-line pt-8 space-y-4">
                <h3 className="font-display text-2xl font-bold text-ink">
                  Thank you. Your message is with us.
                </h3>
                <p className="text-sm sm:text-base text-ink-2 max-w-[48ch]">
                  We will reply to the email address you shared within one
                  business day.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="px-5 py-2.5 rounded-full border border-line-strong text-sm font-semibold text-ink hover:border-accent-text transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                noValidate
                onSubmit={onSubmit}
                className="grid gap-5 sm:grid-cols-2"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-ink"
                  >
                    Name *
                  </label>
                  <input
                    {...field("name")}
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-xs text-accent-text"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-ink"
                  >
                    Work email *
                  </label>
                  <input
                    {...field("email")}
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 text-xs text-accent-text"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-semibold text-ink"
                  >
                    Company
                  </label>
                  <input
                    {...field("company")}
                    type="text"
                    autoComplete="organization"
                    placeholder="Company name (optional)"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-requirement"
                    className="block text-xs font-semibold text-ink"
                  >
                    Service / Topic *
                  </label>
                  <select {...field("requirement")}>
                    <option value="">Select a capability</option>
                    {ALL_SERVICES.map((svc) => (
                      <option key={svc.slug} value={svc.name}>
                        {svc.name}
                      </option>
                    ))}
                  </select>
                  {errors.requirement && (
                    <p
                      id="contact-requirement-error"
                      className="mt-1.5 text-xs text-accent-text"
                    >
                      {errors.requirement}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-ink"
                  >
                    Message *
                  </label>
                  <textarea
                    {...field("message")}
                    rows={5}
                    placeholder="Leave us a message about your project scope, goals, or timeline..."
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-xs text-accent-text"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                {status === "failed" && (
                  <p className="sm:col-span-2 text-xs text-rose-400">
                    Something went wrong sending your message. Please email{" "}
                    {COMPANY_INFO.email}.
                  </p>
                )}

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full py-3 rounded-full bg-ink hover:bg-accent-text text-surface-0 font-display text-sm font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {status === "sending" ? "Sending..." : "Send message"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
