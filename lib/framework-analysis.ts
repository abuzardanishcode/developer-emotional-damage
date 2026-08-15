import type { DeveloperProfile, LanguageStat } from "./scoring";

export type FrameworkPersonalityKey =
  | "ONE_STACK_MONK"
  | "FRAMEWORK_COLLECTOR"
  | "JAVASCRIPT_NOMAD"
  | "FULL_STACK_CONFUSED"
  | "POLYGLOT_MENACE"
  | "SHINY_OBJECT_DEVELOPER";

export const FRAMEWORK_PERSONALITIES: Record<
  FrameworkPersonalityKey,
  { title: string; line: string }
> = {
  ONE_STACK_MONK: {
    title: "ONE-STACK MONK",
    line: "You picked a stack once and never looked back. Respect, or a warning sign.",
  },
  FRAMEWORK_COLLECTOR: {
    title: "FRAMEWORK COLLECTOR",
    line: "You don't learn frameworks. You collect them.",
  },
  JAVASCRIPT_NOMAD: {
    title: "JAVASCRIPT NOMAD",
    line: "You've wandered the entire JS ecosystem looking for a home. Still looking.",
  },
  FULL_STACK_CONFUSED: {
    title: "FULL-STACK CONFUSED",
    line: "You can build anything. You're just not sure what you're building right now.",
  },
  POLYGLOT_MENACE: {
    title: "POLYGLOT MENACE",
    line: "Nobody knows what language your next commit will be in. Including you.",
  },
  SHINY_OBJECT_DEVELOPER: {
    title: "SHINY-OBJECT DEVELOPER",
    line: "Every new repo is a new favorite language. This one is real this time.",
  },
};

export interface FrameworkCommitmentResult {
  commitmentScore: number;
  personality: FrameworkPersonalityKey;
  title: string;
  line: string;
  stack: LanguageStat[];
}

export function computeFrameworkCommitment(
  profile: DeveloperProfile
): FrameworkCommitmentResult {
  const { languages } = profile;

  if (languages.length === 0) {
    return {
      commitmentScore: 0,
      personality: "ONE_STACK_MONK",
      title: FRAMEWORK_PERSONALITIES.ONE_STACK_MONK.title,
      line: "No detectable languages. A blank canvas, or a very quiet GitHub.",
      stack: [],
    };
  }

  const totalCount = languages.reduce((s, l) => s + l.count, 0);
  const topShare = (languages[0].count / totalCount) * 100;
  const commitmentScore = Math.max(
    4,
    Math.min(100, Math.round(topShare - (languages.length - 1) * 5))
  );

  const topLang = languages[0].language;
  const isJsFamily = topLang === "JavaScript" || topLang === "TypeScript";

  let personality: FrameworkPersonalityKey;
  if (languages.length <= 1) {
    personality = "ONE_STACK_MONK";
  } else if (languages.length >= 7) {
    personality = "POLYGLOT_MENACE";
  } else if (languages.length >= 5) {
    personality = "SHINY_OBJECT_DEVELOPER";
  } else if (topShare < 30) {
    personality = "FRAMEWORK_COLLECTOR";
  } else if (isJsFamily) {
    personality = "JAVASCRIPT_NOMAD";
  } else {
    personality = "FULL_STACK_CONFUSED";
  }

  const entry = FRAMEWORK_PERSONALITIES[personality];

  return {
    commitmentScore,
    personality,
    title: entry.title,
    line: entry.line,
    stack: languages.slice(0, 6),
  };
}
