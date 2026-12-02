# Astro Starter

An Astro 5 + Sanity starter with a page-builder content model, a blog, and GSAP/Lenis animations, built for Astro's static-first architecture.

This is the `astro-starter` branch. The Next.js equivalent lives on the `next-sanity` branch of the same repository; both share the same content model, section registry, design tokens and doc layout. See [GUIDE.md](GUIDE.md) for how to add pages, sections and blog content, and [STYLE-GUIDE.md](STYLE-GUIDE.md) for the design system. Starting a new project with Claude? It follows [INSTRUCTIONS.md](INSTRUCTIONS.md).

## Stack

- Astro 5 (static output), Tailwind CSS 4
- Sanity CMS, with Studio as a separate app in `studio/`
- GSAP + ScrollTrigger (`fd-animate` attributes) and Lenis smooth scroll, as plain DOM scripts
- Plus Jakarta Sans, loaded from Google Fonts in `Layout.astro`

## Getting started

Requirements: Node 20+, a [Sanity](https://www.sanity.io) account and project.

```bash
npm install
cp .env.example .env   # fill in your Sanity project ID + dataset
npm run dev
```

Site: <http://localhost:4321>

Sanity Studio (separate app):

```bash
cd studio && npm install && cp .env.example .env && npm run dev
```

Studio: <http://localhost:3333>. No project yet? Run `npx sanity@latest init` inside `studio/`, or create one at [sanity.io/manage](https://sanity.io/manage).

### Environment variables

**Root `.env`** (Astro frontend):

| Variable | Required | Notes |
| --- | --- | --- |
| `PUBLIC_SANITY_PROJECT_ID` | yes | Without it the site renders fallback content |
| `PUBLIC_SANITY_DATASET` | yes | e.g. `production` |
| `PUBLIC_SANITY_API_VERSION` | yes | e.g. `2026-05-22` |
| `PUBLIC_SANITY_STUDIO_URL` | production | Studio URL |
| `PUBLIC_SITE_URL` | production | Canonical origin for SEO / Open Graph |
| `PUBLIC_CONTACT_FORM_ACTION` | for the contact form | Endpoint the form POSTs to (Formspree, Netlify Forms, your API) |

**`studio/.env`**: `SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET`.

`PUBLIC_*` values are embedded in the client bundle. Never put tokens in them. `.env` files are gitignored.

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Astro dev server on `localhost:4321` |
| `npm run build` | Static build to `./dist/` |
| `npm run preview` | Preview the production build |
| `cd studio && npm run dev` | Studio on `localhost:3333` |
| `cd studio && npm run deploy` | Deploy Studio to a hosted `*.sanity.studio` URL |
| `cd studio && npm run typegen` | Extract schema + generate `studio/sanity.types.ts` |

## Routes

`/` home · `/[slug]` CMS pages from the page builder · `/about` · `/contact` · `/blog` · `/blog/[slug]`

## Project structure

```txt
src/
  animations/initAnimations.js   GSAP engine for fd-animate attributes
  components/
    blog/                        BlogListing, BlogBody, TableOfContents, RelatedBlogs, AuthorAvatar
    layout/                      Navbar, Footer
    sections/                    PageSections registry + Hero / Cta / FeaturesSection + types.ts
    ui/                          ButtonA, Eyebrow, FaqSection, TestimonialCard
  layouts/Layout.astro           <head>/SEO, Google Fonts link, footer, animation scripts
  lib/
    sanity/                      client, fragments, queries, image, seo
    sampleBlogs.ts               Fallback blog content
    get-base-url.ts              Site origin resolution
  pages/                         index, about, contact, blog/*, [slug]
  scripts/                       Lenis + animation bootstrap
  styles/global.css              Tailwind theme tokens + layout utilities
studio/                          Standalone Sanity Studio (schemaTypes, structure)
public/                          Static assets, _headers
```

## Styling

`src/styles/global.css` holds the Tailwind 4 theme tokens, layout utilities (`.padding-global`, `.section-padding`, `.container-*`), typography utilities (`.heading-h1`-`h6`, `.text-body`, `.eyebrow`), button styles (`.button-*`) and `.input-field`. Prefer these and the semantic color tokens (`bg-background`, `bg-primary`, `text-foreground`) over new global classes.

## Animations

Add `fd-animate` to elements, e.g. `<h2 fd-animate="heading-anime">` or `<div fd-animate="child-fade-up">`. Supported values live in `src/animations/initAnimations.js`: `fade-up`, `fade-in-up`, `fade-in-bottom`, `fade-in-left`, `fade-in-right`, their `child-` variants, and `heading-anime`. Scripts are bootstrapped from `Layout.astro` on `DOMContentLoaded` / `astro:page-load`.

## Security notes

- **Contact form** posts to `PUBLIC_CONTACT_FORM_ACTION`. If unset, submit is blocked with a message, so name and email never leak into the URL. Use a provider with spam protection and rate limiting.
- **Headers:** `public/_headers` (Netlify / Cloudflare Pages) and `vercel.json` set `frame-ancestors 'self'`, `nosniff`, Referrer-Policy, Permissions-Policy and HSTS. Mirror them in your host config if you use another host.
- The site is fully static and holds **no Sanity token**; only published content is fetched at build time. Keep any read token in your CI environment, never in `PUBLIC_*` variables.
- Add your production domain to the Sanity project's CORS origins and nothing broader.
- Links and meta tags come from CMS editors; validate link schemes in the `link` schema if untrusted users get editor access.

## Architecture notes (vs. the Next starter)

- Studio is a **separate app** in `studio/`; the Next starter embeds it at `/studio`.
- **No live visual editing.** Content is fetched once per build (`output: 'static'`); wire a Sanity webhook to your host's deploy hook to rebuild on publish.
- **No client framework.** Interactive bits (mobile nav, blog filter, FAQ accordion) are small vanilla-JS scripts.
- Env vars use `PUBLIC_*`; Next uses `NEXT_PUBLIC_*`.

## Deployment

Build and deploy `dist/` to any static host (Vercel, Netlify, Cloudflare Pages):

```bash
npm run build
```

Deploy `studio/` separately with `cd studio && npm run deploy`.

## License

MIT
