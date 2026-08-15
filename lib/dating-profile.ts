import type { DeveloperProfile } from "./scoring";
import type { RelationshipResult } from "./relationship";
import { seededInt, seededPick } from "./prng";
import {
  BIGGEST_TURN_OFF,
  GREEN_FLAG_LINES,
  LOOKING_FOR,
  LOVE_LANGUAGE,
} from "@/data/dating-lines";

export interface DatingProfileResult {
  role: string;
  lookingFor: string;
  greenFlags: string[];
  redFlags: string[];
  loveLanguage: string;
  biggestTurnOff: string;
  relationshipStatusLine: string;
}

export function computeDatingProfile(
  profile: DeveloperProfile,
  relationship: RelationshipResult
): DatingProfileResult {
  const { raw, metrics, languages, seed } = profile;

  const role =
    languages.length >= 3
      ? "FULL-STACK DEVELOPER"
      : languages.length === 1
        ? `${languages[0].language.toUpperCase()} DEVELOPER`
        : "SOFTWARE DEVELOPER";

  const greenFlags: string[] = [GREEN_FLAG_LINES.usesGit];
  if (raw.recentPushEvents > 8) greenFlags.push(GREEN_FLAG_LINES.activity);
  if (raw.ownRepoCount - raw.staleRepoCount > 2)
    greenFlags.push(GREEN_FLAG_LINES.hasProjects);
  if (metrics.readmeConfidence > 50) greenFlags.push(GREEN_FLAG_LINES.documented);
  if (raw.followers > 20) greenFlags.push(GREEN_FLAG_LINES.followers);
  if (raw.totalStars > 10) greenFlags.push(GREEN_FLAG_LINES.stars);

  const redFlags: string[] = [];
  if (raw.staleRepoCount > 0) redFlags.push(`${raw.staleRepoCount} unfinished projects`);
  if (metrics.refactorLater > 55) redFlags.push('"I\'ll refactor later"');
  redFlags.push(`${seededInt(23, 91, seed, "tabs")} browser tabs, allegedly`);
  if (metrics.productionAnxiety > 70) redFlags.push("Deploys with questionable confidence");
  if (redFlags.length < 3) redFlags.push(seededPick(BIGGEST_TURN_OFF, seed, "extra-flag"));

  return {
    role,
    lookingFor: seededPick(LOOKING_FOR, seed, "looking-for"),
    greenFlags: greenFlags.slice(0, 4),
    redFlags: redFlags.slice(0, 4),
    loveLanguage: seededPick(LOVE_LANGUAGE, seed, "love-language"),
    biggestTurnOff: seededPick(BIGGEST_TURN_OFF, seed, "turn-off"),
    relationshipStatusLine: relationship.line,
  };
}
