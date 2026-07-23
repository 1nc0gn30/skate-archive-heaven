# skate-archive-heaven

A comprehensive archive of historical skaters, iconic brands, and legendary skate videos.

## Overview
A comprehensive archive of historical skaters, iconic brands, and legendary skate videos.

## Tech Stack
- React
- Vite
- Express
- Netlify (deployed)

## Project Structure
```
skate-archive-heaven/
  - public
  - src
  (212 files total)
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation
```bash
git clone https://github.com/1nc0gn30/skate-archive-heaven.git
cd skate-archive-heaven
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Available Scripts
  npm run dev - vite --port=3000 --host=0.0.0.0
  npm run build - vite build
  npm run preview - vite preview
  npm run clean - rm -rf dist
  npm run lint - tsc --noEmit

## Original README
<details>
<summary>Click to expand original README</summary>

# Skate Archive Heaven

A production-focused React + Vite archive of legendary skateboarders, brands, videos, and games.

## Local development

1. Install dependencies:
   `npm install`
2. Run the dev server:
   `npm run dev`
3. Type-check:
   `npm run lint`
4. Build for production:
   `npm run build`

## Deploy (Netlify)

This repository includes `netlify.toml` and SPA redirects.

- Build command: `npm run build`
- Publish directory: `dist`
- Redirect rule: `/* -> /index.html` (status `200`)

## Production SEO checklist

Before launch, confirm the final production domain is correct in these files:

- `index.html` canonical and social URL tags
- `public/robots.txt` sitemap URL
- `public/sitemap.xml` `<loc>` entries

## Notes

- The app is client-side only and does not require server secrets.
- Avoid exposing credentials in frontend bundles.

</details>

## TODO / Roadmap
- [ ] Add unit tests
- [ ] Add LICENSE file
- [ ] Add Dockerfile for containerized deployment
- [ ] Consider adding Tailwind CSS
- [ ] Add CI/CD pipeline
- [ ] Add contribution guidelines (CONTRIBUTING.md)
- [ ] Improve error handling and edge cases
- [ ] Add environment variable documentation
- [ ] Update dependencies to latest versions
- [ ] Add code comments and inline documentation

## Deployment
This project is deployed on Netlify. See netlify.toml for configuration.

## Author
**Neal Frazier** - [@AshAmplifies](https://github.com/1nc0gn30)

## Links
- GitHub: https://github.com/1nc0gn30/skate-archive-heaven

---
*This README was enhanced as part of the neals-projects-2026 batch update.*
