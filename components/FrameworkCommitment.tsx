import type { FrameworkCommitmentResult } from "@/lib/framework-analysis";

const BAR_SEGMENTS = 20;

export default function FrameworkCommitment({
  result,
}: {
  result: FrameworkCommitmentResult;
}) {
  return (
    <div className="card p-6">
      <div className="mb-1 flex items-center justify-between">
        <p className="label-tag">Framework Commitment</p>
        <span className="font-mono text-[10px] text-signal-green">Devil Estimate™</span>
      </div>
      <p className="mb-5 text-[11px] text-dim">
        Based on primary languages across your public repos.
      </p>

      {result.stack.length === 0 ? (
        <p className="font-mono text-sm text-dim">Nothing to commit to yet.</p>
      ) : (
        <div className="space-y-2.5">
          {result.stack.map((lang) => {
            const filled = Math.round((lang.percent / 100) * BAR_SEGMENTS);
            return (
              <div key={lang.language} className="flex items-center gap-3 font-mono text-sm">
                <span className="w-24 shrink-0 truncate text-muted">{lang.language}</span>
                <span className="flex-1 whitespace-nowrap leading-none">
                  <span className="text-signal-blue">{"█".repeat(filled)}</span>
                  <span className="text-border-hover">
                    {"░".repeat(BAR_SEGMENTS - filled)}
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-6 flex flex-col items-center gap-1 rounded-md border border-border bg-raised p-4 text-center">
        <p className="label-tag">Commitment Score</p>
        <p className="font-mono text-3xl font-extrabold text-signal-green">
          {result.commitmentScore}%
        </p>
        <p className="mt-2 font-mono text-sm font-bold text-foreground">{result.title}</p>
        <p className="mt-1 text-sm text-muted">{result.line}</p>
      </div>
    </div>
  );
}
