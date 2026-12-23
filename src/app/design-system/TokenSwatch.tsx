"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Shows a colour token and reads its live value from CSS, so this page can
 * never drift from globals.css. Resolved inside the nearest [data-theme].
 */
export default function TokenSwatch({
  token,
  note,
}: {
  token: string;
  note?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState("");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => {
      // Resolve through a real colour property so var() chains are followed.
      setValue(getComputedStyle(el).backgroundColor);
    };
    read();
    const obs = new MutationObserver(read);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => obs.disconnect();
  }, [token]);

  return (
    <div className="flex items-center gap-4 border-t border-line py-3">
      <div
        ref={ref}
        aria-hidden="true"
        style={{ background: `var(${token})` }}
        className="h-10 w-10 shrink-0 border border-line"
      />
      <div className="min-w-0">
        <div className="font-display text-sm font-semibold text-ink">{token}</div>
        <div className="text-sm text-ink-muted">
          {toHex(value)}
          {note ? ` · ${note}` : ""}
        </div>
      </div>
    </div>
  );
}

function toHex(rgb: string): string {
  const m = rgb.match(/(\d+(?:\.\d+)?)/g);
  if (!m || m.length < 3) return rgb;
  const [r, g, b, a] = m.map(Number);
  const hex = [r, g, b]
    .map((n) => Math.round(n).toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
  return a !== undefined && a < 1 ? `#${hex} @ ${Math.round(a * 100)}%` : `#${hex}`;
}
