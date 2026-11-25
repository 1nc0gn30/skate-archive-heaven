# Skate Archive Heaven

Open-access cultural and educational skateboarding archive built with React 19, TypeScript, Vite, and Tailwind CSS. Runs 100% client-side with zero paywalls, zero logins, and zero backend dependencies.

- **Live URL**: https://skate-archive-heaven.nealfrazier.tech/
- **Repository**: https://github.com/1nc0gn30/skate-archive-heaven

## What It Includes

- **120 Historical Skaters** (`1980s–2020s`) with era, style, signature trick, bio, notable video links, and verified local portrait/SVG cards.
- **20 Iconic Skate Brands** (`1970s–2010s`) across Decks, Hardware, Media, and Footwear with founders and history notes.
- **20 Classic Skate Videos** (`1987–2018`) with directors, featured skaters (clickable cross-links to skater records), historical context, and YouTube archive searches.
- **16 Skateboarding Video Games** (`1999–2022`) with local box-art assets and platform notes.
- **Interactive Skateboarding History Timeline (`1960s–2020s`)**: 20 chronological milestones filterable by decade, category, and full-text query with direct links into archive records.
- **Skate History Trivia Quiz**: 16 multi-era questions with immediate historical explanations, streak tracking, era decks, shuffle mode, and `localStorage` persistence.
- **Saved Watchlist & Offline Export**: Bookmark any skater, brand, video, or game in `localStorage` and download the filtered view, saved watchlist, or full archive as `.json` or `.md`.

## Commands

```bash
npm install        # Install dependencies
npm run dev        # Start local Vite dev server on :3000
npm run lint       # Run TypeScript strict type-check (tsc --noEmit)
npm test           # Run unit + SEO/asset guardrail test suite (tsx --test)
npm run build      # Produce production bundle in dist/
npm run preview    # Preview built dist/ bundle locally
```

## Architecture

- `src/data.ts` — Skaters, brands, videos, games, soundtrack metadata, and signature trick helpers.
- `src/data-history.ts` — 1960s–2020s timeline milestones and 16-question trivia bank.
- `src/lib/archive.ts` — Full-text search, decade/style filtering, JSON/Markdown exporters, and safe `localStorage` helpers.
- `src/components/TimelineView.tsx` — Interactive chronological timeline UI.
- `src/components/TriviaView.tsx` — Interactive trivia knowledge check with persistent stats.
- `tests/archive.test.ts` & `tests/guardrail.test.ts` — Automated unit tests and production SEO/AEO/asset/accessibility checks.

## Attribution & Voluntary Support

Engineered by [Neal Frazier Tech (@1nc0gn30)](https://github.com/1nc0gn30/skate-archive-heaven) • [NullAI Platform](https://nullai.tech).

- Optional support: [Buy Us a Coffee (Stripe)](https://buy.stripe.com/3cIfZg27PdKo2D64Ocfw40X)
- Solana tip address: `GG2eQbVh8ut1BK6j1A2tz7pSySdLpD38BgyEhGcxdXoK`
