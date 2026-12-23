"use client";

import { SplitFlapMetric } from "@/components/MotionPrimitives";

const TECH_ECOSYSTEM = [
  "Next.js & React",
  "TypeScript",
  "Node.js",
  "AWS & Cloud Native",
  "OpenAI & RAG Agents",
  "PostgreSQL",
  "Stripe & FinTech",
  "Meta Business Partner",
  "Docker & Kubernetes",
];

/**
 * Global delivery metrics + infinite-scroll engineering stack bar
 * with concentric radii (20px outer -> 12px inner cells).
 */
export default function GlobalTrustBar() {
  return (
    <section className="py-8 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="rounded-[20px] bg-[#0B1117] text-white p-2 border border-slate-800/80 shadow-xs overflow-hidden">
          {/* 4-Column Architectural Metrics Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            <div className="rounded-[12px] bg-slate-900/70 border border-slate-800/70 p-5 sm:p-6">
              <SplitFlapMetric
                target={15}
                suffix="+"
                className="font-mono text-2xl sm:text-3xl font-bold text-white"
              />
              <div className="text-xs font-semibold text-slate-200 mt-1.5">
                Countries Served
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                North America, EMEA &amp; APAC
              </div>
            </div>

            <div className="rounded-[12px] bg-slate-900/70 border border-slate-800/70 p-5 sm:p-6">
              <SplitFlapMetric
                target={9293}
                suffix="+"
                className="font-mono text-2xl sm:text-3xl font-bold text-emerald-400"
              />
              <div className="text-xs font-semibold text-slate-200 mt-1.5">
                Organizations Scaled
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Enterprise, SaaS &amp; Growth Teams
              </div>
            </div>

            <div className="rounded-[12px] bg-slate-900/70 border border-slate-800/70 p-5 sm:p-6">
              <SplitFlapMetric
                target={99.9}
                decimals={1}
                suffix="%"
                className="font-mono text-2xl sm:text-3xl font-bold text-white"
              />
              <div className="text-xs font-semibold text-slate-200 mt-1.5">
                Cloud SLA Uptime
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Managed Global Infrastructure
              </div>
            </div>

            <div className="rounded-[12px] bg-slate-900/70 border border-slate-800/70 p-5 sm:p-6">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-white">
                24/7
              </div>
              <div className="text-xs font-semibold text-slate-200 mt-1.5">
                Global Delivery
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Engineering, AI &amp; Consulting
              </div>
            </div>
          </div>

          {/* Subtle Tech & Partner Ecosystem Strip */}
          <div className="px-4 py-3 mt-1 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500 shrink-0">
              Core Stack
            </span>
            <div className="flex items-center gap-6 shrink-0">
              {TECH_ECOSYSTEM.map((item) => (
                <span
                  key={item}
                  className="font-mono text-[11px] text-slate-400 hover:text-emerald-400 transition-colors whitespace-nowrap"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
