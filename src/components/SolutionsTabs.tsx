"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SOLUTIONS } from "@/data/soft7Data";

export default function SolutionsTabs() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SOLUTIONS[activeIdx];

  return (
    <div className="space-y-8">
      {/* Origin-Aware Pill Selector */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
        {SOLUTIONS.map((sol, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={sol.slug}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                active
                  ? "text-white"
                  : "text-slate-700 hover:text-emerald-800 bg-slate-100/80"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="solutionsTabIndicator"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 bg-slate-900 rounded-full shadow-xs"
                />
              )}
              <span className="relative z-10">{sol.industry}</span>
            </button>
          );
        })}
      </div>

      {/* Editorial Split Content with Smooth Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.slug}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="grid lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700">
                {current.industry}
              </span>
              <span className="font-mono tabular-nums text-xs font-semibold text-emerald-800 bg-emerald-100/80 px-2.5 py-0.5 rounded-[6px]">
                {current.impactStat}
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
              {current.headline}
            </h3>
            <p className="text-slate-600 text-base leading-relaxed">
              {current.summary}
            </p>
            <div className="pt-2">
              <Link
                href={`/solutions/${current.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                See {current.industry} Playbook <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-8 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Automated Workflows
            </div>
            <ul className="space-y-3.5">
              {current.workflows.map((wf) => (
                <li
                  key={wf}
                  className="flex items-start gap-3 text-sm font-medium text-slate-800"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{wf}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
