export interface AchievementEntry {
  id: string;
  emoji: string;
  title: string;
  description: string;
}

// Matching logic lives in lib/roast-engine.ts (keyed by id). This file is pure copy.
export const ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: "digital-archaeologist",
    emoji: "🪦",
    title: "DIGITAL ARCHAEOLOGIST",
    description: "You haven't touched this repository since 2022.",
  },
  {
    id: "necromancer",
    emoji: "🧟",
    title: "NECROMANCER",
    description: "You revived a project everyone thought was dead.",
  },
  {
    id: "commit-factory",
    emoji: "🏭",
    title: "COMMIT FACTORY",
    description: "You commit more than you sleep.",
  },
  {
    id: "it-works",
    emoji: "🗿",
    title: "IT WORKS",
    description: "You haven't touched production in 30 days. Legend.",
  },
  {
    id: "friday-deployer",
    emoji: "💀",
    title: "FRIDAY DEPLOYER",
    description: "You apparently enjoy danger.",
  },
  {
    id: "ai-favorite-customer",
    emoji: "🤖",
    title: "AI'S FAVORITE CUSTOMER",
    description: "Your workflow heavily resembles AI-assisted development.",
  },
  {
    id: "node-modules-survivor",
    emoji: "📦",
    title: "NODE_MODULES SURVIVOR",
    description: "You have experienced dependency hell and lived.",
  },
  {
    id: "framework-tourist",
    emoji: "🧳",
    title: "FRAMEWORK TOURIST",
    description: "You've visited more frameworks than most people visit countries.",
  },
  {
    id: "lone-wolf",
    emoji: "🐺",
    title: "LONE WOLF",
    description: "One language. No distractions. No mercy.",
  },
  {
    id: "certified-influencer",
    emoji: "⭐",
    title: "CERTIFIED MAIN CHARACTER",
    description: "Your stars and followers are getting suspicious.",
  },
  {
    id: "ghost-protocol",
    emoji: "👻",
    title: "GHOST PROTOCOL",
    description: "GitHub isn't sure you still exist.",
  },
  {
    id: "repo-hoarder",
    emoji: "📚",
    title: "REPOSITORY HOARDER",
    description: "You have enough repos to start a museum.",
  },
];
