import type { CommitSample } from "./github";
import { seededPick, seededRng } from "./prng";
import {
  COMMIT_PERSONALITIES,
  SANITY_COMMENTS,
  type CommitPersonalityKey,
} from "@/data/commit-roasts";

export interface CommitBreakdown {
  fix: number;
  update: number;
  refactor: number;
  feature: number;
  other: number;
}

export interface CommitAnalysis {
  totalAnalyzed: number;
  breakdown: CommitBreakdown; // percentages, sums to ~100
  breakdownPercent: CommitBreakdown; // alias kept for clarity at call sites
  fixPercent: number;
  wipPercent: number;
  finalCount: number;
  personality: CommitPersonalityKey;
  personalityTitle: string;
  personalityLine: string;
  sanityScore: number;
  sanityComment: string;
}

const FIX_RE = /\b(fix|fixed|fixes|bug|hotfix|patch)\b/i;
const WIP_RE = /\b(wip|todo|temp|asdf|xxx|placeholder)\b/i;
const TEST_RE = /\b(test|testing)\b/i;
const FINAL_RE = /\bfinal([-_ ]?final)*\b/i;
const REFACTOR_RE = /\b(refactor|cleanup|clean[- ]?up|reorgani[sz]e)\b/i;
const UPDATE_RE = /\b(update|updates|updated|changes?|misc)\b/i;
const FEATURE_RE = /\b(add|added|adds|feat|feature|implement|new)\b/i;
const INITIAL_RE = /\binitial commit\b/i;

export function analyzeCommits(
  samples: CommitSample[],
  seed: number
): CommitAnalysis {
  const total = samples.length;

  if (total === 0) {
    // No public push events in range — fall back to seeded flavor so the
    // section still has personality instead of going blank.
    const rng = seededRng(seed, "commit-fallback");
    return {
      totalAnalyzed: 0,
      breakdown: { fix: 0, update: 0, refactor: 0, feature: 0, other: 0 },
      breakdownPercent: { fix: 0, update: 0, refactor: 0, feature: 0, other: 0 },
      fixPercent: 0,
      wipPercent: 0,
      finalCount: 0,
      personality: "COMMIT_GHOST",
      personalityTitle: COMMIT_PERSONALITIES.COMMIT_GHOST.title,
      personalityLine: seededPick(COMMIT_PERSONALITIES.COMMIT_GHOST.lines, seed, "cp-line"),
      sanityScore: Math.round(20 + rng() * 20),
      sanityComment: seededPick(SANITY_COMMENTS, seed, "sanity"),
    };
  }

  let fix = 0,
    wip = 0,
    test = 0,
    finalCount = 0,
    refactor = 0,
    update = 0,
    feature = 0,
    initial = 0,
    other = 0,
    totalLength = 0;

  for (const { message } of samples) {
    const msg = message.trim();
    totalLength += msg.length;

    if (FINAL_RE.test(msg)) finalCount++;

    if (INITIAL_RE.test(msg)) initial++;
    else if (FIX_RE.test(msg)) fix++;
    else if (WIP_RE.test(msg)) wip++;
    else if (TEST_RE.test(msg)) test++;
    else if (REFACTOR_RE.test(msg)) refactor++;
    else if (FEATURE_RE.test(msg)) feature++;
    else if (UPDATE_RE.test(msg)) update++;
    else other++;

    if (FINAL_RE.test(msg) && !FIX_RE.test(msg)) {
      // "final" commits are usually otherwise-uncategorized; don't double count
    }
  }

  const junk = wip + test + initial;
  const pct = (n: number) => Math.round((n / total) * 100);

  const breakdown: CommitBreakdown = {
    fix: pct(fix),
    update: pct(update),
    refactor: pct(refactor),
    feature: pct(feature),
    other: pct(other + junk),
  };

  const fixPercent = pct(fix);
  const wipPercent = pct(wip);
  const avgLength = totalLength / total;

  let personality: CommitPersonalityKey;
  if (finalCount >= 2) {
    personality = "FINAL_FINAL_DEVELOPER";
  } else if (fixPercent >= 45) {
    personality = "FIX_SPECIALIST";
  } else if (wipPercent >= 25) {
    personality = "WIP_WARRIOR";
  } else if (avgLength >= 28 && fixPercent + wipPercent + pct(test) <= 20) {
    personality = "THE_PROFESSIONAL";
  } else {
    personality = "CRISIS_COMMITTER";
  }

  const sanityRaw =
    62 -
    fixPercent * 0.35 -
    wipPercent * 0.6 -
    pct(test) * 0.4 +
    breakdown.feature * 0.3 +
    breakdown.refactor * 0.25 +
    (avgLength >= 25 ? 12 : 0) -
    (finalCount >= 2 ? 10 : 0);
  const sanityScore = Math.max(2, Math.min(98, Math.round(sanityRaw)));

  const entry = COMMIT_PERSONALITIES[personality];

  return {
    totalAnalyzed: total,
    breakdown,
    breakdownPercent: breakdown,
    fixPercent,
    wipPercent,
    finalCount,
    personality,
    personalityTitle: entry.title,
    personalityLine: seededPick(entry.lines, seed, "cp-line"),
    sanityScore,
    sanityComment: seededPick(SANITY_COMMENTS, seed, "sanity"),
  };
}
