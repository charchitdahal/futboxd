# FutBoxd

A high-contrast, FotMob-inspired football companion built with Next.js (App Router), TypeScript, Tailwind v4, shadcn/ui, and TanStack Query. FutBoxd now pulls daily fixtures from TheSportsDB (basic tier) and hydrates deep match details (events, lineups, stats) via the API-Football endpoint on RapidAPI, with server-side caching to stay inside both quotas.


## Stack

- Next.js 15 App Router + TypeScript
- Tailwind CSS v4 + shadcn/ui components + Lucide icons
- TanStack Query for client caching / SWR-style data hydration
- TheSportsDB + RapidAPI (API-Football) wrappers with automatic fallback fixtures for local development
- Next/Image optimization for remote team badges

## Getting Started

```bash
npm install
cp .env.example .env.local   # add THESPORTSDB_API_KEY + RAPIDAPI_* values
npm run dev
```

The local dev server runs on [http://localhost:3000](http://localhost:3000).

### Environment variables

| Name | Description |
| ---- | ----------- |
| `THESPORTSDB_API_KEY` | TheSportsDB key used for the primary fixtures feed under `/api/matches`. Leave blank during development to use bundled sample data. |
| `RAPIDAPI_KEY` | RapidAPI key scoped to `api-football-v1.p.rapidapi.com`, powering the match-detail route (`/api/matches/[id]`). |
| `RAPIDAPI_HOST` | Optional override for the RapidAPI host (defaults to `api-football-v1.p.rapidapi.com`). |

## Architecture

- `/app/api/matches` calls TheSportsDB (date-filtered) on the server, applies `unstable_cache`, and falls back to curated sample fixtures when the key is missing.
- `/app/api/matches/[id]` calls RapidAPI's API-Football endpoint for deep match data (events, lineups, stats) and falls back to the cached fixtures when the RapidAPI key is missing.
- `QueryProvider` wraps the app to enable TanStack Query; client screens use SWR-friendly caching for match feeds.
- `DateStrip`, `FollowingToggle`, and `BottomNav` mirror the FotMob UX with a strict dark palette (#000 background / #1a1a1a cards).
- The match detail route (`/match/[id]`) renders the scoreboard, secondary tabs (Facts, Commentary, Lineup, Table, Stats), and a center-aligned timeline with icons for goals, cards, subs, and VAR events.

## Deployment

1. Push to the connected GitHub repository (main branch).
2. Vercel is configured to build on every push; make sure the `APIFOOTBALL_API_KEY` env var is set in the Vercel project settings before the first deployment.
3. Production artifacts are automatically optimized (Next/Image, React Server Components, SWC minification).

## Scripts

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Start dev server with live reload |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the compiled app |
| `npm run lint` | Run ESLint |

## Next Steps

- Wire News / Following / Leagues routes to live data sources
- Add persistent auth & personalized favorites
- Expand match-detail tabs (live commentary feed, lineup visualiser, table overlays)
