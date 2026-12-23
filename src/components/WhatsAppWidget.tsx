"use client";

import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { COMPANY_INFO } from "@/data/soft7Data";

const QUICK_INTENTS = [
  "WhatsApp Business API Pricing",
  "Lead Generation & Meta Ads",
  "Custom Software / Web App",
];

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  const openWhatsApp = (text: string) => {
    const url = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      `Hi SOFT7 Technology, I'm interested in: ${text}`
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="s7-wa fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-80 bg-white border border-emerald-200 rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-[#022C22] text-white p-4 flex items-center justify-between">
            <div>
              <div className="font-display font-bold text-sm">
                Chat with SOFT7 Team
              </div>
              <div className="text-[11px] text-emerald-300">
                Official Meta Partner · Replies in minutes
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-emerald-900 text-emerald-200"
              aria-label="Close WhatsApp widget"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 space-y-2.5 bg-emerald-50/40">
            <p className="text-xs text-slate-600">
              Select a topic to start an instant WhatsApp conversation:
            </p>
            {QUICK_INTENTS.map((intent) => (
              <button
                key={intent}
                type="button"
                onClick={() => openWhatsApp(intent)}
                className="w-full text-left px-3 py-2.5 text-xs font-semibold text-slate-800 bg-white border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50 rounded-xl flex items-center justify-between transition-colors"
              >
                <span>{intent}</span>
                <Send className="w-3.5 h-3.5 text-emerald-600" />
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1fb858] text-white shadow-lg shadow-emerald-900/25 flex items-center justify-center transition-transform hover:scale-105"
        aria-label="Open WhatsApp Chat"
      >
        {open ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-7 h-7" />
        )}
      </button>
    </div>
  );
}
