"use client";

import { useEffect, useState } from "react";

function colorFor(score: number) {
  if (score >= 70) return "text-signal-green";
  if (score >= 40) return "text-signal-amber";
  return "text-signal-red";
}

function glowFor(score: number) {
  if (score >= 70) return "glow-green";
  if (score < 40) return "glow-red";
  return "";
}

const SEGMENTS = 24;

export default function HealthScore({ score }: { score: number }) {
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayed(Math.round(eased * score));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [score]);

  const filled = Math.round((displayed / 100) * SEGMENTS);
  const color = colorFor(score);
  const glow = glowFor(score);

  return (
    <div className="card relative overflow-hidden p-8 text-center sm:p-10">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
      <p className="label-tag relative mb-6">Your Developer Health</p>
      <div className="relative mb-5 select-none overflow-x-auto whitespace-nowrap font-mono text-lg sm:text-2xl">
        <span className={color}>{"█".repeat(filled)}</span>
        <span className="text-border-hover">{"░".repeat(SEGMENTS - filled)}</span>
      </div>
      <p className={`relative font-mono text-6xl font-extrabold sm:text-8xl ${color} ${glow}`}>
        {displayed}%
      </p>
      <p className="relative mt-3 font-mono text-xs uppercase tracking-[0.25em] text-dim">
        Developer Health
      </p>
    </div>
  );
}
