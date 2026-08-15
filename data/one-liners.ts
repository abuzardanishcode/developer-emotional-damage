export interface OneLinerTemplate {
  id: string;
  template: string;
  when: (ctx: OneLinerContext) => boolean;
}

export interface OneLinerContext {
  repoCount: number;
  finishedCount: number;
  staleCount: number;
  langCount: number;
  daysSinceCommit: number;
  activeCount: number;
}

export const ONE_LINERS: OneLinerTemplate[] = [
  {
    id: "started-finished",
    template:
      "You started {repoCount} projects, finished {finishedCount}, and somehow still call yourself a full-stack developer.",
    when: (c) => c.repoCount >= 15,
  },
  {
    id: "langs-active",
    template:
      "You have {langCount} frameworks, {activeCount} active projects and absolutely no idea what you're doing next.",
    when: (c) => c.langCount >= 4,
  },
  {
    id: "commit-vs-document",
    template: "You commit like a machine but document like a mysterious organization.",
    when: () => true,
  },
  {
    id: "side-projects-evidence",
    template: "Your GitHub is 70% side projects and 30% evidence.",
    when: (c) => c.staleCount >= 3,
  },
  {
    id: "seek-closure",
    template:
      "You have more unfinished projects than completed ones. Respectfully, seek closure.",
    when: (c) => c.staleCount > c.finishedCount,
  },
  {
    id: "days-since",
    template:
      'You haven\'t committed in {daysSinceCommit} days but somehow you\'re still "working on it."',
    when: (c) => c.daysSinceCommit >= 60,
  },
  {
    id: "repos-abandoned",
    template: "{repoCount} repositories. {staleCount} abandoned. Zero regrets, allegedly.",
    when: (c) => c.repoCount >= 8 && c.staleCount >= 2,
  },
  {
    id: "commitment-issues",
    template:
      "You've got {langCount} languages under your belt and commitment issues with all of them.",
    when: (c) => c.langCount >= 5,
  },
  {
    id: "crime-scene",
    template: "Your commit history is a crime scene. Your README is the only witness.",
    when: () => true,
  },
  {
    id: "built-vs-used-to",
    template:
      "You built {finishedCount} things that work and {staleCount} things that used to.",
    when: (c) => c.staleCount >= 1,
  },
  {
    id: "small-but-mighty",
    template:
      "{repoCount} repositories, all active, all suspicious. Nobody is this organized.",
    when: (c) => c.repoCount > 0 && c.staleCount === 0,
  },
  {
    id: "quiet-github",
    template: "Your GitHub is so quiet, {repoCount} repositories are basically rumors.",
    when: (c) => c.activeCount === 0 && c.repoCount > 0,
  },
];
