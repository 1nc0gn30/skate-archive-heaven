# Skate Archive Heaven

Client-side skateboarding history archive built with React 19, TypeScript, and Vite cataloguing skaters, brands, videos, and games.

## What It Does

- **Historical Catalogue**: Indexes 120 skaters (`1980s–2020s`) with era, style, signature trick, bio, and local SVG cards; 20 skate brands (`1970s–2010s`); 20 classic skate videos (`1987–2018`) with clickable skater cross-links; and 16 skateboarding video games (`1999–2022`) with local box-art assets.
- **Interactive History Timeline**: Displays 20 chronological milestones (`1960s–2020s`) filterable by decade, category, and full-text query with links into archive records.
- **Skate History Trivia Quiz**: Provides 16 multi-era questions with historical explanations, streak tracking, era decks, shuffle mode, and `localStorage` persistence.
- **Watchlist & Offline Export**: Bookmarks skaters, brands, videos, or games in `localStorage` and exports filtered views, watchlists, or the full archive to `.json` or `.md` with zero backend dependencies.

## Tech Stack & Structure

- **Framework**: React 19, TypeScript 5.8, Vite 6
- **Styling & UI**: Tailwind CSS 4 (`@tailwindcss/vite`, `@tailwindcss/typography`), Motion 12, Lucide React
- **Testing & Hosting**: `tsx` test runner, Netlify SPA config (`netlify.toml`, `public/_redirects`)

| Path | Purpose |
| --- | --- |
| `index.html` | Application HTML entrypoint |
| `src/data.ts` | Skaters, brands, videos, games, and signature trick data |
| `src/data-history.ts` | 1960s–2020s timeline milestones and 16-question trivia bank |
| `src/lib/archive.ts` | Full-text search, decade/style filters, JSON/Markdown exporters, `localStorage` helpers |
| `src/components/TimelineView.tsx` | Interactive timeline UI view |
| `public/images/` | Local box-art (`games/`) and skater vector portraits (`skaters/`) |
| `netlify.toml` | Production build (`dist`) and SPA security header configuration |

## Quickstart

```bash
git clone https://github.com/1nc0gn30/skate-archive-heaven.git
cd skate-archive-heaven
npm install

# Start local Vite dev server on port 3000
npm run dev

# Type-check and run tests
npm run lint
npm test

# Build and preview production bundle
npm run build
npm run preview
```

---

Engineered by Neal Frazier Tech ([@1nc0gn30](https://github.com/1nc0gn30)) • [NullAI Platform](https://nullai.tech)
