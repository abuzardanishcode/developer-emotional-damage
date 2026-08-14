import { ROASTS, type RoastCategory } from "@/data/roasts";
import { ACHIEVEMENTS, type AchievementEntry } from "@/data/achievements";
import { STATUSES, bandForScore, type StatusEntry } from "@/data/statuses";
import { hashString } from "./scoring";
import type { DeveloperProfile } from "./scoring";

function mulberry32(seed: number) {
  let a = seed;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length) % arr.length];
}

function fill(template: string, ctx: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    key in ctx ? String(ctx[key]) : `{${key}}`
  );
}

function seededPick<T>(arr: T[], seed: number, salt: string): T {
  const rng = mulberry32(hashString(`${seed}:${salt}`));
  return pick(arr, rng);
}

export function selectStatus(profile: DeveloperProfile): StatusEntry {
  const band = bandForScore(profile.metrics.developerHealth);
  const candidates = STATUSES.filter((s) => s.band === band);
  return seededPick(candidates.length ? candidates : STATUSES, profile.seed, "status");
}

interface RoastContext {
  [key: string]: string | number;
  pushCount: number;
  repoCount: number;
  stars: number;
  languages: string;
  langCount: number;
  topLanguage: string;
  topLanguagePercent: number;
  staleCount: number;
  followers: number;
}

function buildContext(profile: DeveloperProfile): RoastContext {
  const { raw, languages } = profile;
  const totalLangCount = languages.reduce((s, l) => s + l.count, 0) || 1;
  const top = languages[0];
  const topThree = languages.slice(0, 3).map((l) => l.language);
  const languagesJoined =
    topThree.length <= 1
      ? topThree.join("")
      : topThree.length === 2
        ? topThree.join(" and ")
        : `${topThree.slice(0, -1).join(", ")} and ${topThree[topThree.length - 1]}`;

  return {
    pushCount: raw.recentPushEvents,
    repoCount: raw.repoCount,
    stars: raw.totalStars,
    languages: languagesJoined || "no languages GitHub can detect",
    langCount: languages.length,
    topLanguage: top?.language ?? "Markdown",
    topLanguagePercent: top ? Math.round((top.count / totalLangCount) * 100) : 0,
    staleCount: raw.staleRepoCount,
    followers: raw.followers,
  };
}

function applicableCategories(profile: DeveloperProfile): RoastCategory[] {
  const { raw, languages } = profile;
  const cats: RoastCategory[] = [];

  cats.push(raw.recentPushEvents >= 45 ? "high_activity" : "low_activity");
  cats.push(raw.repoCount >= 25 ? "many_repositories" : "few_repositories");
  cats.push(raw.totalStars >= 40 ? "high_stars" : "low_stars");
  cats.push(
    languages.length >= 5
      ? "many_languages"
      : languages.length <= 1
        ? "single_language"
        : "many_languages"
  );
  if (raw.staleRepoCount >= 2) cats.push("abandoned_projects");
  cats.push(raw.followers >= 150 ? "high_followers" : "low_followers");

  return cats;
}

export function selectRoasts(profile: DeveloperProfile, count = 4): string[] {
  const ctx = buildContext(profile);
  const cats = applicableCategories(profile);
  const rng = mulberry32(hashString(`${profile.seed}:roasts`));

  const shuffled = [...cats].sort(() => rng() - 0.5);
  const chosen = shuffled.slice(0, Math.min(count, shuffled.length));

  return chosen.map((cat) => {
    const template = seededPick(ROASTS[cat], profile.seed, `roast:${cat}`);
    return fill(template, ctx);
  });
}

export function selectTechStackRoast(profile: DeveloperProfile): string {
  const ctx = buildContext(profile);
  if (profile.languages.length <= 1) {
    return fill(seededPick(ROASTS.single_language, profile.seed, "stack"), ctx);
  }
  if (ctx.topLanguagePercent >= 65) {
    return fill(seededPick(ROASTS.single_language, profile.seed, "stack"), ctx);
  }
  return fill(seededPick(ROASTS.many_languages, profile.seed, "stack"), ctx);
}

export function selectAchievements(profile: DeveloperProfile): AchievementEntry[] {
  const { raw, metrics, languages } = profile;
  const find = (id: string) => ACHIEVEMENTS.find((a) => a.id === id)!;
  const matched: AchievementEntry[] = [];

  if (raw.veryStaleRepoCount > 0) matched.push(find("digital-archaeologist"));
  if (raw.reposUpdatedLast30 > 0 && raw.veryStaleRepoCount > 0)
    matched.push(find("necromancer"));
  if (raw.recentPushEvents > 60) matched.push(find("commit-factory"));
  if (raw.reposUpdatedLast30 === 0 && raw.repoCount > 0) matched.push(find("it-works"));
  if (raw.fridayPushRatio > 0.25) matched.push(find("friday-deployer"));
  if (metrics.aiDependency > 78) matched.push(find("ai-favorite-customer"));
  if (["JavaScript", "TypeScript"].includes(languages[0]?.language ?? ""))
    matched.push(find("node-modules-survivor"));
  if (languages.length >= 6) matched.push(find("framework-tourist"));
  if (languages.length === 1) matched.push(find("lone-wolf"));
  if (metrics.mainCharacterEnergy > 68) matched.push(find("certified-influencer"));
  if (metrics.githubActivity < 10) matched.push(find("ghost-protocol"));
  if (raw.repoCount > 40) matched.push(find("repo-hoarder"));

  const rng = mulberry32(hashString(`${profile.seed}:achievements`));
  const shuffled = matched.sort(() => rng() - 0.5);
  return shuffled.slice(0, 6);
}

const GRADE_COMMENTS: Record<string, string[]> = {
  "A+": [
    "Could survive production. Might even enjoy it. Suspicious.",
    "Certified unbothered. Recruiters fear this profile.",
  ],
  A: [
    "Could survive production. Recommended, even.",
    "Solid. Stable. Slightly terrifying in a good way.",
  ],
  "B+": [
    "Could probably survive production. Not recommended.",
    "Would survive a code review. Might not survive a retro.",
  ],
  B: [
    "Functional under supervision. Keep the coffee coming.",
    "Ships things. Occasionally on purpose.",
  ],
  "C+": [
    "Production is aware of your existence. It's nervous.",
    "Works on your machine. Machine's opinion pending.",
  ],
  C: [
    "Emotional damage: moderate. Codebase damage: also moderate.",
    "Held together by hope and a stale README.",
  ],
  D: [
    "Please deploy responsibly. Or at all.",
    "This is less a codebase and more a cry for help.",
  ],
  F: [
    "We regret to inform you: even the AI is concerned.",
    "Recommend immediate vacation. And a linter.",
  ],
};

export function selectGradeComment(profile: DeveloperProfile): string {
  const options = GRADE_COMMENTS[profile.grade] ?? GRADE_COMMENTS["C"];
  return seededPick(options, profile.seed, "grade-comment");
}
