import type { GithubProfileBundle, GithubRepo } from "./github";

// ---------- deterministic PRNG ----------

export function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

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

function clamp(n: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(n)));
}

const DAY_MS = 1000 * 60 * 60 * 24;

export type PersonalityKey =
  | "CODE_MONK"
  | "FRAMEWORK_COLLECTOR"
  | "COMMIT_MACHINE"
  | "GITHUB_GHOST"
  | "SIDE_PROJECT_ADDICT"
  | "PRODUCTION_WARRIOR"
  | "STACK_OVERFLOW_SURVIVOR"
  | "AI_ASSISTED_ARCHITECT"
  | "REFACTOR_LATER_DEVELOPER";

export interface LanguageStat {
  language: string;
  count: number;
  percent: number;
}

export interface DeveloperMetrics {
  developerHealth: number;
  aiDependency: number;
  stackOverflowDependency: number;
  coffeeDependency: number;
  productionAnxiety: number;
  githubActivity: number;
  projectHoarding: number;
  mainCharacterEnergy: number;
  commitAnxiety: number;
  productionConfidence: number;
  refactorLater: number;
  readmeConfidence: number;
  tutorialDependency: number;
  sideProjectGraveyard: number;
}

export interface RawStats {
  repoCount: number;
  ownRepoCount: number;
  forkedRepoCount: number;
  totalStars: number;
  totalForks: number;
  followers: number;
  following: number;
  accountAgeYears: number;
  languageCount: number;
  staleRepoCount: number;
  veryStaleRepoCount: number;
  reposUpdatedLast7: number;
  reposUpdatedLast30: number;
  recentPushEvents: number;
  nightOwlRatio: number;
  fridayPushRatio: number;
  archivedCount: number;
  mostActiveRepo: GithubRepo | null;
  oldestUntouchedRepo: GithubRepo | null;
}

export interface DeveloperProfile {
  seed: number;
  metrics: DeveloperMetrics;
  raw: RawStats;
  languages: LanguageStat[];
  personality: PersonalityKey;
  grade: string;
}

function daysSince(dateStr: string, now: number): number {
  return (now - new Date(dateStr).getTime()) / DAY_MS;
}

export function computeDeveloperProfile(
  bundle: GithubProfileBundle
): DeveloperProfile {
  const { user, repos, events } = bundle;
  const now = Date.now();
  const seed = hashString(`${user.login}:${user.id}`);
  const rng = mulberry32(seed);
  const jitter = (range: number) => (rng() - 0.5) * range;

  const ownRepos = repos.filter((r) => !r.fork);
  const forkedRepos = repos.filter((r) => r.fork);

  const totalStars = ownRepos.reduce((s, r) => s + r.stargazers_count, 0);
  const totalForks = ownRepos.reduce((s, r) => s + r.forks_count, 0);

  const staleRepos = ownRepos.filter(
    (r) => daysSince(r.pushed_at, now) > 180
  );
  const veryStaleRepos = ownRepos.filter(
    (r) => daysSince(r.pushed_at, now) > 365
  );
  const reposUpdatedLast7 = ownRepos.filter(
    (r) => daysSince(r.pushed_at, now) <= 7
  );
  const reposUpdatedLast30 = ownRepos.filter(
    (r) => daysSince(r.pushed_at, now) <= 30
  );
  const archivedRepos = ownRepos.filter((r) => r.archived);

  const languageTally = new Map<string, number>();
  for (const r of ownRepos) {
    if (!r.language) continue;
    languageTally.set(r.language, (languageTally.get(r.language) ?? 0) + 1);
  }
  const languages: LanguageStat[] = Array.from(languageTally.entries())
    .map(([language, count]) => ({ language, count, percent: 0 }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);
  const maxLangCount = languages[0]?.count ?? 1;
  for (const l of languages) {
    l.percent = clamp((l.count / maxLangCount) * 100, 8, 100);
  }

  const pushEvents = events.filter((e) => e.type === "PushEvent");
  const nightPush = pushEvents.filter((e) => {
    const h = new Date(e.created_at).getUTCHours();
    return h >= 22 || h < 5;
  });
  const nightOwlRatio =
    pushEvents.length > 0 ? nightPush.length / pushEvents.length : rng() * 0.3;

  const fridayPush = pushEvents.filter(
    (e) => new Date(e.created_at).getUTCDay() === 5
  );
  const fridayPushRatio =
    pushEvents.length > 0 ? fridayPush.length / pushEvents.length : rng() * 0.2;

  const accountAgeYears = Math.max(
    0.01,
    daysSince(user.created_at, now) / 365
  );

  const staleRatio = ownRepos.length
    ? staleRepos.length / ownRepos.length
    : rng() * 0.5;

  const recentCreatedRatio =
    ownRepos.length > 0
      ? ownRepos.filter((r) => daysSince(r.created_at, now) <= 365).length /
        ownRepos.length
      : 0;

  const descRatio =
    ownRepos.length > 0
      ? ownRepos.filter((r) => (r.description ?? "").trim().length > 0)
          .length / ownRepos.length
      : rng() * 0.4;

  const mostActiveRepo =
    [...ownRepos].sort(
      (a, b) =>
        new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
    )[0] ?? null;

  const oldestUntouchedRepo =
    [...ownRepos].sort(
      (a, b) =>
        new Date(a.pushed_at).getTime() - new Date(b.pushed_at).getTime()
    )[0] ?? null;

  // ---------- core metrics ----------

  const githubActivity = clamp(
    pushEvents.length * 2.2 + reposUpdatedLast30.length * 6 + jitter(8) + 4
  );

  const aiDependency = clamp(
    35 +
      recentCreatedRatio * 45 +
      (languages.length <= 1 ? 10 : 0) +
      jitter(14)
  );

  const stackOverflowDependency = clamp(
    28 + (100 - githubActivity) * 0.3 + accountAgeYears * 2.2 + jitter(14)
  );

  const coffeeDependency = clamp(
    38 + nightOwlRatio * 55 + reposUpdatedLast7.length * 4 + jitter(12)
  );

  const productionAnxiety = clamp(
    28 +
      reposUpdatedLast7.length * 9 +
      (pushEvents.length > 40 ? 18 : pushEvents.length * 0.3) +
      staleRatio * 22 +
      jitter(10)
  );

  const projectHoarding = clamp(
    user.public_repos * 1.6 + staleRepos.length * 4 + jitter(10)
  );

  const mainCharacterEnergy = clamp(
    12 +
      user.followers * 0.6 +
      totalStars * 0.9 -
      user.following * 0.12 +
      jitter(10)
  );

  const commitAnxiety = clamp(
    reposUpdatedLast7.length * 11 + nightOwlRatio * 55 + jitter(12) + 8
  );

  const refactorLater = clamp(
    staleRatio * 65 + ownRepos.length * 0.8 + jitter(12)
  );

  const productionConfidence = clamp(100 - productionAnxiety * 0.9 + jitter(8));

  const readmeConfidence = clamp(descRatio * 90 + jitter(12) + 5);

  const tutorialDependency = clamp(
    58 - languages.length * 5 - Math.min(ownRepos.length, 20) * 0.8 + jitter(16)
  );

  const sideProjectGraveyard = clamp(staleRatio * 100 + jitter(8));

  const negativeAvg =
    (aiDependency +
      stackOverflowDependency +
      coffeeDependency +
      productionAnxiety +
      refactorLater +
      tutorialDependency) /
    6;
  const positiveAvg =
    (githubActivity + mainCharacterEnergy + readmeConfidence + productionConfidence) /
    4;

  const developerHealth = clamp(
    positiveAvg * 0.55 + (100 - negativeAvg) * 0.45 + jitter(4)
  );

  const metrics: DeveloperMetrics = {
    developerHealth,
    aiDependency,
    stackOverflowDependency,
    coffeeDependency,
    productionAnxiety,
    githubActivity,
    projectHoarding,
    mainCharacterEnergy,
    commitAnxiety,
    productionConfidence,
    refactorLater,
    readmeConfidence,
    tutorialDependency,
    sideProjectGraveyard,
  };

  // ---------- personality ----------

  const personalityScores: Record<PersonalityKey, number> = {
    CODE_MONK: (100 - languages.length * 10) + githubActivity * 0.3,
    FRAMEWORK_COLLECTOR: languages.length * 15,
    COMMIT_MACHINE: githubActivity * 1.2,
    GITHUB_GHOST: (100 - githubActivity) * 1.2,
    SIDE_PROJECT_ADDICT: user.public_repos * 1.5 + staleRatio * 40,
    PRODUCTION_WARRIOR: reposUpdatedLast7.length * 15 + productionAnxiety * 0.5,
    STACK_OVERFLOW_SURVIVOR: stackOverflowDependency * 1.1,
    AI_ASSISTED_ARCHITECT: aiDependency * 1.1,
    REFACTOR_LATER_DEVELOPER: refactorLater * 1.1,
  };

  let personality: PersonalityKey = "CODE_MONK";
  let bestScore = -Infinity;
  (Object.keys(personalityScores) as PersonalityKey[]).forEach((key) => {
    const tieBreak = mulberry32(hashString(`${seed}:${key}`))() * 6;
    const score = personalityScores[key] + tieBreak;
    if (score > bestScore) {
      bestScore = score;
      personality = key;
    }
  });

  const grade = scoreToGrade(developerHealth);

  const raw: RawStats = {
    repoCount: user.public_repos,
    ownRepoCount: ownRepos.length,
    forkedRepoCount: forkedRepos.length,
    totalStars,
    totalForks,
    followers: user.followers,
    following: user.following,
    accountAgeYears,
    languageCount: languages.length,
    staleRepoCount: staleRepos.length,
    veryStaleRepoCount: veryStaleRepos.length,
    reposUpdatedLast7: reposUpdatedLast7.length,
    reposUpdatedLast30: reposUpdatedLast30.length,
    recentPushEvents: pushEvents.length,
    nightOwlRatio,
    fridayPushRatio,
    archivedCount: archivedRepos.length,
    mostActiveRepo,
    oldestUntouchedRepo,
  };

  return { seed, metrics, raw, languages, personality, grade };
}

export function scoreToGrade(score: number): string {
  if (score >= 90) return "A+";
  if (score >= 82) return "A";
  if (score >= 74) return "B+";
  if (score >= 65) return "B";
  if (score >= 56) return "C+";
  if (score >= 47) return "C";
  if (score >= 36) return "D";
  return "F";
}
