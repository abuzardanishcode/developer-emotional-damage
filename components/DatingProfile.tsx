import type { DatingProfileResult } from "@/lib/dating-profile";

export default function DatingProfile({
  profile,
  username,
}: {
  profile: DatingProfileResult;
  username: string;
}) {
  return (
    <div className="card overflow-hidden">
      <div className="border-b border-border bg-raised px-6 py-4 text-center">
        <p className="font-mono text-lg font-extrabold text-foreground">
          💘 Developer Dating Profile
        </p>
        <p className="mt-1 font-mono text-sm text-signal-green">@{username}</p>
        <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wide text-dim">
          {profile.role}
        </p>
      </div>

      <div className="space-y-5 p-6">
        <div>
          <p className="label-tag mb-1.5">Looking For</p>
          <p className="text-balance text-sm text-foreground">{profile.lookingFor}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="label-tag mb-2">Green Flags</p>
            <ul className="space-y-1.5">
              {profile.greenFlags.map((f) => (
                <li key={f} className="flex items-start gap-2 font-mono text-xs text-foreground">
                  <span className="text-signal-green">✓</span> {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label-tag mb-2">Red Flags</p>
            <ul className="space-y-1.5">
              {profile.redFlags.map((f) => (
                <li key={f} className="flex items-start gap-2 font-mono text-xs text-foreground">
                  <span>🚩</span> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-md border border-border bg-raised p-3">
            <p className="label-tag mb-1">Love Language</p>
            <p className="font-mono text-sm font-bold text-signal-green">
              {profile.loveLanguage}
            </p>
          </div>
          <div className="rounded-md border border-border bg-raised p-3">
            <p className="label-tag mb-1">Biggest Turn-Off</p>
            <p className="font-mono text-sm font-bold text-signal-red">
              {profile.biggestTurnOff}
            </p>
          </div>
        </div>

        <div className="rounded-md border border-border bg-raised p-3 text-center">
          <p className="label-tag mb-1">Relationship Status</p>
          <p className="text-sm text-muted">{profile.relationshipStatusLine}</p>
        </div>
      </div>
    </div>
  );
}
