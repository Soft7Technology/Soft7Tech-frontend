"use client";

import dynamic from "next/dynamic";

const ThreeHeroCanvas = dynamic(() => import("./ThreeHeroCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[340px] flex items-center justify-center">
      <div className="w-40 h-40 rounded-full border-2 border-emerald-200 border-t-emerald-500 animate-spin" />
    </div>
  ),
});

export default function ThreeHeroWrapper() {
  return <ThreeHeroCanvas />;
}
