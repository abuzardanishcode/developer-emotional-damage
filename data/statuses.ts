export interface StatusEntry {
  id: string;
  emoji: string;
  text: string;
  band: "critical" | "low" | "mid" | "high" | "elite";
}

// band is chosen by developerHealth score:
// critical: 0-35   low: 36-55   mid: 56-72   high: 73-88   elite: 89-100
export const STATUSES: StatusEntry[] = [
  {
    id: "farmer",
    emoji: "💀",
    text: "ONE MORE BUG AND I'M BECOMING A FARMER.",
    band: "critical",
  },
  {
    id: "production-suggestion",
    emoji: "💀",
    text: "PRODUCTION IS CURRENTLY A SUGGESTION.",
    band: "critical",
  },
  {
    id: "restart-server",
    emoji: "😭",
    text: "HAVE YOU TRIED RESTARTING THE SERVER?",
    band: "critical",
  },
  {
    id: "emotional-support",
    emoji: "🚨",
    text: "THIS CODEBASE NEEDS EMOTIONAL SUPPORT.",
    band: "critical",
  },
  {
    id: "witness-protection",
    emoji: "🫥",
    text: "MY GIT BLAME IS IN WITNESS PROTECTION.",
    band: "low",
  },
  {
    id: "spiritually-debugging",
    emoji: "🧠",
    text: "TECHNICALLY EMPLOYED. SPIRITUALLY DEBUGGING.",
    band: "low",
  },
  {
    id: "coffee-runtime",
    emoji: "☕",
    text: "COFFEE IS NOW A RUNTIME DEPENDENCY.",
    band: "low",
  },
  {
    id: "friday-deploy",
    emoji: "🫡",
    text: "DEPLOYED ON FRIDAY. FEARLESS.",
    band: "mid",
  },
  {
    id: "works-dont-touch",
    emoji: "🗿",
    text: "IT WORKS. DON'T TOUCH IT.",
    band: "mid",
  },
  {
    id: "stackoverflow-tab",
    emoji: "📎",
    text: "KEEPS 47 STACK OVERFLOW TABS OPEN AT ALL TIMES.",
    band: "mid",
  },
  {
    id: "green-squares",
    emoji: "🌱",
    text: "CHASING GREEN SQUARES LIKE THEY PAY RENT.",
    band: "high",
  },
  {
    id: "confident-ish",
    emoji: "🧘",
    text: "SUSPICIOUSLY CALM ABOUT THE NEXT DEPLOY.",
    band: "high",
  },
  {
    id: "main-character",
    emoji: "⭐",
    text: "MAIN CHARACTER OF THE CHANGELOG.",
    band: "elite",
  },
  {
    id: "unbothered",
    emoji: "😎",
    text: "SHIPS CODE. TOUCHES GRASS. UNBOTHERED.",
    band: "elite",
  },
];

export function bandForScore(
  score: number
): StatusEntry["band"] {
  if (score <= 35) return "critical";
  if (score <= 55) return "low";
  if (score <= 72) return "mid";
  if (score <= 88) return "high";
  return "elite";
}
