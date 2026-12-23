import Link from "next/link";
import Image from "next/image";
import { COMPANY_INFO, SERVICES, BRANDS, SOLUTIONS } from "@/data/soft7Data";

export default function Footer() {
  return (
    <footer className="bg-[#FAFAFA] border-t border-slate-200/80 text-slate-600">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/images/soft7-logo-dark.png"
                alt="SOFT7 Technology"
                width={140}
                height={38}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-xs leading-relaxed text-slate-500 max-w-sm">
              Global technology and digital services partner engineering custom
              software, AI automation, digital platforms, and enterprise
              integrations for teams worldwide since {COMPANY_INFO.founded}.
            </p>
            <div className="text-xs text-slate-500 space-y-1 pt-1">
              <div>{COMPANY_INFO.address}</div>
              <div>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-slate-900 font-medium hover:text-emerald-700"
                >
                  {COMPANY_INFO.email}
                </a>{" "}
                · {COMPANY_INFO.salesPhone}
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-3.5">
              Services
            </h3>
            <ul className="space-y-2 text-xs">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="hover:text-slate-900 transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands & Solutions */}
          <div>
            <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-3.5">
              Divisions
            </h3>
            <ul className="space-y-2 text-xs">
              {BRANDS.map((brand) => (
                <li key={brand.slug}>
                  <Link
                    href={`/brands/${brand.slug}`}
                    className="hover:text-slate-900 transition-colors"
                  >
                    {brand.name}
                  </Link>
                </li>
              ))}
              {SOLUTIONS.map((sol) => (
                <li key={sol.slug}>
                  <Link
                    href={`/solutions/${sol.slug}`}
                    className="hover:text-slate-900 transition-colors"
                  >
                    {sol.industry}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-3.5">
              Company
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-slate-900">
                  About
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-slate-900">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-slate-900">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-slate-900">
                  API Docs
                </Link>
              </li>
              <li>
                <Link href="/trust" className="hover:text-slate-900">
                  Trust &amp; Security
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-slate-900">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© 2026 SOFT7 Technology. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-slate-700">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-slate-700">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
