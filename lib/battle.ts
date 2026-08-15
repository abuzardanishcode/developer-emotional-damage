import type { AnalysisResult } from "./report-generator";
import { seededPick } from "./prng";
import {
  WINNER_LINES,
  DRAW_LINES,
  CONTRAST_TEMPLATES_COUNT,
  CONTRAST_TEMPLATES_GENERIC,
} from "@/data/battle-roasts";

const COUNT_LIKE_KEYS = new Set(["repos", "stars", "followers", "forks", "languages"]);

export interface BattleRow {
  key: string;
  label: string;
  aValue: number;
  bValue: number;
  suffix: string;
  winner: "a" | "b" | "tie";
}

export interface BattleResult {
  a: { username: string; name: string | null; avatarUrl: string };
  b: { username: string; name: string | null; avatarUrl: string };
  rows: BattleRow[];
  aScore: number;
  bScore: number;
  winner: "a" | "b" | "draw";
  winnerLine: string;
  battleRoast: string;
}

function compareRow(
  key: string,
  label: string,
  aValue: number,
  bValue: number,
  suffix: string,
  higherIsBetter: boolean
): BattleRow {
  let winner: BattleRow["winner"] = "tie";
  if (aValue !== bValue) {
    const aWins = higherIsBetter ? aValue > bValue : aValue < bValue;
    winner = aWins ? "a" : "b";
  }
  return { key, label, aValue: Math.round(aValue), bValue: Math.round(bValue), suffix, winner };
}

export function computeBattle(a: AnalysisResult, b: AnalysisResult): BattleResult {
  const rows: BattleRow[] = [
    compareRow("health", "Developer Health", a.profile.metrics.developerHealth, b.profile.metrics.developerHealth, "%", true),
    compareRow("activity", "GitHub Activity", a.profile.metrics.githubActivity, b.profile.metrics.githubActivity, "%", true),
    compareRow("repos", "Repositories", a.stats.repositories, b.stats.repositories, "", true),
    compareRow("followers", "Followers", a.stats.followers, b.stats.followers, "", true),
    compareRow("stars", "Stars", a.stats.totalStars, b.stats.totalStars, "", true),
    compareRow("forks", "Forks", a.profile.raw.totalForks, b.profile.raw.totalForks, "", true),
    compareRow("languages", "Tech Stack Diversity", a.profile.languages.length, b.profile.languages.length, "", true),
    compareRow("survival", "Project Survival", a.graveyard.survivalRate, b.graveyard.survivalRate, "%", true),
    compareRow("production", "Production Survival", a.productionSurvival.score, b.productionSurvival.score, "%", true),
    compareRow("redflags", "Red Flags", a.redFlags.flags.length, b.redFlags.flags.length, "", false),
    compareRow("aiDependency", "AI Dependency", a.profile.metrics.aiDependency, b.profile.metrics.aiDependency, "%", false),
    compareRow("anxiety", "Production Anxiety", a.profile.metrics.productionAnxiety, b.profile.metrics.productionAnxiety, "%", false),
  ];

  const aScore = rows.filter((r) => r.winner === "a").length;
  const bScore = rows.filter((r) => r.winner === "b").length;
  const winner: BattleResult["winner"] = aScore === bScore ? "draw" : aScore > bScore ? "a" : "b";

  const seed = a.profile.seed ^ b.profile.seed;

  let winnerLine: string;
  let battleRoast: string;

  if (winner === "draw") {
    winnerLine = seededPick(DRAW_LINES, seed, "draw-line");
    battleRoast = `@${a.username} and @${b.username} are dead even. DEVIL refuses to break the tie.`;
  } else {
    const winnerResult = winner === "a" ? a : b;
    const loserResult = winner === "a" ? b : a;
    winnerLine = seededPick(WINNER_LINES, seed, "winner-line");

    // Find a row the loser actually won, for the "X has more Y, but Z wins" flavor.
    const loserWins = rows.filter((r) => r.winner !== winner && r.winner !== "tie");
    if (loserWins.length > 0) {
      const countLoserWins = loserWins.filter((r) => COUNT_LIKE_KEYS.has(r.key));
      const contrastRow = seededPick(
        countLoserWins.length > 0 ? countLoserWins : loserWins,
        seed,
        "contrast-row"
      );
      const templatePool =
        countLoserWins.length > 0
          ? [...CONTRAST_TEMPLATES_COUNT, ...CONTRAST_TEMPLATES_GENERIC]
          : CONTRAST_TEMPLATES_GENERIC;
      const template = seededPick(templatePool, seed, "contrast-template");
      battleRoast = template
        .replace("{loser}", loserResult.username)
        .replace("{winner}", winnerResult.username)
        .replace("{metric}", contrastRow.label.toLowerCase());
    } else {
      battleRoast = `@${winnerResult.username} wins across the board. @${loserResult.username} should probably touch grass.`;
    }
  }

  return {
    a: { username: a.username, name: a.name, avatarUrl: a.avatarUrl },
    b: { username: b.username, name: b.name, avatarUrl: b.avatarUrl },
    rows,
    aScore,
    bScore,
    winner,
    winnerLine,
    battleRoast,
  };
}
