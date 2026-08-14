import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DEMO_LEADERBOARD } from "@/data/leaderboard";

export const metadata: Metadata = {
  title: "Leaderboard",
  description:
    "The most emotionally damaged developers, ranked. Currently a demo — the real chaos is coming.",
};

export default function LeaderboardPage() {
  const ranked = [...DEMO_LEADERBOARD].sort(
    (a, b) => a.developerHealth - b.developerHealth
  );

  return (
    <div className="noise flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
          <p className="label-tag mb-3 text-center">Hall of damage</p>
          <h1 className="text-balance text-center font-mono text-3xl font-extrabold tracking-tight sm:text-4xl">
            MOST EMOTIONALLY DAMAGED DEVELOPERS
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-balance text-center text-muted">
            Fictional demo rankings. The real leaderboard — powered by actual
            analyzed developers — is coming soon.
          </p>

          <div className="mt-10 space-y-2.5">
            {ranked.map((entry, i) => (
              <div
                key={entry.username}
                className="card flex items-center gap-4 p-4 transition-colors hover:border-border-hover"
              >
                <span className="w-7 shrink-0 text-center font-mono text-sm font-bold text-dim">
                  {i + 1}
                </span>
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md font-mono text-sm font-bold text-black"
                  style={{ backgroundColor: entry.color }}
                >
                  {entry.username.slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-mono text-sm font-bold text-foreground">
                    @{entry.username}
                  </p>
                  <p className="truncate text-xs text-muted">
                    {entry.personality}
                  </p>
                </div>
                <div className="hidden shrink-0 flex-col items-end sm:flex">
                  <p className="font-mono text-xs text-dim">{entry.topStat}</p>
                  <p className="font-mono text-sm font-bold text-signal-red">
                    {entry.topStatValue}%
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-mono text-lg font-extrabold text-foreground">
                    {entry.grade}
                  </p>
                  <p className="font-mono text-[10px] text-dim">
                    {entry.developerHealth}% health
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
