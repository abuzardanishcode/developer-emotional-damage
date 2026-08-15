import type { CommitAnalysis } from "@/lib/commit-analysis";

const BAR_SEGMENTS = 20;
const ROWS: { key: keyof CommitAnalysis["breakdown"]; label: string; color: string }[] = [
  { key: "fix", label: "fix", color: "text-signal-red" },
  { key: "update", label: "update", color: "text-signal-blue" },
  { key: "refactor", label: "refactor", color: "text-signal-amber" },
  { key: "feature", label: "feature", color: "text-signal-green" },
  { key: "other", label: "other", color: "text-muted" },
];

function sanityColor(score: number) {
  if (score >= 60) return "text-signal-green";
  if (score >= 35) return "text-signal-amber";
  return "text-signal-red";
}

export default function CommitPersonality({ analysis }: { analysis: CommitAnalysis }) {
  const max = Math.max(1, ...ROWS.map((r) => analysis.breakdown[r.key]));

  return (
    <div className="card p-6">
      <div className="mb-5 flex items-center justify-between">
        <p className="label-tag">Your Commit Personality</p>
        <span className="font-mono text-[10px] text-signal-green">Devil Estimate™</span>
      </div>

      <div className="mb-6">
        <p className="font-mono text-xl font-extrabold tracking-tight text-signal-green">
          {analysis.personalityTitle}
        </p>
        <p className="mt-1.5 text-sm text-muted">{analysis.personalityLine}</p>
      </div>

      {analysis.totalAnalyzed > 0 && (
        <div className="mb-6 space-y-2.5">
          {ROWS.map((row) => {
            const value = analysis.breakdown[row.key];
            const filled = Math.round((value / max) * BAR_SEGMENTS);
            return (
              <div key={row.key} className="flex items-center gap-3 font-mono text-sm">
                <span className="w-16 shrink-0 text-muted">{row.label}</span>
                <span className="flex-1 whitespace-nowrap leading-none">
                  <span className={row.color}>{"█".repeat(filled)}</span>
                  <span className="text-border-hover">
                    {"░".repeat(BAR_SEGMENTS - filled)}
                  </span>
                </span>
                <span className="w-10 shrink-0 text-right text-xs text-dim">{value}%</span>
              </div>
            );
          })}
          <p className="pt-1 text-[11px] text-dim">
            Based on {analysis.totalAnalyzed} recent public commit message
            {analysis.totalAnalyzed === 1 ? "" : "s"}.
          </p>
        </div>
      )}

      <div className="rounded-md border border-border bg-raised p-4">
        <p className="label-tag mb-2">Commit Sanity Score</p>
        <p className={`font-mono text-3xl font-extrabold ${sanityColor(analysis.sanityScore)}`}>
          {analysis.sanityScore}%
        </p>
        <p className="mt-1.5 text-sm text-muted">{analysis.sanityComment}</p>
      </div>
    </div>
  );
}
