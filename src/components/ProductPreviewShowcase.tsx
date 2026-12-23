"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Database, Sparkles, CheckCheck } from "lucide-react";

const TABS = [
  {
    id: "whatsapp",
    label: "WhatsApp API",
    icon: MessageSquare,
    status: "Meta Cloud API · Connected",
    metricLabel: "Delivery Rate",
    metricValue: "98.4%",
    rows: [
      {
        title: "Abandoned Cart Recovery",
        meta: "Template approved · 4,820 sent",
        badge: "+34% Conv.",
      },
      {
        title: "COD-to-Prepaid Payment Link",
        meta: "Webhook active · < 1.2s latency",
        badge: "Live",
      },
      {
        title: "Global Support Shared Inbox",
        meta: "14 agents online · 0 missed",
        badge: "99.9% SLA",
      },
    ],
  },
  {
    id: "crm",
    label: "CRM & Leads",
    icon: Database,
    status: "Pipeline Sync · Real-Time",
    metricLabel: "Lead Leakage",
    metricValue: "0.0%",
    rows: [
      {
        title: "Enterprise SaaS Inquiry — UK",
        meta: "Assigned to Global Sales · 4s ago",
        badge: "Qualified",
      },
      {
        title: "Meta Click-to-WhatsApp Lead",
        meta: "Auto-scored 92/100 · CAPI synced",
        badge: "Hot Lead",
      },
      {
        title: "ERP & Zoho Bi-Directional Sync",
        meta: "1,240 records synced today",
        badge: "Synced",
      },
    ],
  },
  {
    id: "ai",
    label: "AI Automation",
    icon: Sparkles,
    status: "RAG Agent · Guardrailed",
    metricLabel: "Auto-Resolved",
    metricValue: "78.2%",
    rows: [
      {
        title: "Multi-Language Product Concierge",
        meta: "EN / AR / ES · < 1.8s response",
        badge: "24/7 Active",
      },
      {
        title: "Automated Calendar & Demo Booking",
        meta: "Synced with Google & HubSpot",
        badge: "3.5x Faster",
      },
      {
        title: "Smart Human-Agent Escalation",
        meta: "Full context summary attached",
        badge: "Seamless",
      },
    ],
  },
];

/**
 * Interactive product preview showcasing SOFT7's live software capabilities
 * using concentric corner radii (outer 24px - 20px padding = 12px/8px inner).
 */
export default function ProductPreviewShowcase() {
  const [activeId, setActiveId] = useState("whatsapp");
  const active = TABS.find((t) => t.id === activeId) ?? TABS[0];

  return (
    <div className="h-full min-h-[380px] rounded-[24px] bg-[#0B1117] text-white p-5 flex flex-col justify-between border border-slate-800/80 shadow-sm">
      {/* Top Bar + Origin-Aware Tab Switcher */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="font-mono text-[11px] text-emerald-400 uppercase tracking-wider">
            {active.status}
          </div>
          <div className="font-mono text-xs tabular-nums text-slate-300">
            {active.metricLabel}:{" "}
            <span className="text-emerald-400 font-semibold">
              {active.metricValue}
            </span>
          </div>
        </div>

        {/* Concentric Inner Tabs: outer 24px - p-5 (20px) -> 12px / 8px */}
        <div className="grid grid-cols-3 gap-1.5 bg-slate-900/90 p-1 rounded-[12px] border border-slate-800">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`relative px-2.5 py-2 rounded-[8px] text-xs font-medium transition-colors flex items-center justify-center gap-1.5 ${
                  isSelected
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="productPreviewTab"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-emerald-600/25 border border-emerald-500/40 rounded-[8px]"
                  />
                )}
                <Icon className="w-3.5 h-3.5 relative z-10 text-emerald-400 shrink-0" />
                <span className="relative z-10 truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Workflow Feed */}
      <div className="my-4 flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2.5"
          >
            {active.rows.map((row) => (
              <div
                key={row.title}
                className="flex items-center justify-between gap-3 bg-slate-900/75 border border-slate-800/90 rounded-[12px] px-3.5 py-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-slate-100 truncate">
                    {row.title}
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 mt-0.5 tabular-nums truncate">
                    {row.meta}
                  </div>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-500/25 px-2.5 py-1 rounded-[6px] tabular-nums">
                  <CheckCheck className="w-3 h-3" />
                  {row.badge}
                </span>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Subtle Footer Caption */}
      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800/80">
        <span>app.soft7.in · Enterprise Stack</span>
        <span className="tabular-nums text-slate-300">9,293+ Teams</span>
      </div>
    </div>
  );
}
