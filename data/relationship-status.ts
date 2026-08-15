export interface RelationshipStatusEntry {
  emoji: string;
  title: string;
  lines: string[];
}

export type RelationshipBand =
  | "healthy"
  | "complicated"
  | "needs_talk"
  | "ghosted"
  | "ended";

export const RELATIONSHIP_STATUS: Record<RelationshipBand, RelationshipStatusEntry> = {
  healthy: {
    emoji: "💚",
    title: "HEALTHY RELATIONSHIP",
    lines: [
      "You actually commit regularly. This is suspiciously healthy.",
      "Consistent, communicative, low-drama. GitHub couldn't ask for more.",
    ],
  },
  complicated: {
    emoji: "💛",
    title: "IT'S COMPLICATED",
    lines: [
      "You disappear for weeks and then return at 2 AM.",
      "On-again, off-again. Mostly off, if we're being honest.",
    ],
  },
  needs_talk: {
    emoji: "🧡",
    title: "WE NEED TO TALK",
    lines: [
      "You keep saying you'll push more often.",
      "GitHub has stopped believing your commit messages.",
    ],
  },
  ghosted: {
    emoji: "💔",
    title: "GITHUB GHOSTED YOU",
    lines: [
      "Your last meaningful commit was a geological event ago.",
      "GitHub sent a few notifications. You did not respond.",
    ],
  },
  ended: {
    emoji: "🪦",
    title: "RELATIONSHIP ENDED",
    lines: [
      "GitHub remembers you. You apparently don't remember GitHub.",
      "It's not GitHub. It's also probably you.",
    ],
  },
};
