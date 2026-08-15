import type { RedFlagsResult } from "@/lib/red-flags";

export default function RedFlags({ result }: { result: RedFlagsResult }) {
  return (
    <div className="card border-signal-red/20 p-6">
      <div className="mb-5 flex items-center justify-between">
        <p className="label-tag">Your Developer Red Flags</p>
        <span className="font-mono text-[10px] text-signal-green">Devil Estimate™</span>
      </div>

      {result.flags.length === 0 ? (
        <p className="font-mono text-sm text-dim">
          No red flags detected. Suspiciously well-adjusted.
        </p>
      ) : (
        <ul className="mb-6 space-y-2.5">
          {result.flags.map((flag, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 rounded-md border border-signal-red/15 bg-raised p-3 font-mono text-sm"
            >
              <span>🚩</span>
              <span className="text-foreground">{flag.text}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="rounded-md border border-signal-red/30 bg-signal-red/5 p-4 text-center">
        <p className="label-tag mb-1">Red Flag Level</p>
        <p className="font-mono text-2xl font-extrabold text-signal-red">
          {result.level.emoji} {result.level.label}
        </p>
        <p className="mt-2 text-sm text-muted">{result.level.line}</p>
      </div>
    </div>
  );
}
