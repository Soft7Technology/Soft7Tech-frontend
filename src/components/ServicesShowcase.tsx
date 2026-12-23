"use client";

import dynamic from "next/dynamic";

const ThreeCylinderServices = dynamic(
  () => import("./ThreeCylinderServices"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[430px] rounded-3xl bg-slate-50 border border-slate-200 flex items-center justify-center text-xs font-mono text-slate-400">
        Loading 3D Cylinder...
      </div>
    ),
  }
);

export default function ServicesShowcase() {
  return <ThreeCylinderServices />;
}
