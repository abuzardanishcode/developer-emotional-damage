import type { DeveloperProfile } from "./scoring";
import type { GithubRepo } from "./github";
import { SUSPICIOUS_REPO_NAMES, RED_FLAG_LEVELS, type RedFlagLevelEntry } from "@/data/red-flags";

export interface RedFlag {
  text: string;
}

export interface RedFlagsResult {
  flags: RedFlag[];
  level: RedFlagLevelEntry;
}

function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[-_]?(v?\d+|final|copy|new|old|backup|bak)$/g, "")
    .replace(/[-_]+$/, "");
}

function findDuplicateNameGroups(repos: GithubRepo[]): number {
  const groups = new Map<string, number>();
  for (const repo of repos) {
    const base = normalizeName(repo.name);
    if (!base) continue;
    groups.set(base, (groups.get(base) ?? 0) + 1);
  }
  let duplicated = 0;
  for (const count of Array.from(groups.values())) {
    if (count >= 2) duplicated += count;
  }
  return duplicated;
}

export function computeRedFlags(
  profile: DeveloperProfile,
  repos: GithubRepo[]
): RedFlagsResult {
  const { raw, languages } = profile;
  const ownRepos = repos.filter((r) => !r.fork);
  const flags: RedFlag[] = [];

  if (raw.staleRepoCount >= 5) {
    flags.push({ text: `${raw.staleRepoCount} unfinished repositories` });
  }

  const comingSoon = ownRepos.find((r) =>
    /coming soon/i.test(r.description ?? "")
  );
  if (comingSoon) {
    flags.push({ text: `README for "${comingSoon.name}" says "Coming soon"` });
  }

  if (raw.oldestUntouchedRepo) {
    const days = Math.floor(
      (Date.now() - new Date(raw.oldestUntouchedRepo.pushed_at).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    if (days >= 180) {
      flags.push({ text: `Last commit to "${raw.oldestUntouchedRepo.name}" was ${days} days ago` });
    }
  }

  const suspiciousRepo = ownRepos.find((r) =>
    SUSPICIOUS_REPO_NAMES.includes(r.name.toLowerCase())
  );
  if (suspiciousRepo) {
    flags.push({ text: `Repository called \`${suspiciousRepo.name}\`` });
  }

  const duplicateCount = findDuplicateNameGroups(ownRepos);
  if (duplicateCount >= 2) {
    flags.push({ text: `${duplicateCount} repositories have almost identical names` });
  }

  if (profile.metrics.readmeConfidence < 30) {
    flags.push({ text: '"Documentation is in my head."' });
  }

  if (languages.length >= 6) {
    flags.push({ text: "You have commitment issues with programming languages." });
  }

  if (raw.repoCount > 30) {
    flags.push({ text: "You start projects faster than you finish them." });
  }

  if (raw.veryStaleRepoCount > 0) {
    flags.push({
      text: "Your abandoned projects have children older than some JavaScript frameworks.",
    });
  }

  if (profile.metrics.productionAnxiety > 75) {
    flags.push({ text: "No tests detected. Production knows." });
  }

  if (raw.forkedRepoCount > raw.ownRepoCount && raw.ownRepoCount > 0) {
    flags.push({ text: "You fork more than you build." });
  }

  const levelIndex = Math.min(RED_FLAG_LEVELS.length - 1, Math.floor(flags.length / 2));
  const level = RED_FLAG_LEVELS[flags.length === 0 ? 0 : levelIndex];

  return { flags, level };
}
