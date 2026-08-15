"use client";

import { useState } from "react";
import type { GraveyardResult } from "@/lib/graveyard";

const BAND_EMOJI: Record<string, string> = {
  six_months: "⚰️",
  one_year: "🪦",
  two_years: "🪦",
  three_years_plus: "☠️",
};

export default function Graveyard({ graveyard }: { graveyard: GraveyardResult }) {
  const [expanded, setExpanded] = useState(false);
  const { entries, examined, alive, dead, survivalRate } = graveyard;
  const visible = expanded ? entries : entries.slice(0, 6);

  if (examined === 0) {
    return (
      <div className="card p-6">
        <p className="label-tag mb-3">Your Project Graveyard</p>
        <p className="font-mono text-sm text-dim">
          No repositories to bury. A clean slate, or a very new account.
        </p>
      </div>
    );
  }

  return (
    <div className="card p-6">
      <div className="mb-5 flex items-center justify-between">
        <p className="label-tag">Your Project Graveyard</p>
        <span className="font-mono text-[10px] text-signal-green">
          Devil Estimate™
        </span>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 font-mono text-xs sm:grid-cols-4">
        <div className="rounded-md border border-border bg-raised p-3">
          <p className="text-dim">Examined</p>
          <p className="mt-1 text-lg font-bold text-foreground">{examined}</p>
        </div>
        <div className="rounded-md border border-border bg-raised p-3">
          <p className="text-dim">Still Alive</p>
          <p className="mt-1 text-lg font-bold text-signal-green">{alive}</p>
        </div>
        <div className="rounded-md border border-border bg-raised p-3">
          <p className="text-dim">In The Graveyard</p>
          <p className="mt-1 text-lg font-bold text-signal-red">{dead}</p>
        </div>
        <div className="rounded-md border border-border bg-raised p-3">
          <p className="text-dim">Survival Rate</p>
          <p className="mt-1 text-lg font-bold text-signal-amber">{survivalRate}%</p>
        </div>
      </div>

      {entries.length === 0 ? (
        <p className="font-mono text-sm text-dim">
          Every repository is alive and well. Suspiciously responsible of you.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((entry) => (
              <a
                key={entry.name}
                href={entry.htmlUrl}
                target="_blank"
                rel="noreferrer"
                className="block rounded-md border border-border bg-raised p-4 transition-colors hover:border-border-hover"
              >
                <p className="mb-1 font-mono text-sm font-bold text-foreground">
                  {BAND_EMOJI[entry.band]} {entry.name}
                </p>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-wide text-signal-red">
                  {entry.status}
                </p>
                <p className="font-mono text-[11px] text-muted">
                  Last commit: {entry.daysSinceLastCommit.toLocaleString()} days ago
                </p>
                <p className="mt-2 font-mono text-[11px] italic text-dim">
                  &ldquo;{entry.causeOfDeath}&rdquo;
                </p>
              </a>
            ))}
          </div>

          {entries.length > 6 && (
            <button
              onClick={() => setExpanded((e) => !e)}
              className="btn-secondary mt-5 w-full sm:w-auto"
            >
              {expanded ? "SHOW LESS" : "VIEW FULL GRAVEYARD"}
            </button>
          )}
        </>
      )}

      <div className="mt-6 rounded-md border border-border bg-raised p-4 text-center">
        <p className="font-mono text-sm text-muted">
          You didn&apos;t abandon these projects.
        </p>
        <p className="font-mono text-sm font-bold text-foreground">
          You simply moved them to indefinite maintenance.
        </p>
      </div>
    </div>
  );
}
