import type { DeveloperProfile } from "./scoring";
import { seededPick, seededRng } from "./prng";

export interface ProductionCheck {
  label: string;
  result: string;
  ok: boolean;
}

export interface ProductionSurvivalResult {
  score: number;
  verdict: string;
  emoji: string;
  checklist: ProductionCheck[];
}

function verdictFor(score: number): { verdict: string; emoji: string } {
  if (score >= 90) return { verdict: "You may actually know what you're doing.", emoji: "🗿" };
  if (score >= 70) return { verdict: "Probably survivable.", emoji: "🫡" };
  if (score >= 50) return { verdict: "Production is taking a risk.", emoji: "😬" };
  if (score >= 30) return { verdict: "Please don't deploy Friday.", emoji: "💀" };
  return { verdict: "STEP AWAY FROM THE DEPLOY BUTTON.", emoji: "🚨" };
}

const TEST_RESULTS = ["Suspicious", "Technically present", "Allegedly exists", "Vibes only"];
const DOC_RESULTS_GOOD = ["Found a real README", "Documentation exists. Barely."];
const DOC_RESULTS_BAD = ["Found one README", "README says 'coming soon'", "Documentation is in your head"];
const CI_RESULTS_GOOD = ["Someone remembered GitHub Actions", "A pipeline was detected"];
const CI_RESULTS_BAD = ["No pipeline found", "CI/CD is a myth here"];
const ACTIVITY_RESULTS_GOOD = ["Developer is alive", "Recent activity confirmed"];
const ACTIVITY_RESULTS_BAD = ["Developer status: unclear", "Last seen a while ago"];

export function computeProductionSurvival(profile: DeveloperProfile): ProductionSurvivalResult {
  const { metrics, raw, seed } = profile;
  const jitterRng = seededRng(seed, "production");
  const jitter = (jitterRng() - 0.5) * 8;

  const score = Math.max(
    2,
    Math.min(
      98,
      Math.round(
        metrics.productionConfidence * 0.55 +
          metrics.readmeConfidence * 0.25 +
          metrics.githubActivity * 0.15 +
          jitter
      )
    )
  );

  const { verdict, emoji } = verdictFor(score);
  const readmeOk = metrics.readmeConfidence >= 45;
  const ciOk = metrics.githubActivity >= 40 && raw.repoCount >= 5;
  const activityOk = raw.recentPushEvents > 3 || raw.reposUpdatedLast30 > 0;

  const checklist: ProductionCheck[] = [
    {
      label: "Checking tests...",
      result: seededPick(TEST_RESULTS, seed, "chk-tests"),
      ok: true,
    },
    {
      label: "Checking documentation...",
      result: readmeOk
        ? seededPick(DOC_RESULTS_GOOD, seed, "chk-doc")
        : seededPick(DOC_RESULTS_BAD, seed, "chk-doc"),
      ok: readmeOk,
    },
    {
      label: "Checking CI/CD...",
      result: ciOk
        ? seededPick(CI_RESULTS_GOOD, seed, "chk-ci")
        : seededPick(CI_RESULTS_BAD, seed, "chk-ci"),
      ok: ciOk,
    },
    {
      label: "Checking recent commits...",
      result: activityOk
        ? seededPick(ACTIVITY_RESULTS_GOOD, seed, "chk-activity")
        : seededPick(ACTIVITY_RESULTS_BAD, seed, "chk-activity"),
      ok: activityOk,
    },
  ];

  return { score, verdict, emoji, checklist };
}
