import { COMPANY_INFO } from "@/data/soft7Data";

export const metadata = {
  title: "Terms of Service",
  description: "Terms of Service for SOFT7 Technology.",
};

export default function TermsPage() {
  return (
    <div className="bg-white py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="font-display text-3xl font-extrabold text-slate-900">
          Terms of Service
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          By accessing {COMPANY_INFO.name} websites, APIs, or software services,
          you agree to comply with applicable laws and Meta&apos;s WhatsApp
          Business Messaging Policy, including explicit user opt-in
          requirements.
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          Questions regarding these terms may be sent to{" "}
          <span className="font-semibold text-emerald-700">
            {COMPANY_INFO.email}
          </span>
          .
        </p>
      </div>
    </div>
  );
}
