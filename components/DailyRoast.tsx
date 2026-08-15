"use client";

import { useState } from "react";
import { DAILY_ROASTS } from "@/data/daily-roasts";

function dayOfYearIndex(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return dayOfYear % DAILY_ROASTS.length;
}

export default function DailyRoast() {
  const [index, setIndex] = useState<number | null>(null);
  const roast = DAILY_ROASTS[index ?? dayOfYearIndex()];

  function newRoast() {
    setIndex((current) => {
      const base = current ?? dayOfYearIndex();
      let next = Math.floor(Math.random() * DAILY_ROASTS.length);
      if (DAILY_ROASTS.length > 1) {
        while (next === base) next = Math.floor(Math.random() * DAILY_ROASTS.length);
      }
      return next;
    });
  }

  return (
    <div className="card p-6 text-center">
      <p className="label-tag mb-4">Today&apos;s Devil Roast</p>
      <p className="mx-auto max-w-lg text-balance font-mono text-base font-bold leading-relaxed text-foreground sm:text-lg">
        &ldquo;{roast}&rdquo;
      </p>
      <button onClick={newRoast} className="btn-secondary mt-6">
        NEW ROAST
      </button>
    </div>
  );
}
