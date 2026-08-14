export interface LeaderboardEntry {
  username: string;
  personality: string;
  grade: string;
  developerHealth: number;
  topStat: string;
  topStatValue: number;
  color: string;
}

// Fictional demo data. No real GitHub accounts are represented here.
export const DEMO_LEADERBOARD: LeaderboardEntry[] = [
  {
    username: "null_pointer_king",
    personality: "THE PRODUCTION WARRIOR",
    grade: "F",
    developerHealth: 12,
    topStat: "Production Anxiety",
    topStatValue: 99,
    color: "#ff4d4d",
  },
  {
    username: "yeetcommit",
    personality: "THE COMMIT MACHINE",
    grade: "D",
    developerHealth: 21,
    topStat: "Commit Anxiety",
    topStatValue: 96,
    color: "#ffb84d",
  },
  {
    username: "asyncawaitwait",
    personality: "THE STACK OVERFLOW SURVIVOR",
    grade: "D",
    developerHealth: 27,
    topStat: "Stack Overflow Dependency",
    topStatValue: 94,
    color: "#4da3ff",
  },
  {
    username: "reactconfused",
    personality: "THE FRAMEWORK COLLECTOR",
    grade: "C",
    developerHealth: 34,
    topStat: "Tutorial Dependency",
    topStatValue: 91,
    color: "#39ff88",
  },
  {
    username: "phpforever_dev",
    personality: "THE CODE MONK",
    grade: "C+",
    developerHealth: 41,
    topStat: "AI Dependency",
    topStatValue: 88,
    color: "#c084fc",
  },
  {
    username: "ctrl_z_enjoyer",
    personality: "THE \"I'LL REFACTOR LATER\" DEVELOPER",
    grade: "C+",
    developerHealth: 46,
    topStat: "Side Project Graveyard",
    topStatValue: 85,
    color: "#f97316",
  },
  {
    username: "the_ghost_repo",
    personality: "THE GITHUB GHOST",
    grade: "B",
    developerHealth: 58,
    topStat: "Project Hoarding",
    topStatValue: 79,
    color: "#8a8a8a",
  },
  {
    username: "sudo_make_coffee",
    personality: "THE AI-ASSISTED ARCHITECT",
    grade: "B+",
    developerHealth: 67,
    topStat: "Coffee Dependency",
    topStatValue: 93,
    color: "#39ff88",
  },
  {
    username: "grass_toucher_42",
    personality: "THE SIDE-PROJECT ADDICT",
    grade: "A",
    developerHealth: 84,
    topStat: "Main Character Energy",
    topStatValue: 71,
    color: "#39ff88",
  },
  {
    username: "unbothered_dev",
    personality: "THE CODE MONK",
    grade: "A+",
    developerHealth: 93,
    topStat: "Production Confidence",
    topStatValue: 90,
    color: "#39ff88",
  },
];
