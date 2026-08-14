export default function GithubFindings({
  stats,
}: {
  stats: {
    repositories: number;
    followers: number;
    following: number;
    totalStars: number;
    publicProjects: number;
  };
}) {
  const rows: [string, number][] = [
    ["Repositories", stats.repositories],
    ["Followers", stats.followers],
    ["Following", stats.following],
    ["Total Stars", stats.totalStars],
    ["Public Projects", stats.publicProjects],
  ];

  return (
    <div className="card p-6">
      <p className="label-tag mb-5">What We Found</p>
      <div className="divide-y divide-border font-mono text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between py-2.5">
            <span className="text-muted">{label}</span>
            <span className="text-lg font-bold text-foreground">
              {value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
