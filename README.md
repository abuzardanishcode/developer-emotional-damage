# DEVIL — Developer Emotional Damage Dashboard™

> Enter a GitHub username. Find out how badly you've been doing.

DEVIL fetches a public GitHub profile, runs it through a deterministic roast
engine, and produces a shareable "developer emotional damage report" —
health score, totally-unscientific dependency metrics, a tech personality,
achievements, and a screenshot-ready report card.

No accounts, no OAuth, no database. Everything is computed on request and
forgotten.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS**
- **framer-motion** style micro-interactions (CSS-driven, no runtime cost)
- **html-to-image** for client-side report card export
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

## Project structure

```
app/
  page.tsx                     landing page
  analyze/[username]/page.tsx  loader + full dashboard
  analyze/page.tsx             bare "who are we roasting" input
  leaderboard/page.tsx         fictional demo rankings
  about/page.tsx                FAQ
  api/github/[username]/       server-side GitHub fetch + analysis endpoint
  opengraph-image.tsx          dynamic OG image (next/og)

components/                    UI building blocks (dashboard, cards, share)
lib/
  github.ts                    GitHub REST client, typed errors, rate limiting
  scoring.ts                   deterministic seeded metrics engine
  roast-engine.ts              status/roast/achievement selection
  report-generator.ts          assembles the final analysis payload

data/
  roasts.ts, achievements.ts, statuses.ts, personalities.ts, leaderboard.ts
```

## How the humor is generated

Every "damage" metric (AI Dependency, Coffee Dependency, Production Anxiety,
etc.) is **deterministically derived** from real public GitHub data — repo
count, language spread, push/event activity, stars, followers, account age —
combined with a seeded PRNG keyed to the username. Same username in, same
result out, every time. These are explicitly labeled
**DEVIL'S TOTALLY SCIENTIFIC ESTIMATION™** because GitHub obviously doesn't
expose real "coffee dependency" data — nobody's does.

Roasts, statuses, and achievements are pulled from data files (`data/`) and
filled with the user's own stats — never anything personal, always about
patterns in public repo data.

## Error handling

- Invalid usernames are rejected client- and server-side before any GitHub
  call.
- 404s, GitHub rate limiting, and network failures each get a distinct,
  in-character error screen (see `app/api/github/[username]/route.ts`).
- `admin`, `root`, `test`, and `developer` get a bonus easter-egg banner.
- Konami code (`↑ ↑ ↓ ↓ ← → ← → B A`) works anywhere on the site.

## License

Personal/portfolio project. Not affiliated with GitHub.
