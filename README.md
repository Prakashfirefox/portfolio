# Prakash Selvam — Portfolio

Personal portfolio site. Single page with Home, Experience, Projects and Contact sections, built on the
[Dark Minimal](https://github.com/Gothsec/Portfolio) theme (MIT).

## Stack

- Astro 7, static output (every section is plain HTML at build time)
- React 19 islands for the skills accordion and the letter-glitch canvas
- Tailwind CSS 4 through `@tailwindcss/vite`
- TypeScript 6
- `simple-icons` for tech logos, rendered as inline SVG at build time
- `@astrojs/sitemap` for `sitemap-index.xml`

Requires Node.js 22.23 or newer.

## Commands

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check + static build into dist/
npm run preview   # serve dist/
```

## Editing content

All resume content (profile, skills, experience, projects) is in `src/data/profile.ts`. The components
only render it.

| What | Where |
| --- | --- |
| GitHub / LinkedIn links | `github` and `linkedin` in `src/data/profile.ts` (empty hides the icon) |
| Contact form | set `FORMSPREE_ID` in `src/components/contact.astro`; while empty, the form opens a pre-filled email |
| Site URL (canonical, Open Graph, sitemap, robots.txt) | `SITE_URL` env var at build time, see `.env.example` |
| Social share image | `public/og-image.png` (1200×630) |
| Colors | CSS variables in `src/styles/global.css` |

## SEO

- Static HTML with one `<h1>` and an `<h2>` per section
- Title, description, canonical, Open Graph and Twitter card tags in `src/layouts/Layout.astro`
- `Person` JSON-LD built from `profile.ts`
- `sitemap-index.xml`, `robots.txt` (generated from `SITE_URL`) and `llms.txt`
- Collapsed responsibilities use `<details>`, so the full text is in the HTML

## Deploying

Any static host works (Vercel, Netlify, Cloudflare Pages, GitHub Pages). Build command `npm run build`,
output directory `dist`, and set `SITE_URL` to the final domain.

## Credits

Theme by [Andres Hernandez](https://github.com/Gothsec), distributed by [ThemeWagon](https://themewagon.com).
The footer credit is required by the theme's MIT license.
