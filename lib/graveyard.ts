import type { GithubRepo } from "./github";
import { seededPick } from "./prng";
import { CAUSES_OF_DEATH, GRAVEYARD_STATUS } from "@/data/graveyard";

export type GraveyardBand = "six_months" | "one_year" | "two_years" | "three_years_plus";

export interface GraveyardEntry {
  name: string;
  htmlUrl: string;
  daysSinceLastCommit: number;
  band: GraveyardBand;
  status: string;
  causeOfDeath: string;
}

export interface GraveyardResult {
  entries: GraveyardEntry[];
  examined: number;
  alive: number;
  dead: number;
  survivalRate: number;
}

const DAY_MS = 1000 * 60 * 60 * 24;

function bandFor(days: number): GraveyardBand | null {
  if (days >= 1095) return "three_years_plus";
  if (days >= 730) return "two_years";
  if (days >= 365) return "one_year";
  if (days >= 180) return "six_months";
  return null;
}

export function computeGraveyard(
  repos: GithubRepo[],
  seed: number
): GraveyardResult {
  const now = Date.now();
  const ownRepos = repos.filter((r) => !r.fork);

  const entries: GraveyardEntry[] = [];
  for (const repo of ownRepos) {
    const days = Math.floor((now - new Date(repo.pushed_at).getTime()) / DAY_MS);
    const band = bandFor(days);
    if (!band) continue;
    entries.push({
      name: repo.name,
      htmlUrl: repo.html_url,
      daysSinceLastCommit: days,
      band,
      status: GRAVEYARD_STATUS[band],
      causeOfDeath: seededPick(CAUSES_OF_DEATH, seed, "grave", repo.id),
    });
  }

  entries.sort((a, b) => b.daysSinceLastCommit - a.daysSinceLastCommit);

  const examined = ownRepos.length;
  const dead = entries.length;
  const alive = Math.max(0, examined - dead);
  const survivalRate = examined > 0 ? Math.round((alive / examined) * 100) : 0;

  return { entries, examined, alive, dead, survivalRate };
}
