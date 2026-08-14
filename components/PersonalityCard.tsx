export default function PersonalityCard({
  emoji,
  title,
  tagline,
}: {
  emoji: string;
  title: string;
  tagline: string;
}) {
  return (
    <div className="card p-6 sm:p-7">
      <p className="label-tag mb-4">Your Tech Personality</p>
      <div className="flex items-start gap-4">
        <span className="text-4xl">{emoji}</span>
        <div>
          <p className="font-mono text-xl font-extrabold tracking-tight text-signal-green sm:text-2xl">
            {title}
          </p>
          <p className="mt-1.5 text-balance text-sm text-muted">{tagline}</p>
        </div>
      </div>
    </div>
  );
}
