# Build Guide (Astro + Sanity)

How to add pages, page-builder sections and blog content. Setup, scripts, environment variables and security notes are in [README.md](README.md). The Next.js twin of this guide lives on the `next-sanity` branch; the content model and GROQ fragments are identical, only the file locations and rendering differ.

## How content flows

1. A **schema** in `studio/schemaTypes/` defines the fields editors see (Studio is a separate app).
2. A **GROQ fragment** in `src/lib/sanity/fragments.ts` selects those fields. Field names must match the schema `name` values exactly.
3. An **Astro component** in `src/components/sections/` renders the data. Section prop types are hand-maintained in `src/components/sections/types.ts` (see Typegen below).
4. Editors create and publish content in Studio (`cd studio && npm run dev`).
5. The site fetches published content **at build time**; rebuild (or use a Sanity webhook to a deploy hook) to publish changes.

## Add a page-builder section (example: Features)

### 1. Schema: `studio/schemaTypes/pageSections/features.ts`

```ts
export default defineType({
  name: "featuresSection",
  title: "Features",
  type: "object",
  icon: StackCompactIcon,
  fields: [
    defineField({ name: "heading", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "description", type: "string" }),
    defineField({ name: "buttons", type: "array", of: [{ type: "button" }] }),
    defineField({ name: "featureCards", type: "array", of: [{ type: "featureCard" }] }),
  ],
});
```

### 2. Register it

- Add it to the page-section list in `studio/schemaTypes/pageSections/index.ts` so it appears in the page builder.
- Add it to `studio/schemaTypes/index.ts` so Sanity knows the type exists.
- Nested objects that are not standalone sections (e.g. `featureCard` in `objects/featureCard.ts`) go in `studio/schemaTypes/index.ts` only.

### 3. Fragment: `src/lib/sanity/fragments.ts`

```ts
export const featuresSectionFragment = /* groq */ `
  _type,
  heading,
  description,
  ${buttonsFragment},
  featureCards[] {
    _key,
    title,
    description,
    "image": image -> image { ${imageFragment} },
  }
`;
```

- Repeatable fields use `field[] { ... }`.
- `"image": image -> image { ... }` renames the output key (left), reads the `image` reference (right), follows it with `->`, and selects the target's `image` field. Reuse `imageFragment` for image fields.

Splice it into `pageBuilderFragment`:

```ts
_type == 'featuresSection' => {${featuresSectionFragment}}
```

### 4. Types: `src/components/sections/types.ts`

Update the hand-written section types to match your new fields.

### 5. Component: `src/components/sections/FeaturesSection.astro`

```astro
---
import type { FeaturesSection } from './types';

interface Props { section: FeaturesSection }
const { section } = Astro.props;
const { heading, description, featureCards } = section;
---
<h2>{heading}</h2>
<p>{description}</p>
{featureCards?.map((card) => <div><h4>{card.title}</h4></div>)}
```

### 6. Register the component: `src/components/sections/PageSections.astro`

```ts
const SECTION_COMPONENTS: Record<string, any> = {
  hero: Hero,
  cta: Cta,
  featuresSection: FeaturesSection,
};
```

The key must equal the schema `name`, or the section renders a "Component not found" placeholder.

### Typegen

`studio/` has `npm run typegen` (`sanity schema extract` + `sanity typegen generate`), which writes `studio/sanity.types.ts` (gitignored). The Studio and the Astro app are separate npm packages, so the frontend does not import those types; keep `types.ts` in sync with the schema and fragments by hand.

## Add a Sanity-powered page

Pages built from sections need no code: create a **Page** document in Studio and `src/pages/[slug].astro` renders it (slugs come from `getAllPageSlugs()` at build time).

For a dedicated page with its own fields:

1. Create the schema in `studio/schemaTypes/documents/` and export it in `studio/schemaTypes/index.ts`.
2. Add it to the Studio sidebar in `studio/structure/index.ts`.
3. Add a query using the shared fragments and a fetch helper in `src/lib/sanity/queries.ts`, returning a fallback when `client` is `null`.
4. Create the route in `src/pages/`, render with fallback content, and build metadata with `formatMetaData` from `src/lib/sanity/seo.ts`.
5. Publish content in Studio and rebuild.

`/about`, `/contact` and the `/blog` index are static pages (no CMS document yet), the same as in the Next starter.

## Blog

- Create an **Author** first, then a **Blog Post**.
- Required: title, slug, excerpt, date, category, author. Recommended: body, cover image + alt, SEO fields.
- Categories live on the `category` field in `studio/schemaTypes/documents/blogPost.ts`.
- `src/pages/blog/[slug].astro` generates one static route per published post; `BlogBody.astro` renders the body and `TableOfContents` builds its outline from `h2`/`h3` blocks. Custom body block types need a matching change in `BlogBody.astro`.
- With no Sanity config or no posts, `src/lib/sampleBlogs.ts` provides fallback content.

## Styling and animation

Wrap page content in `<Container>` (`src/components/ui/Container`), never hand-written `padding-global` + `container-*` divs. Use the shared tokens and utilities in `src/styles/global.css` (see README) and `fd-animate` attributes; do not add new global classes or a second styling system. Both starters share one visual design: Plus Jakarta Sans, the purple/amber palette, the gradient hero and the pill navbar.

## Troubleshooting

- **Studio doesn't show a new schema:** restart `npm run dev` in `studio/`; check `studio/schemaTypes/index.ts`.
- **Published content doesn't show:** content is fetched at build time, so rebuild. Also check `.env`, that the document is published, and that the schema `_type` matches the query.
- **"Component not found":** the `SECTION_COMPONENTS` key doesn't match the schema `name`.
- **Sanity images don't render:** the image field must be in the fragment and passed through `urlForImage`.
- **Blank page in a preview iframe:** curl the dev server first to rule out a server-side error before debugging CSS or components.
- **Blank page:** published? `_type` matches? schema exported? fallback present? env set?

## Checklist for any new content type

1. Schema + export in `studio/schemaTypes/index.ts` (and the page-section list for sections)
2. Fragment/query + hand-written types
3. Component or route with fallback content and metadata
4. Studio structure entry
5. `npm run build`, then publish content in Studio and rebuild
