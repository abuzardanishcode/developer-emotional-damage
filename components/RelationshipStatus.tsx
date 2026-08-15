import type { RelationshipResult } from "@/lib/relationship";

export default function RelationshipStatus({
  relationship,
}: {
  relationship: RelationshipResult;
}) {
  return (
    <div className="card p-6">
      <div className="mb-5 flex items-center justify-between">
        <p className="label-tag">Your Relationship With GitHub</p>
        <span className="font-mono text-[10px] text-signal-green">Devil Estimate™</span>
      </div>

      <div className="mb-6 text-center">
        <div className="mb-2 text-4xl">{relationship.emoji}</div>
        <p className="font-mono text-xl font-extrabold text-foreground">
          {relationship.title}
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">{relationship.line}</p>
      </div>

      <div className="mb-6 rounded-md border border-border bg-raised p-4">
        <p className="label-tag mb-3 text-center">Relationship Timeline</p>
        <div className="flex flex-col items-center font-mono text-xs text-muted">
          {relationship.timeline.map((step, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="py-1 text-center">{step}</span>
              {i < relationship.timeline.length - 1 && (
                <span className="text-dim">↓</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 font-mono text-xs sm:grid-cols-3">
        <div className="rounded-md border border-border bg-raised p-3 text-center">
          <p className="text-dim">Last Meaningful Commit</p>
          <p className="mt-1 truncate text-sm font-bold text-foreground">
            {relationship.lastCommitRepo ?? "—"}
          </p>
        </div>
        <div className="rounded-md border border-border bg-raised p-3 text-center">
          <p className="text-dim">Days Since Commit</p>
          <p className="mt-1 text-sm font-bold text-signal-amber">
            {relationship.daysSinceLastCommit.toLocaleString()}
          </p>
        </div>
        <div className="rounded-md border border-border bg-raised p-3 text-center">
          <p className="text-dim">Projects Abandoned</p>
          <p className="mt-1 text-sm font-bold text-signal-red">
            {relationship.projectsAbandoned}
          </p>
        </div>
      </div>
    </div>
  );
}
