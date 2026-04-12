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
