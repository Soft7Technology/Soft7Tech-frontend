import { COMPANY_INFO } from "@/data/soft7Data";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for SOFT7 Technology.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-white py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="font-display text-3xl font-extrabold text-slate-900">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          {COMPANY_INFO.name} respects your privacy and processes contact,
          account, and WhatsApp Business API inquiry data strictly to deliver
          requested services and support.
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          For data access or deletion requests, contact{" "}
          <span className="font-semibold text-emerald-700">
            {COMPANY_INFO.email}
          </span>{" "}
          or write to our office at {COMPANY_INFO.address}.
        </p>
      </div>
    </div>
  );
}
