"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";

const Scene = dynamic(() => import("./hero-link-reactor-scene"), {
  ssr: false,
  loading: () => <StaticHero />,
});

function StaticHero() {
  return (
    <div className="surface-panel relative flex h-[420px] items-center justify-center overflow-hidden rounded-[2rem]">
      <div className="ambient-ring h-80 w-80 border-acid-400/20" />
      <div className="ambient-ring h-56 w-56 border-teal-400/20" />
      <div className="ambient-ring h-32 w-32 border-copper-400/25" />
      <div className="absolute grid gap-4 text-center">
        <span className="eyebrow">Live opportunity map</span>
        <span className="font-display text-4xl text-white">3D link graph</span>
        <span className="text-sm text-white/52">Reduced-motion fallback enabled.</span>
      </div>
    </div>
  );
}

export function HeroLinkReactor() {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <StaticHero />;
  }

  return <Scene />;
}
