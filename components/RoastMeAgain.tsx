"use client";

import { useState } from "react";
import { GENERAL_ROASTS } from "@/data/roasts";

function randomIndex(exclude: number | null): number {
  if (GENERAL_ROASTS.length <= 1) return 0;
  let next = Math.floor(Math.random() * GENERAL_ROASTS.length);
  while (next === exclude) next = Math.floor(Math.random() * GENERAL_ROASTS.length);
  return next;
}

export default function RoastMeAgain({ seedIndex }: { seedIndex: number }) {
  const initial = ((seedIndex % GENERAL_ROASTS.length) + GENERAL_ROASTS.length) % GENERAL_ROASTS.length;
  const [index, setIndex] = useState(initial);

  return (
    <div className="card p-6 text-center">
      <p className="label-tag mb-4">One More For The Road</p>
      <p className="mx-auto max-w-lg text-balance font-mono text-base font-bold leading-relaxed text-foreground sm:text-lg">
        &ldquo;{GENERAL_ROASTS[index]}&rdquo;
      </p>
      <button
        onClick={() => setIndex((i) => randomIndex(i))}
        className="btn-primary mt-6"
      >
        ROAST ME AGAIN 🔥
      </button>
    </div>
  );
}
