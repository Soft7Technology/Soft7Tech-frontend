"use client";

import { useState } from "react";
import { CheckCircle2, Terminal, MessageSquare, Zap } from "lucide-react";

export default function HeroPreviewTabs() {
  const [tab, setTab] = useState<"whatsapp" | "software">("whatsapp");

  return (
    <div className="bg-white/95 backdrop-blur-md border border-emerald-200/80 rounded-2xl shadow-xl shadow-emerald-950/10 overflow-hidden">
      {/* Tab Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-200">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span className="font-mono text-[11px] font-semibold text-slate-600">
            soft7-live-preview
          </span>
        </div>
        <div className="flex bg-slate-200/70 p-0.5 rounded-lg text-xs font-medium">
          <button
            type="button"
            onClick={() => setTab("whatsapp")}
            className={`px-2.5 py-1 rounded-md flex items-center gap-1 transition-all ${
              tab === "whatsapp"
                ? "bg-white text-emerald-700 shadow-xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            WhatsApp Flow
          </button>
          <button
            type="button"
            onClick={() => setTab("software")}
            className={`px-2.5 py-1 rounded-md flex items-center gap-1 transition-all ${
              tab === "software"
                ? "bg-white text-emerald-700 shadow-xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            API &amp; Software
          </button>
        </div>
      </div>

      {/* Tab Body */}
      <div className="p-4 text-left">
        {tab === "whatsapp" ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />
                Meta Cloud API · Verified
              </span>
              <span className="font-mono text-slate-500">98.4% Open Rate</span>
            </div>
            <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-3 space-y-2 text-xs">
              <div className="bg-white border border-slate-200 rounded-lg p-2.5 text-slate-700 shadow-2xs">
                <span className="font-semibold text-emerald-700">Bot:</span> Hi
                Aarav! 👋 Your cart has 2 items waiting. Complete checkout now
                for <span className="font-semibold">10% instant off</span>.
              </div>
              <div className="flex justify-end">
                <div className="bg-emerald-600 text-white rounded-lg px-3 py-1.5 font-medium">
                  Pay via UPI Link →
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono pt-1">
              <span>Trigger: Shopify Checkout Abandoned</span>
              <span className="text-emerald-600 font-semibold">+34% Recovery</span>
            </div>
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                <Zap className="w-3.5 h-3.5 text-emerald-600" />
                REST Webhook · Node / Next.js
              </span>
              <span className="font-mono text-emerald-600">200 OK · 42ms</span>
            </div>
            <pre className="bg-[#022C22] text-emerald-100 font-mono text-[11px] p-3 rounded-xl overflow-x-auto leading-relaxed">
{`POST /v1/whatsapp/messages
{
  "to": "+9198XXXXXXXX",
  "template": "order_confirmed_v2",
  "crm_sync": "soft7_lead_pipeline"
}`}
            </pre>
            <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
              <span>HMAC-SHA256 Signed</span>
              <span className="text-emerald-600 font-semibold">99.9% Uptime SLA</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
