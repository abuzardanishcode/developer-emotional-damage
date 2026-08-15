import type { XpResult } from "@/lib/xp";

const SEGMENTS = 24;

export default function DevilXP({ xp }: { xp: XpResult }) {
  const filled = Math.round((xp.progressPercent / 100) * SEGMENTS);

  return (
    <div className="card p-6 text-center">
      <p className="label-tag mb-4">Devil XP</p>
      <div className="mx-auto mb-4 max-w-sm select-none overflow-x-auto whitespace-nowrap font-mono text-lg">
        <span className="text-signal-green">{"█".repeat(filled)}</span>
        <span className="text-border-hover">{"░".repeat(SEGMENTS - filled)}</span>
      </div>
      <p className="font-mono text-3xl font-extrabold text-foreground">
        LEVEL {xp.level}
      </p>
      <p className="mt-1 font-mono text-sm font-bold uppercase tracking-wide text-signal-green">
        {xp.title}
      </p>
      {xp.nextTitle && (
        <p className="mt-2 font-mono text-[11px] text-dim">
          Next tier: {xp.nextTitle}
        </p>
      )}
    </div>
  );
}
