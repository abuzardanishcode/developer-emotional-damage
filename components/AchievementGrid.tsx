import type { AchievementEntry } from "@/data/achievements";

export default function AchievementGrid({
  achievements,
}: {
  achievements: AchievementEntry[];
}) {
  if (achievements.length === 0) {
    return (
      <div className="card p-6">
        <p className="label-tag mb-3">Achievements</p>
        <p className="font-mono text-sm text-dim">
          No badges unlocked. Somehow that&apos;s its own achievement.
        </p>
      </div>
    );
  }

  return (
    <div className="card p-6">
      <p className="label-tag mb-5">Achievements Unlocked</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {achievements.map((a) => (
          <div
            key={a.id}
            className="flex items-start gap-3 rounded-md border border-border bg-raised p-4 transition-colors hover:border-border-hover"
          >
            <span className="text-2xl">{a.emoji}</span>
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wide text-foreground">
                {a.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {a.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
