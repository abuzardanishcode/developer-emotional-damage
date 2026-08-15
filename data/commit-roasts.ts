export type CommitPersonalityKey =
  | "CRISIS_COMMITTER"
  | "THE_PROFESSIONAL"
  | "FIX_SPECIALIST"
  | "FINAL_FINAL_DEVELOPER"
  | "WIP_WARRIOR"
  | "COMMIT_GHOST";

export interface CommitPersonalityEntry {
  title: string;
  lines: string[];
}

export const COMMIT_PERSONALITIES: Record<CommitPersonalityKey, CommitPersonalityEntry> = {
  CRISIS_COMMITTER: {
    title: "THE CRISIS COMMITTER",
    lines: [
      "Your commit history reads like a man being chased.",
      "Every message sounds like it was typed mid-emergency.",
      "git log looks like a police scanner transcript.",
    ],
  },
  THE_PROFESSIONAL: {
    title: "THE PROFESSIONAL",
    lines: [
      "Every commit has a meaningful message. Suspicious behavior detected.",
      "Clean, descriptive, consistent. Who hurt you into being this organized?",
      "Your commit history could be used to train other developers. Literally.",
    ],
  },
  FIX_SPECIALIST: {
    title: 'THE "FIX" SPECIALIST',
    lines: [
      "You don't solve problems. You rename them.",
      "\"fix\", \"fix again\", \"actually fix\", \"fix for real this time\".",
      "Your changelog is just the five stages of grief, in commit form.",
    ],
  },
  FINAL_FINAL_DEVELOPER: {
    title: "THE FINAL-FINAL DEVELOPER",
    lines: [
      "final, final2, final-final, final-final-real. We need to talk.",
      "Nothing you ship is ever actually final, and deep down you know it.",
      "Your naming scheme is a cry for help disguised as version control.",
    ],
  },
  WIP_WARRIOR: {
    title: "THE WIP WARRIOR",
    lines: [
      "You commit unfinished thoughts and somehow call it version control.",
      "Half your history is just \"wip\" — a diary of things you meant to do.",
      "Your repo is less a project and more a scrapbook of good intentions.",
    ],
  },
  COMMIT_GHOST: {
    title: "THE COMMIT GHOST",
    lines: [
      "Your GitHub has seen less activity than your gym membership.",
      "We looked for recent commits. We found silence.",
      "Somewhere out there, a git blame is returning nothing but tumbleweeds.",
    ],
  },
};

export const SANITY_COMMENTS: string[] = [
  "Your commits are technically legal. Emotionally questionable.",
  "A jury of your peers would convict on vibes alone.",
  "Passes CI. Would not pass a psych evaluation.",
  "Every commit is a tiny confession.",
  "Version control, barely controlling anything.",
];
