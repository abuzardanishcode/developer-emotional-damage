export const WINNER_LINES: string[] = [
  "You won.",
  "Barely.",
  "The GitHub data has spoken.",
  "You have defeated your friend professionally.",
  "Congratulations. You're slightly less broken.",
  "Victory, of a deeply cursed kind.",
  "You win. Nobody tell your therapist.",
];

export const DRAW_LINES: string[] = [
  "Two developers. Zero winners.",
  "A tie. Somehow, everyone loses.",
  "DEVIL refuses to pick a side. Wise choice.",
  "Perfectly matched levels of chaos.",
];

// Only makes sense for count-like metrics (repos, stars, followers, forks) —
// "finishes some of them" implies a quantity of things to finish.
export const CONTRAST_TEMPLATES_COUNT: string[] = [
  "@{loser} has more {metric}. @{winner} actually finishes some of them.",
  "@{loser} out-{metric} @{winner}. DEVIL remains unimpressed.",
];

// Safe for any metric name.
export const CONTRAST_TEMPLATES_GENERIC: string[] = [
  "@{loser} leads in {metric}. @{winner} leads in everything that matters.",
  "@{loser} wins on {metric} alone. It was not enough.",
  "@{loser} takes {metric}. @{winner} takes the win.",
];
