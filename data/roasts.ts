// Roast bank. Pure data — {placeholders} are filled in by lib/roast-engine.ts.
// Never genuinely mean. Always playful, always about the code, never the person.

export const ROASTS = {
  low_activity: [
    "Your GitHub is so quiet we thought it was archived.",
    "Your commit graph is basically a desert with a light drizzle.",
    "GitHub sent a welfare check. You're fine, just... idle.",
    "The tumbleweeds in your contribution graph have their own contribution graph.",
  ],
  high_activity: [
    "{pushCount} pushes in 90 days. Please touch grass.",
    "Your commit history reads like a cry for help written in green squares.",
    "At this pace GitHub should start paying rent to your keyboard.",
    "You commit more than most people breathe. Impressive. Concerning.",
  ],
  many_repositories: [
    "{repoCount} repositories. A collection, or a cry for help — we don't judge.",
    "{repoCount} repos and counting. You're not hoarding, you're 'exploring options.'",
    "You have more repositories than most people have finished thoughts.",
  ],
  few_repositories: [
    "Only {repoCount} repos. Minimalist, or just getting started — either way, respect.",
    "{repoCount} repositories. Quality over quantity, or you just haven't committed to committing.",
  ],
  high_stars: [
    "{stars} stars. Someone out there actually likes your code. Suspicious.",
    "{stars} stars. Main character energy confirmed.",
  ],
  low_stars: [
    "{stars} stars. Your code is a hidden gem. Emphasis on hidden.",
    "{stars} stars. Even your own alt account hasn't starred it.",
  ],
  many_languages: [
    "You know {languages}. Translation: you refuse to commit to one career path.",
    "{langCount} languages detected. Are you a developer or a UN interpreter?",
    "You've written more languages than you've finished projects in any single one.",
  ],
  single_language: [
    "{topLanguagePercent}% {topLanguage}. Congratulations, you have officially become a `node_modules` survivor.",
    "You write {topLanguage} the way monks write scripture. Devoted. Unbothered. Slightly worrying.",
    "100% {topLanguage}, 0% regrets. Probably.",
  ],
  old_projects: [
    "You have repos older than some junior devs' careers.",
    "Your oldest repo has seen more Node.js breaking changes than most bootcamps.",
  ],
  abandoned_projects: [
    "{staleCount} repositories haven't been touched since your New Year's resolution era.",
    "{staleCount} projects sitting in digital hospice. It's okay. Let them go.",
    "You have a graveyard of {staleCount} 'I'll finish this later' projects. Later says hi.",
  ],
  high_followers: [
    "{followers} followers. People are watching. No pressure.",
    "{followers} followers actually opted in to see your commit anxiety live.",
  ],
  low_followers: [
    "{followers} followers. Small but loyal cult. We respect it.",
    "{followers} followers. You code for the art, not the applause.",
  ],
};

export type RoastCategory = keyof typeof ROASTS;
