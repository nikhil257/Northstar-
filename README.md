# Northstar

Website for Northstar, a venture firm backing early-stage founders in AI, infrastructure and deep tech.

## Stack

- Astro 5 (static output), Tailwind CSS 4
- Sanity CMS, with the Studio embedded in the site at `/studio`
- GSAP + ScrollTrigger and Lenis smooth scroll, as plain DOM scripts
- Fonts: Zodiak (headings) and Geist (body), self-hosted in `public/fonts/`

## Getting started

Requirements: Node 20+ and access to the Northstar Sanity project.

```bash
npm install
cp .env.example .env   # fill in the values below
npm run dev
```

Site: <http://localhost:4321>. Studio: <http://localhost:4321/studio> (log in with your Sanity account).

### Environment variables

**Root `.env`:**

| Variable | Required | Notes |
| --- | --- | --- |
| `PUBLIC_SANITY_PROJECT_ID` | yes | Without it the site renders the fallback content in `src/lib/` |
| `PUBLIC_SANITY_DATASET` | yes | `production` |
| `PUBLIC_SANITY_API_VERSION` | yes | e.g. `2026-05-22` |
| `PUBLIC_SANITY_STUDIO_URL` | production | Studio URL (`https://<domain>/studio`) |
| `PUBLIC_SITE_URL` | production | Canonical origin for SEO / Open Graph |
| `PUBLIC_CONTACT_FORM_ACTION` | for the contact form | Endpoint the form POSTs to (Formspree, Netlify Forms, your API) |
| `SANITY_API_TOKEN` | scripts only | Server-side token; never prefix it with `PUBLIC_` |

**`studio/.env`** (only for the Sanity CLI in `studio/`, e.g. typegen): `SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET`.

`PUBLIC_*` values are embedded in the client bundle. `.env` files are gitignored.

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Dev server on `localhost:4321` (Studio at `/studio`) |
| `npm run build` | Static build to `./dist/` |
| `npm run preview` | Preview the production build |
| `cd studio && npm run typegen` | Extract the schema and generate `studio/sanity.types.ts` |

## Pages

| Route | Content |
| --- | --- |
| `/` | Home |
| `/first-cheque` | Your First Cheque |
| `/news-and-insights` | News and Insights listing (Sanity) |
| `/news-and-insights/<slug>` | Article page (Sanity) |
| `/contact` | Contact |
| `/studio` | Sanity Studio |
| `/style-guide` | Internal design-system reference |

## Content (Sanity)

Edit at `/studio` under **News and Insights**: Page Settings, Articles (title, category, date, cover image, summary, body, "Is Featured Hero" toggle) and Categories (the filter tabs). Schemas live in `studio/schemaTypes/`; the Studio sidebar in `studio/structure/`; the site's queries in `src/lib/sanity/queries.ts`.

The site is static, so published changes appear after the next build. Add a Sanity webhook that calls the host's deploy hook to rebuild on publish.

Every address that opens the Studio (localhost ports, the live domain) must be in the Sanity project's CORS origins with credentials allowed.

## Styling

Design tokens and shared classes are in `src/styles/global.css`; the design system is documented in `STYLE-GUIDE.md` and rendered at `/style-guide`.

## Security notes

- **Contact form** posts to `PUBLIC_CONTACT_FORM_ACTION`. If unset, submit is blocked with a message. Use a provider with spam protection and rate limiting.
- **Headers:** `public/_headers` (Netlify / Cloudflare Pages) and `vercel.json` set `frame-ancestors 'self'`, `nosniff`, Referrer-Policy, Permissions-Policy and HSTS.
- The built site holds **no Sanity token**; only published content is fetched at build time.

## Deployment

Build and deploy `dist/` to any static host (Vercel, Netlify, Cloudflare Pages). The Studio is part of the build at `/studio`.

```bash
npm run build
```
