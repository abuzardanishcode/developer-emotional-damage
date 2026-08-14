"use client";

import { useEffect, useState } from "react";

const SEGMENTS = 20;

function colorFor(value: number) {
  if (value >= 75) return "text-signal-red";
  if (value >= 45) return "text-signal-amber";
  return "text-signal-green";
}

export default function MetricCard({
  label,
  value,
  hint,
  delay = 0,
}: {
  label: string;
  value: number;
  hint?: string;
  delay?: number;
}) {
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(value), 100 + delay);
    return () => clearTimeout(t);
  }, [value, delay]);

  const filled = Math.round((animated / 100) * SEGMENTS);
  const color = colorFor(value);

  return (
    <div className="card p-5 transition-colors hover:border-border-hover">
      <div className="mb-2.5 flex items-baseline justify-between">
        <p className="font-mono text-xs font-semibold uppercase tracking-wide text-muted">
          {label}
        </p>
        <p className={`font-mono text-lg font-bold ${color}`}>{value}%</p>
      </div>
      <div className="select-none whitespace-nowrap font-mono text-sm leading-none">
        <span className={`${color} transition-all duration-700 ease-out`}>
          {"█".repeat(filled)}
        </span>
        <span className="text-border-hover">{"░".repeat(SEGMENTS - filled)}</span>
      </div>
      {hint && <p className="mt-2.5 text-xs text-dim">{hint}</p>}
    </div>
  );
}
