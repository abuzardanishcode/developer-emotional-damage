"use client";

import { useEffect, useState } from "react";
import type { ProductionSurvivalResult } from "@/lib/production-score";

export default function ProductionTest({
  result,
}: {
  result: ProductionSurvivalResult;
}) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [barProgress, setBarProgress] = useState(0);
  const total = result.checklist.length;

  useEffect(() => {
    if (visibleCount >= total) return;
    const t = setTimeout(() => setVisibleCount((c) => c + 1), 420);
    return () => clearTimeout(t);
  }, [visibleCount, total]);

  useEffect(() => {
    if (visibleCount < total) return;
    const t = setTimeout(() => setBarProgress(result.score), 150);
    return () => clearTimeout(t);
  }, [visibleCount, total, result.score]);

  const segments = 20;
  const filled = Math.round((barProgress / 100) * segments);

  return (
    <div className="card overflow-hidden p-0">
      <div className="border-b border-border bg-raised px-5 py-3">
        <p className="label-tag">Can You Survive Production?</p>
        <p className="mt-0.5 font-mono text-[10px] text-signal-green">
          Devil&apos;s Completely Unqualified Production Assessment™
        </p>
      </div>

      <div className="min-h-[180px] px-5 py-5 font-mono text-[13px] leading-relaxed sm:text-sm">
        {result.checklist.slice(0, visibleCount).map((check, i) => (
          <div key={i} className="mb-2.5">
            <p className="text-muted">
              <span className="text-signal-green">$</span> {check.label}
            </p>
            <p className={check.ok ? "text-signal-green" : "text-signal-red"}>
              <span>{check.ok ? "✓" : "✗"}</span> {check.result}
            </p>
          </div>
        ))}

        {visibleCount >= total && (
          <div className="mt-4">
            <p className="text-muted">
              <span className="text-signal-green">$</span> Measuring production
              confidence...
            </p>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-dim">
                [{"█".repeat(filled).padEnd(segments, "░")}]
              </span>
              <span className="text-signal-green">{barProgress}%</span>
            </div>
          </div>
        )}
      </div>

      {visibleCount >= total && (
        <div className="border-t border-border bg-raised px-5 py-6 text-center">
          <p className="label-tag mb-2">Production Survival</p>
          <p className="font-mono text-5xl font-extrabold text-foreground">
            {result.score}%
          </p>
          <p className="mt-3 font-mono text-lg">
            {result.emoji} <span className="text-foreground">{result.verdict}</span>
          </p>
        </div>
      )}
    </div>
  );
}
