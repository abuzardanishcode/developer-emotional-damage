# DEVIL — Developer Emotional Damage Dashboard™

> Enter a GitHub username. Find out how badly you've been doing.

DEVIL fetches a public GitHub profile once, runs it through a deterministic
roast engine, and turns it into a whole suite of shareable "developer
emotional damage" content — health score, dependency metrics, tech
personality, red flags, a dating profile, a project graveyard, and
head-to-head battles between two GitHub users.

No accounts, no OAuth, no database. Everything is computed on request and
forgotten.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS**
- Canvas 2D for every shareable card export (see "Why canvas" below)
- GitHub REST API (unauthenticated by default)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Optional: raise the GitHub rate limit

Unauthenticated requests are capped at 60/hour per IP, which is easy to hit
during development. Copy `.env.example` to `.env.local` and add a classic
GitHub token with **no scopes** (it only ever reads public data):

```bash
cp .env.example .env.local
```

## Features

- **Landing → Analyze** — GitHub username in, full dashboard out, with a
  fake-terminal loading sequence.
- **Developer Health, dependency metrics, tech personality, achievements,
  report card** — the original core dashboard.
- **Project Graveyard** — repos categorized by how long they've been dead,
  each with a generated cause of death.
- **Commit Personality** — parses recent public commit messages (from
  already-fetched push events, no extra API calls) into a personality (Fix
  Specialist, WIP Warrior, Final-Final Developer, …) and a sanity score.
- **Relationship With GitHub** — a status + timeline derived from account
  activity and staleness.
- **GitHub Age, Framework Commitment, Production Survival Test** — more
  derived-metric features, each clearly labeled as a joke estimate.
- **AI Dependency Test** — a genuinely interactive quiz (not GitHub data).
- **Red Flags** and **Dating Profile** — dedicated shareable cards, also
  embedded as dashboard sections.
- **Battle Mode** (`/battle`) — compare two GitHub profiles head-to-head
  across 12 metrics, with a winner, a contrast roast, and a shareable battle
  card.
- **One-liner, Daily Roast, Roast Me Again, Devil XP/Level** — smaller viral
  hooks scattered through the dashboard.
- Konami code, reserved-username easter eggs, quiet/loud profile banners.

## Project structure

```
app/
  page.tsx                        landing page
  analyze/[username]/page.tsx     loader + full dashboard (all sections)
  analyze/page.tsx                bare "who are we roasting" input
  battle/page.tsx                 two-username battle input
  battle/[matchup]/page.tsx       battle result (username-vs-username)
  red-flags/[username]/page.tsx   standalone red flag report
  dating/[username]/page.tsx      standalone dating profile
  graveyard/[username]/page.tsx   standalone project graveyard
  leaderboard/page.tsx            fictional demo rankings
  about/page.tsx                  FAQ
  api/github/[username]/          server-side GitHub fetch + full analysis
  api/battle/[matchup]/           fetches both profiles in parallel, compares
  opengraph-image.tsx             dynamic OG image (next/og)

components/                       UI building blocks — one per feature section

lib/
  github.ts                       GitHub REST client, typed errors, rate limiting
  scoring.ts                      deterministic seeded metrics engine
  roast-engine.ts                 status/roast/achievement selection
  report-generator.ts             single source of truth: computes every
                                   derived field once per profile fetch
  graveyard.ts, commit-analysis.ts, relationship.ts, developer-age.ts,
  production-score.ts, framework-analysis.ts, red-flags.ts,
  dating-profile.ts, one-liner.ts, xp.ts, battle.ts
                                   one calculator module per feature, all
                                   operating on the already-fetched profile
  prng.ts                         shared deterministic hash/seed utilities
  canvas-kit.ts                   shared Canvas 2D drawing primitives
  canvas-report.ts, canvas-cards.ts
                                   per-card renderers built on canvas-kit

data/                             pure content — roasts, achievements,
                                   statuses, personalities, and every new
                                   feature's copy bank, kept separate from
                                   the logic that selects from it
```

## Why every shareable card is drawn on canvas

The original report card export went through `html-to-image` (DOM → SVG
`foreignObject` → canvas). That pipeline reproducibly rendered content
squashed into roughly the left half of the exported frame — independent of
page position, `aspect-ratio`, flexbox, or DPI (all tested and ruled out
individually). Every export (report card, red flags, dating profile,
graveyard, battle) is instead drawn directly with the Canvas 2D API via
`lib/canvas-kit.ts`, which sidesteps DOM/SVG serialization entirely.

## Performance: one fetch, many features

`lib/report-generator.ts#generateAnalysis` calls `fetchGithubProfile` once
(user + repos + public events) and derives every feature — including commit
personality, which reads commit messages straight out of the already-fetched
push events — from that single bundle. Battle mode calls it twice (once per
username) in parallel, never more.

## How the humor is generated

Every "damage" metric (AI Dependency, Coffee Dependency, Production Anxiety,
Developer Age, Production Survival, Framework Commitment, etc.) is
**deterministically derived** from real public GitHub data combined with a
seeded PRNG keyed to the username (`lib/prng.ts`). Same username in, same
result out, every time. These are explicitly labeled **DEVIL ESTIMATE™** or
**DEVIL'S TOTALLY SCIENTIFIC ESTIMATION™** because GitHub obviously doesn't
expose real "coffee dependency" or "developer age" data — nobody's does.
Real GitHub facts (repo count, stars, followers, languages) are always shown
under their own "What We Found" label, never blended with the jokes.

Roasts, statuses, achievements, red flags, dating lines, and battle roasts
are all pulled from data files (`data/`) and filled with the user's own
stats — never anything personal, always about patterns in public repo data.

## Error handling

- Invalid usernames are rejected client- and server-side before any GitHub
  call.
- 404s, GitHub rate limiting, and network failures each get a distinct,
  in-character error screen (see `app/api/github/[username]/route.ts` and
  `app/api/battle/[matchup]/route.ts`).
- `admin`, `root`, `test`, and `developer` get a bonus easter-egg banner.
- Konami code (`↑ ↑ ↓ ↓ ← → ← → B A`) works anywhere on the site.

## License

Personal/portfolio project. Not affiliated with GitHub.
