import type { DeveloperProfile } from "./scoring";
import type { GithubUser } from "./github";
import { seededPick } from "./prng";
import {
  RELATIONSHIP_STATUS,
  type RelationshipBand,
} from "@/data/relationship-status";

export interface RelationshipResult {
  band: RelationshipBand;
  emoji: string;
  title: string;
  line: string;
  daysSinceLastCommit: number;
  lastCommitRepo: string | null;
  projectsAbandoned: number;
  timeline: string[];
}

const DAY_MS = 1000 * 60 * 60 * 24;

function bandFor(daysSinceLastCommit: number, recentPushEvents: number): RelationshipBand {
  if (daysSinceLastCommit <= 14 && recentPushEvents >= 5) return "healthy";
  if (daysSinceLastCommit <= 60) return "complicated";
  if (daysSinceLastCommit <= 180) return "needs_talk";
  if (daysSinceLastCommit <= 730) return "ghosted";
  return "ended";
}

export function computeRelationship(
  profile: DeveloperProfile,
  user: GithubUser
): RelationshipResult {
  const { raw } = profile;
  const now = Date.now();

  const lastCommit = raw.mostActiveRepo;
  const daysSinceLastCommit = lastCommit
    ? Math.floor((now - new Date(lastCommit.pushed_at).getTime()) / DAY_MS)
    : Math.floor((now - new Date(user.updated_at).getTime()) / DAY_MS);

  const band = bandFor(daysSinceLastCommit, raw.recentPushEvents);
  const entry = RELATIONSHIP_STATUS[band];

  const timeline: string[] = ["Started coding"];
  if (raw.repoCount > 0) timeline.push("Created first repo ❤️");
  if (raw.repoCount > 1) timeline.push(`Created ${raw.repoCount} repositories`);
  if (raw.staleRepoCount > 0) timeline.push(`Abandoned ${raw.staleRepoCount}`);
  if (raw.languageCount >= 4) timeline.push("Discovered another framework");
  timeline.push(`Current status: ${entry.title}`);

  return {
    band,
    emoji: entry.emoji,
    title: entry.title,
    line: seededPick(entry.lines, profile.seed, "relationship"),
    daysSinceLastCommit,
    lastCommitRepo: lastCommit?.name ?? null,
    projectsAbandoned: raw.staleRepoCount,
    timeline,
  };
}
