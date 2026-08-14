import type { PersonalityKey } from "@/lib/scoring";

export interface PersonalityEntry {
  title: string;
  tagline: string;
  emoji: string;
}

export const PERSONALITIES: Record<PersonalityKey, PersonalityEntry> = {
  CODE_MONK: {
    title: "THE CODE MONK",
    tagline: "One language. Infinite patience. Zero social battery.",
    emoji: "🧘",
  },
  FRAMEWORK_COLLECTOR: {
    title: "THE FRAMEWORK COLLECTOR",
    tagline: "You don't learn frameworks. You collect them.",
    emoji: "🗃️",
  },
  COMMIT_MACHINE: {
    title: "THE COMMIT MACHINE",
    tagline: "Green squares are your love language.",
    emoji: "🏭",
  },
  GITHUB_GHOST: {
    title: "THE GITHUB GHOST",
    tagline: "You exist. Allegedly. The commit graph disagrees.",
    emoji: "👻",
  },
  SIDE_PROJECT_ADDICT: {
    title: "THE SIDE-PROJECT ADDICT",
    tagline: "37 repos. 2 finished. Infinite ambition.",
    emoji: "🧪",
  },
  PRODUCTION_WARRIOR: {
    title: "THE PRODUCTION WARRIOR",
    tagline: "You push to main and pray in the same commit.",
    emoji: "⚔️",
  },
  STACK_OVERFLOW_SURVIVOR: {
    title: "THE STACK OVERFLOW SURVIVOR",
    tagline: "You didn't write this code. You assembled it.",
    emoji: "🪖",
  },
  AI_ASSISTED_ARCHITECT: {
    title: "THE AI-ASSISTED ARCHITECT",
    tagline: "You design systems. The AI writes them. Ethical questions pending.",
    emoji: "🤖",
  },
  REFACTOR_LATER_DEVELOPER: {
    title: "THE \"I'LL REFACTOR LATER\" DEVELOPER",
    tagline: "\"Later\" has been in your backlog since 2021.",
    emoji: "🧱",
  },
};
