import type { DeveloperProfile } from "./scoring";

export const XP_LEVELS: { level: number; title: string }[] = [
  { level: 1, title: "INTERN ENERGY" },
  { level: 5, title: "CODE APPRENTICE" },
  { level: 10, title: "BUG HUNTER" },
  { level: 20, title: "STACK OVERFLOW WARRIOR" },
  { level: 30, title: "PRODUCTION SURVIVOR" },
  { level: 40, title: "DEPLOYMENT WIZARD" },
  { level: 50, title: "LEGACY NECROMANCER" },
  { level: 75, title: "CODE WAR VETERAN" },
  { level: 100, title: "FINAL BOSS" },
];

export interface XpResult {
  level: number;
  title: string;
  progressPercent: number; // progress toward next named tier, 0-100
  nextTitle: string | null;
}

function titleForLevel(level: number): { title: string; next: string | null } {
  let current = XP_LEVELS[0];
  let nextIdx = 1;
  for (let i = 0; i < XP_LEVELS.length; i++) {
    if (XP_LEVELS[i].level <= level) {
      current = XP_LEVELS[i];
      nextIdx = i + 1;
    }
  }
  const next = nextIdx < XP_LEVELS.length ? XP_LEVELS[nextIdx] : null;
  return { title: current.title, next: next?.title ?? null };
}

export function computeXp(profile: DeveloperProfile): XpResult {
  const { metrics, raw } = profile;

  const powerScore =
    metrics.developerHealth * 0.3 +
    metrics.githubActivity * 0.25 +
    (Math.min(raw.totalStars, 200) / 200) * 20 +
    (Math.min(raw.repoCount, 50) / 50) * 15 +
    (Math.min(raw.followers, 500) / 500) * 10;

  const level = Math.max(1, Math.min(100, Math.round(powerScore)));
  const { title, next } = titleForLevel(level);

  const currentTierIndex = XP_LEVELS.findIndex((t) => t.title === title);
  const currentTierLevel = XP_LEVELS[currentTierIndex].level;
  const nextTierLevel =
    currentTierIndex + 1 < XP_LEVELS.length
      ? XP_LEVELS[currentTierIndex + 1].level
      : 100;
  const span = Math.max(1, nextTierLevel - currentTierLevel);
  const progressPercent = Math.max(
    0,
    Math.min(100, Math.round(((level - currentTierLevel) / span) * 100))
  );

  return { level, title, progressPercent, nextTitle: next };
}
