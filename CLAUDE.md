# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

**Starting a new project from this starter?** Follow [INSTRUCTIONS.md](INSTRUCTIONS.md) (same file as on the `main` branch; keep them identical): kickoff questions, then files at the folder root, then live in the ShipStudio preview (ShipStudio owns the dev server), then style guide and typography, then page build, then Sanity (last), then launch checks. Do not add Claude or any AI as a commit co-author.

## Commands

This is two separate npm packages: the root Astro app and `studio/` (Sanity Studio). There is no lint or test setup in either package.

Astro app (root):
```bash
npm install
npm run dev       # localhost:4321
npm run build     # static build to ./dist/
npm run preview   # serve the production build locally
```

Sanity Studio (`studio/`):
```bash
cd studio && npm install
npm run dev       # localhost:3333
npm run deploy    # publish to a hosted *.sanity.studio URL
npm run typegen   # sanity schema extract + sanity typegen generate -> studio/sanity.types.ts
```

Each package needs its own `.env` (copy from `.env.example` / `studio/.env.example`):
- Root: `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET`, `PUBLIC_SANITY_API_VERSION`, `PUBLIC_SANITY_STUDIO_URL`, `PUBLIC_SITE_URL`
- `studio/`: `SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET`

## Architecture

**Static Astro site with the Sanity Studio embedded at `/studio`.** The `@sanity/astro` integration (`astro.config.mjs`, with `@astrojs/react`) mounts the Studio from the root `sanity.config.ts`, which imports the schemas and sidebar from `studio/schemaTypes` and `studio/structure` (one copy of the schema). With `output: 'static'` the Studio is one prerendered page using hash URLs (`/studio#/structure/...`), so it needs no server. `vite.resolve.dedupe` forces the schemas in `studio/` onto the root copies of `sanity`, React and styled-components; do not dedupe `@sanity/icons`/`@sanity/ui` (Sanity ships several versions of them). Every origin that opens the Studio (localhost ports, the live domain) must be in the project's CORS origins with credentials. `studio/` still works as a standalone CLI app for `typegen`. There is no live visual-editing overlay; the site fetches published content once per build (`output: 'static'` in `astro.config.mjs`), so new content requires a rebuild (wire a Sanity webhook to the host's deploy hook to automate this).

**Content-modeling loop** — adding anything Sanity-backed always touches four places in this order:
1. Schema in `studio/schemaTypes/` (documents, objects, or `pageSections/` for page-builder blocks), registered in `studio/schemaTypes/index.ts`.
2. If it should appear in the Studio sidebar, an entry in `studio/structure/index.ts`.
3. A GROQ query (`src/lib/sanity/queries.ts`) or fragment (`src/lib/sanity/fragments.ts`) with field names matching the schema exactly.
4. A route in `src/pages/` that fetches and renders with fallback content, so pages work before anything is published.

Security-sensitive pieces: the site is static and holds no Sanity token; the contact form posts to `PUBLIC_CONTACT_FORM_ACTION` (blocked when unset); security headers are in `public/_headers` and `vercel.json`.

Full worked examples: `GUIDE.md`. Design system: `STYLE-GUIDE.md`; follow it and update it when adding reusable classes. The Next.js twin of this starter is on the `next-sanity` branch and shares the content model and `fragments.ts`; keep them in sync.

**Page-builder / section registry.** Sanity `page`/`homePage` documents hold a `pageSections` array of typed blocks (`hero`, `cta`, `featuresSection`, ...). `src/components/sections/PageSections.astro` maps each block's `_type` to a component via the `SECTION_COMPONENTS` lookup — adding a new section type means adding it there too, or it renders as a "Component not found" placeholder. Section prop types live in `src/components/sections/types.ts` and are hand-maintained: `studio/` and the root app are separate npm packages with no shared `node_modules`, so `studio/sanity.types.ts` (from `npm run typegen`, gitignored) isn't imported by the frontend — keep the hand-written types in sync with the schema and fragments manually.

**Sanity client** (`src/lib/sanity/client.ts`) is `null` when `PUBLIC_SANITY_PROJECT_ID` is unset, so every query helper in `src/lib/sanity/queries.ts` must null-check it and callers fall back to static content (e.g. `src/lib/sampleBlogs.ts` for the blog).

**No client framework.** Interactive bits (mobile nav, blog category filter, FAQ accordion) are small vanilla-JS `<script>` tags, not framework islands. GSAP/ScrollTrigger (`src/animations/initAnimations.js`) and Lenis smooth scroll (`src/scripts/smooth-scroll.js`) are bootstrapped from `src/layouts/Layout.astro` and initialized on `DOMContentLoaded` / `astro:page-load`. Animation is driven by `fd-animate` attributes on elements (e.g. `fade-up`, `child-fade-up`), not component logic.

**Styling** is Tailwind CSS 4 via the Vite plugin (`astro.config.mjs`), with shared utility classes and semantic color tokens defined in `src/styles/global.css` (`.padding-global`, `.section-padding`, `.container-*`, `.heading-h1`–`h6`, `.text-body`, `.eyebrow`, `.button-*`, `.input-field`; `bg-background`, `bg-primary`, `text-foreground`, etc.) — prefer these over new global classes.

**Blog** (`blogPost` documents) generates one static route per published post via `getStaticPaths` in `src/pages/blog/[slug].astro`; `src/components/blog/BlogBody.astro` renders the body and `TableOfContents` builds its outline from `h2`/`h3` blocks — extending custom body block types requires updating that renderer.
