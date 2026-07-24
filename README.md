<!-- xonettn -->
<div align="center">

# 🎮 Skate Archive Heaven

A production-focused React + Vite archive of legendary skateboarders, brands, videos, and games.


![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Netlify](https://img.shields.io/badge/Netlify-00C7B7?logo=netlify&logoColor=white)

![Deploy](https://img.shields.io/badge/Deployed-Netlify-00C7B7?logo=netlify&logoColor=white)

</div>

---

## 💻 Local development

1. Install dependencies:
   `npm install`
2. Run the dev server:
   `npm run dev`
3. Type-check:
   `npm run lint`
4. Build for production:
   `npm run build`

## 🚀 Deploy (Netlify)

This repository includes `netlify.toml` and SPA redirects.

- Build command: `npm run build`
- Publish directory: `dist`
- Redirect rule: `/* -> /index.html` (status `200`)

## 🔍 Production SEO checklist

Before launch, confirm the final production domain is correct in these files:

- `index.html` canonical and social URL tags
- `public/robots.txt` sitemap URL
- `public/sitemap.xml` `<loc>` entries

## 📝 Notes

- The app is client-side only and does not require server secrets.
- Avoid exposing credentials in frontend bundles.

---

<div align="center">

**[xonettn]** · Built by [Neal Frazier](https://github.com/1nc0gn30) · [@AshAmplifies](https://twitter.com/AshAmplifies)

</div>
