import { extractCommitSamples, type GithubProfileBundle } from "./github";
import { computeDeveloperProfile, type DeveloperProfile } from "./scoring";
import {
  selectStatus,
  selectRoasts,
  selectTechStackRoast,
  selectAchievements,
  selectGradeComment,
} from "./roast-engine";
import { computeGraveyard, type GraveyardResult } from "./graveyard";
import { analyzeCommits, type CommitAnalysis } from "./commit-analysis";
import { computeRelationship, type RelationshipResult } from "./relationship";
import { computeDeveloperAge, type DeveloperAgeResult } from "./developer-age";
import {
  computeProductionSurvival,
  type ProductionSurvivalResult,
} from "./production-score";
import {
  computeFrameworkCommitment,
  type FrameworkCommitmentResult,
} from "./framework-analysis";
import { computeRedFlags, type RedFlagsResult } from "./red-flags";
import { computeDatingProfile, type DatingProfileResult } from "./dating-profile";
import { computeOneLiner } from "./one-liner";
import { computeXp, type XpResult } from "./xp";
import { PERSONALITIES } from "@/data/personalities";
import type { AchievementEntry } from "@/data/achievements";
import type { StatusEntry } from "@/data/statuses";

export interface SkillRow {
  label: string;
  score: number;
  tier: "🟢" | "🟡" | "🔴" | "💀";
}

export interface RidiculousStat {
  label: string;
  value: number;
}

export interface AnalysisResult {
  username: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  htmlUrl: string;
  fetchedAt: string;
  profile: DeveloperProfile;
  personality: { title: string; tagline: string; emoji: string };
  status: StatusEntry;
  roasts: string[];
  techStackRoast: string;
  achievements: AchievementEntry[];
  gradeComment: string;
  skills: SkillRow[];
  aiDependencyTier: "LOW" | "MEDIUM" | "HIGH" | "EXTREME";
  mostRidiculousStat: RidiculousStat;
  stats: {
    repositories: number;
    followers: number;
    following: number;
    totalStars: number;
    publicProjects: number;
  };
  // --- viral feature expansion ---
  graveyard: GraveyardResult;
  commitAnalysis: CommitAnalysis;
  relationship: RelationshipResult;
  developerAge: DeveloperAgeResult;
  productionSurvival: ProductionSurvivalResult;
  frameworkCommitment: FrameworkCommitmentResult;
  redFlags: RedFlagsResult;
  datingProfile: DatingProfileResult;
  oneLiner: string;
  xp: XpResult;
}

function tierFor(score: number): SkillRow["tier"] {
  if (score >= 75) return "🟢";
  if (score >= 50) return "🟡";
  if (score >= 25) return "🔴";
  return "💀";
}

function aiTier(score: number): AnalysisResult["aiDependencyTier"] {
  if (score >= 85) return "EXTREME";
  if (score >= 65) return "HIGH";
  if (score >= 40) return "MEDIUM";
  return "LOW";
}

const RIDICULOUS_LABELS: { key: keyof DeveloperProfile["metrics"]; label: string }[] = [
  { key: "aiDependency", label: "AI Dependency" },
  { key: "productionAnxiety", label: "Production Anxiety" },
  { key: "coffeeDependency", label: "Coffee Dependency" },
  { key: "stackOverflowDependency", label: "Stack Overflow Dependency" },
  { key: "mainCharacterEnergy", label: "Main Character Energy" },
  { key: "commitAnxiety", label: "Commit Anxiety" },
];

function pickMostRidiculous(profile: DeveloperProfile): RidiculousStat {
  let best = RIDICULOUS_LABELS[0];
  let bestValue = -Infinity;
  for (const entry of RIDICULOUS_LABELS) {
    const value = profile.metrics[entry.key];
    if (value > bestValue) {
      bestValue = value;
      best = entry;
    }
  }
  return { label: best.label, value: Math.round(bestValue) };
}

export function generateAnalysis(bundle: GithubProfileBundle): AnalysisResult {
  const profile = computeDeveloperProfile(bundle);
  const status = selectStatus(profile);
  const roasts = selectRoasts(profile);
  const techStackRoast = selectTechStackRoast(profile);
  const achievements = selectAchievements(profile);
  const gradeComment = selectGradeComment(profile);
  const personality = PERSONALITIES[profile.personality];

  const skills: SkillRow[] = [
    ...profile.languages.slice(0, 2).map((l) => ({
      label: l.language,
      score: l.percent,
      tier: tierFor(l.percent),
    })),
    {
      label: "Git",
      score: Math.round(profile.metrics.githubActivity * 0.6 + (100 - profile.metrics.commitAnxiety) * 0.4),
      tier: tierFor(profile.metrics.githubActivity * 0.6 + (100 - profile.metrics.commitAnxiety) * 0.4),
    },
    {
      label: "Testing",
      score: Math.round(100 - profile.metrics.tutorialDependency * 0.5 - profile.metrics.refactorLater * 0.3),
      tier: tierFor(100 - profile.metrics.tutorialDependency * 0.5 - profile.metrics.refactorLater * 0.3),
    },
    {
      label: "Documentation",
      score: Math.round(profile.metrics.readmeConfidence),
      tier: tierFor(profile.metrics.readmeConfidence),
    },
  ];

  // Everything below is derived from `bundle`/`profile`, already fetched
  // once above — no additional GitHub API calls for any of these.
  const graveyard = computeGraveyard(bundle.repos, profile.seed);
  const commitSamples = extractCommitSamples(bundle.events);
  const commitAnalysis = analyzeCommits(commitSamples, profile.seed);
  const relationship = computeRelationship(profile, bundle.user);
  const developerAge = computeDeveloperAge(profile);
  const productionSurvival = computeProductionSurvival(profile);
  const frameworkCommitment = computeFrameworkCommitment(profile);
  const redFlags = computeRedFlags(profile, bundle.repos);
  const datingProfile = computeDatingProfile(profile, relationship);
  const oneLiner = computeOneLiner(profile);
  const xp = computeXp(profile);

  return {
    username: bundle.user.login,
    name: bundle.user.name,
    avatarUrl: bundle.user.avatar_url,
    bio: bundle.user.bio,
    htmlUrl: bundle.user.html_url,
    fetchedAt: bundle.fetchedAt,
    profile,
    personality,
    status,
    roasts,
    techStackRoast,
    achievements,
    gradeComment,
    skills,
    aiDependencyTier: aiTier(profile.metrics.aiDependency),
    mostRidiculousStat: pickMostRidiculous(profile),
    stats: {
      repositories: profile.raw.repoCount,
      followers: profile.raw.followers,
      following: profile.raw.following,
      totalStars: profile.raw.totalStars,
      publicProjects: profile.raw.ownRepoCount,
    },
    graveyard,
    commitAnalysis,
    relationship,
    developerAge,
    productionSurvival,
    frameworkCommitment,
    redFlags,
    datingProfile,
    oneLiner,
    xp,
  };
}
