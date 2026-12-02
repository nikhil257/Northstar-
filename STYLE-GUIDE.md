# Style Guide

The design system shared by the Next.js and Astro starters, documented in the same order as a Client-First / Relume style guide: Typography, Colors, UI Elements, Radius, Effects, Structure. Everything here is defined once in ``src/styles/global.css`` (Tailwind CSS 4 `@theme` tokens plus a small set of utility classes). **Reach for these tokens and classes before writing new CSS**, and never add a second styling system.

## Contents

1. [Typography](#typography)
2. [Colors](#colors)
3. [UI elements](#ui-elements)
4. [Radius](#radius)
5. [Effects](#effects)
6. [Structure](#structure)
7. [Utilities](#utilities)
8. [Client-First to Tailwind cheat sheet](#client-first-to-tailwind-cheat-sheet)
9. [Rules of thumb](#rules-of-thumb)

---

## Typography

**Font:** Plus Jakarta Sans for headings and body (`--font-heading`, `--font-body`), loaded from Google Fonts in `src/layouts/Layout.astro`. Body text uses `letter-spacing: -0.03em`.

### Headings

HTML tags `h1`-`h6` pick up the heading font automatically. Use a heading **class** when the visual style must differ from the semantic tag (for example an `h2` that looks like an `h3`).

| Class | Size | Line height | Tracking | Weight |
| --- | --- | --- | --- | --- |
| `.heading-h1` | `clamp(2.5rem, 8vw, 4rem)` | 110% | -0.02em | 500 |
| `.heading-h2` | `clamp(3rem, 6vw, 6rem)` | 100% | -0.03em | 500 |
| `.heading-h3` | `clamp(2rem, 4vw, 3rem)` | 105% | -0.02em | 500 |
| `.heading-h4` | `clamp(1.5rem, 3vw, 2rem)` | 110% | -0.01em | 500 |
| `.heading-h5` | `clamp(1.25rem, 2vw, 1.5rem)` | 120% | -0.01em | 500 |
| `.heading-h6` | `1.125rem` | 130% | n/a | 500 |

Mobile-specific tokens exist for h1 (`--text-h1-mobile`, 2.5rem) and h2 (`--text-h2-mobile`, 2.125rem).

### Body text

| Class / token | Size | Use |
| --- | --- | --- |
| `.text-body` | 1rem / 150% | Default paragraph |
| `--text-p1-24` | 1.5rem / 110%, weight 500 | Lead paragraph |
| `--text-p2-18-semibold` | 1.125rem / 120%, weight 600 | Emphasised small text |
| `--text-p2-18-medium` | 1.125rem / 130%, weight 500 | Medium small text |
| Tailwind `text-sm`, `text-xs` | 0.875rem / 0.75rem | Captions, meta, pills |

Secondary copy uses reduced opacity of the foreground color: `text-foreground/75` (body on light), `text-black/60` (muted), `text-white/60`-`/90` (on dark).

### Eyebrow (tagline)

`.eyebrow` (or `<Eyebrow>`): 0.75rem, weight 600, `0.2em` tracking, uppercase. Place above an `h1`/`h2` as the section tagline. Color it with `text-primary` on light backgrounds.

### Weights

Use Tailwind weight utilities: `font-normal` 400, `font-medium` 500, `font-semibold` 600, `font-bold` 700, `font-extrabold` 800 (loaded: 400-800).

### Links

Inline links use `underline underline-offset-4` and the foreground color; interactive links on dark backgrounds use `text-white/75 hover:text-secondary`.

---

## Colors

Defined in `@theme`. Use the **semantic** names in components; brand tokens are the source values.

### Brand tokens

| Token | Value | Notes |
| --- | --- | --- |
| `--color-brand-primary` | `#4c3bcf` | Purple |
| `--color-brand-secondary` | `#f5a623` | Amber |
| `--color-brand-bg-primary` | `#fafafa` | Page background |
| `--color-brand-bg-secondary` | `#f2f0fb` | Tinted background |
| `--color-brand-bg-tertiary` | = primary | Inverted sections |
| `--color-brand-text-dark` | `#0a0a0a` | Foreground |
| `--color-brand-text-light` | `#ffffff` | Text on dark |
| `--color-brand-bg-beige` | `#f2f0fb` | Alias used by the contact hero |
| `--color-brand-orange` | `#f5a623` | Alias of secondary |

### Semantic tokens (use these)

| Tailwind class family | Token | Use |
| --- | --- | --- |
| `bg-background` | `--color-background` | Page background |
| `bg-background-secondary` | `--color-background-secondary` | Alternate sections, cards |
| `bg-background-tertiary` | `--color-background-tertiary` | Inverted sections |
| `bg-primary`, `text-primary` | `--color-primary` | Primary actions, links, accents |
| `bg-secondary`, `text-secondary` | `--color-secondary` | Secondary actions, hover accents |
| `text-foreground`, `bg-foreground` | `--color-foreground` | Text on light, footer/menu background |
| `text-text-light` | `--color-text-light` | Text on dark |

### Hero gradient

`linear-gradient(180deg, #000000 0%, #050505 28%, #1a0f57 45%, #4b2fd6 58%, #8f7ae8 72%, #ffffff 100%)`. Used only by the hero section.

### Changing the brand

Edit the `--color-brand-*` values (and the fonts) in the CSS file above, then update the same values on the other starter branch. Do not hardcode hex values in components.

---

## UI elements

### Buttons

Use `<ButtonA>` (`text`, `variant`, `href`, `type`, `class`) or the `.button-*` utility classes.

| Variant | Look | Use |
| --- | --- | --- |
| `primary` | Purple fill, amber border; amber on hover | Main call to action |
| `secondary` | Amber fill; purple on hover | Secondary action |
| `nav` | Amber fill, white text | Header / navigation action |

All buttons are pill-shaped (`rounded-full`), `padding: 0.75rem 1.75rem` for the utility classes (`px-4 py-2` for `ButtonA`), with a 300 ms color transition. Pass a `class` for one-off sizing (for example `min-h-14 px-8 text-lg` in the mobile menu).

### Form fields

`.input-field`: 0.5rem radius, 1px border at 15% foreground, `0.625rem 0.875rem` padding, 0.9375rem text, white background, 2px primary outline on focus. Wrap each field in a `label` with the label text in a `text-base` div above the control. Always set `name`, `type`, `autocomplete`, `maxlength`, and `required` where applicable.

### Pills / tags

Tech-stack and category pills: `rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm` (on dark). On light backgrounds use `border border-foreground/15 text-foreground`.

### Navigation

Fixed pill navbar: `bg-black/70`, `backdrop-blur-md`, `rounded-full`, `max-w-[1200px]`, with a full-screen GSAP mobile menu. Keep the bar above the menu panel (`relative z-50`) so the Close button stays clickable.

### Cards

`rounded-2xl bg-white p-5 shadow-sm md:p-6` (for example the contact form wrapper). `TestimonialCard` has four themes: `base` (`bg-black/5`), `dark`, `light` and `glass`.

---

## Radius

| Token / class | Value | Use |
| --- | --- | --- |
| `--radius-default` | 1rem | Default panel radius |
| `rounded-2xl` | 1rem | Cards, form wrappers |
| `rounded-lg` | 0.5rem | Inputs (`.input-field`), placeholders |
| `rounded-full` | 9999px | Buttons, pills, navbar, avatars |

Rule: the larger the element, the larger the radius (full-width cards `rounded-2xl`, small controls `rounded-lg`).

---

## Effects

### Shadows

Use Tailwind's shadow scale: `shadow-sm` (cards), `shadow-lg` (floating navbar). Avoid custom shadow values.

### Backdrop blur

`backdrop-blur-md` for the navbar, `backdrop-blur-sm` for pills over the gradient.

### Scroll animations (`fd-animate`)

Add the attribute to any element; GSAP + ScrollTrigger handles the rest (`src/animations/initAnimations.js`).

| Value | Effect |
| --- | --- |
| `fade-up` | Rises 100px and fades in |
| `fade-in-up`, `fade-in-bottom` | Rises 80px and fades in |
| `fade-in-left`, `fade-in-right` | Slides 80px from the side |
| `child-*` variants | Same, applied to each direct child with a stagger |
| `heading-anime` | Per-character reveal for headings |

Initial hidden states live in the CSS file under "ANIMATION INITIAL STATES". Lenis provides smooth scrolling; `.scroll-locked` freezes the page while the mobile menu is open.

---

## Structure

### Page skeleton: use `<Container>`

Do not hand-write `padding-global` + `container-*` divs. Use the `Container` component (``src/components/ui/Container.astro``), which renders a `padding-global` wrapper around a `container-*` div:

```astro
<section class="section-padding">
  <Container>
    <!-- content -->
  </Container>
</section>
```

| Prop | Default | Effect |
| --- | --- | --- |
| `size` | `"xlarge"` | `"small"`, `"medium"`, `"large"`, `"xlarge"` pick the max width; `"none"` renders no max-width container |
| `padded` | `true` | `false` drops the `padding-global` wrapper (full-bleed content) |
| `class` | `""` | Classes for the inner container (`grid`, `gap-*`, `space-y-*`) |
| `wrapperClass` | `""` | Classes for the `padding-global` wrapper (e.g. `w-full`) |

Remove the padding or the container by prop where a layout needs it, instead of deleting wrapper divs:

```astro
<Container size="medium" />            // narrower max width
<Container padded={false} />           // no padding-global wrapper
<Container size="none" />              // padding-global only, no max-width
<Container class="grid gap-10" />      // layout classes on the inner div
```

### Layout classes

| Class | Value | Use |
| --- | --- | --- |
| `.padding-global` | `1.25rem` inline; `5%` from 768px | Horizontal page gutter |
| `.section-padding` | `5rem` block | Vertical section spacing |
| `.container-small` | max `48rem` | Narrow text |
| `.container-medium` | max `62rem` | Articles |
| `.container-large` | max `76.5rem` | Standard content |
| `.container-xlarge` | max `86rem` | Full-width layouts |

### Breakpoints

Custom Tailwind breakpoints: `xsmall` 480px, `small` 768px, `medium` 992px, `large` 1200px, `xlarge` 1440px (Tailwind's default `sm`-`2xl` also work). Build mobile first.

### Spacing

Use Tailwind's spacing scale (`gap-4`, `py-16`, `space-y-4`). Prefer `gap` and `space-y` over margins. Common rhythm: `gap-2`/`gap-3` inside components, `gap-6`/`gap-12` between blocks, `py-16`-`py-20` per section.

---

## Utilities

Use Tailwind utilities for everything not covered above: `hidden`, `md:hidden`, `overflow-hidden`, `pointer-events-none`, `z-10`/`z-40`/`z-50`, `aspect-square`/`aspect-video`, `max-w-*`, `mx-auto`, `min-h-screen`. Only `.scroll-locked` and the layout, heading, text, eyebrow, button and input classes above are custom.

---

## Client-First to Tailwind cheat sheet

Mapping for people coming from the Webflow / Relume style guide.

| Client-First / Relume | Here |
| --- | --- |
| `heading-style-h1`...`h6` | `.heading-h1`...`.heading-h6` |
| `text-size-regular` | `.text-body` |
| `text-size-small` / `tiny` | `text-sm` / `text-xs` |
| `text-size-large` / `medium` | `--text-p1-24` / `--text-p2-18-*` |
| `text-weight-*` | `font-normal`...`font-extrabold` |
| `text-style-tagline` | `.eyebrow` |
| `text-style-muted` | `text-foreground/75` or `text-black/60` |
| `text-align-center` | `text-center` |
| `color-scheme-1` | semantic tokens (`bg-background`, `text-foreground`) |
| `button`, `is-secondary` | `<ButtonA variant="primary" \| "secondary">` |
| `is-alternate` (dark) | white text/border utilities on dark sections |
| `form_input` | `.input-field` |
| `tag` | pill classes above |
| `page-wrapper`, `main-wrapper` | `<body>` / `<main>` |
| `padding-global` | `<Container>` (or `.padding-global`) |
| `padding-section-*` | `.section-padding` (+ Tailwind `py-*` overrides) |
| `container-small/medium/large` | `<Container size="small\|medium\|large\|xlarge">` |
| `max-width-*` | `max-w-*` / `max-w-3xl` |
| `padding-*`, `margin-*`, `spacer-*` | Tailwind `p-*`, `m-*`, `gap-*`, `space-y-*` |
| `shadow-*` | `shadow-sm`...`shadow-2xl` |
| `hide`, `hide-tablet`, `hide-mobile-*` | `hidden`, `md:hidden`, `max-md:hidden` |
| `overflow-*`, `pointer-events-*`, `z-index-*` | same names as Tailwind utilities |

---

## Rules of thumb

1. Use semantic color tokens, never raw hex values, in components.
2. Use heading **classes** to change look, heading **tags** to keep the outline correct (one `h1` per page, no skipped levels).
3. Section = `section-padding` > `<Container>`. Do not nest `<Container>` inside another padded container.
4. Keep brand values (colors, fonts, radius) in the CSS theme only. Change them there, then mirror on the other starter branch.
5. Animate with `fd-animate`; do not hand-roll scroll animations in components.
6. Keep contrast at WCAG AA: white text only on `primary`, `foreground`, or the dark part of the hero gradient; `text-white/60` is for decoration, not essential copy.
7. When you add a reusable class, document it here and mirror it in both starters.
