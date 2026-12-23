"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRANDS } from "@/data/soft7Data";

/**
 * Frosted-glass division cards with cursor-tracking radial spotlight
 * and concentric corner radii (outer 20px, p-6 = 24px -> inner 8px).
 */
export default function DivisionsShowcase() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
    idx: number
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHoveredIdx(idx);
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {BRANDS.map((brand, idx) => {
        const isHovered = hoveredIdx === idx;
        return (
          <div
            key={brand.slug}
            onMouseMove={(e) => handleMouseMove(e, idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="group relative rounded-[20px] bg-white/80 backdrop-blur-md border border-slate-200/80 p-6 flex flex-col justify-between overflow-hidden transition-colors hover:border-emerald-300/80"
          >
            {/* Cursor-tracking frosted glass glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-px transition-opacity duration-300"
              style={{
                opacity: isHovered ? 1 : 0,
                background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, rgba(16, 185, 129, 0.11), transparent 70%)`,
              }}
            />

            <div className="relative z-10 space-y-4">
              <div className="inline-block font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-[8px]">
                {brand.badge}
              </div>

              <h3 className="font-display text-2xl font-bold text-slate-900">
                {brand.name}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                {brand.description}
              </p>

              <ul className="pt-1 space-y-1.5">
                {brand.services.map((svc) => (
                  <li
                    key={svc}
                    className="text-xs text-slate-500 font-medium flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-emerald-500 shrink-0" />
                    <span>{svc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 pt-6 mt-6 border-t border-slate-100">
              <Link
                href={`/brands/${brand.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors"
              >
                <span>{brand.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
