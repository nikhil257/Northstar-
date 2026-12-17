# Style Guide

The Northstar design system. Everything is defined once in `src/styles/global.css` (Tailwind CSS 4 `@theme` tokens plus a small set of utility classes) and rendered at `/style-guide`. **Reach for these tokens and classes before writing new CSS**, and never add a second styling system or hardcode hex values in components.

**Source of truth:** Figma file "Nikhil-s-Internal", section "Northstar - 26-10" (frames `home page`, `Your First Cheque`, `News and insight`). Design exists at **1440px desktop only**. Tablet and mobile values are fluid scalings (`clamp`) and are **not verified against a design**.

## Contents

1. [Typography](#typography)
2. [Colors](#colors)
3. [UI elements](#ui-elements)
4. [Radius](#radius)
5. [Structure](#structure)
6. [Effects](#effects)
7. [Open questions](#open-questions)

---

## Typography

| Family | Weights | Source | Use |
| --- | --- | --- | --- |
| **Zodiak** (`--font-heading`) | Light 300, Regular 400, Bold 700 (design uses 300 and 400) | Self-hosted static `public/fonts/Zodiak-*.woff` (supplied by the project) | Display headings, eyebrow, stat units |
| **Geist** (`--font-body`) | Light 300, Regular 400, Medium 500, SemiBold 600, Bold 700 | Self-hosted static `public/fonts/Geist-*.woff` (supplied by the project) | Body, UI, h4-h6, stats |

CSS variables (in `@theme`): `--font-zodiak`, `--font-geist` (raw families), `--font-heading` and `--font-body` (aliases used by the classes), and `--font-weight-light` 300, `--font-weight-regular` 400, `--font-weight-medium` 500, `--font-weight-semibold` 600, `--font-weight-bold` 700. Use these in CSS (`font-family: var(--font-heading)`, `font-weight: var(--font-weight-light)`); never hardcode a family name or weight number.

Body default: Geist 16 / 1.5 / +0.02em.

### Headings (Zodiak Light, capitalize)

| Class | Desktop size / line height / tracking | Used for |
| --- | --- | --- |
| `.heading-display` | 72 / 1.2 / -0.05em | "Connect with us." |
| `.heading-h1` | 64 / 1.1 / -0.02em | Page titles (First Cheque, Blogs) |
| `.heading-hero` | 64 / 1.2 / 0 | Home hero |
| `.heading-h2` | 56 / 1.2 / 0 | Section headings |
| `.heading-h3` | 40 / 1.2 / 0 | Sub-section headings |

Sizes are fluid below 1440 (see `--text-*` tokens). `h1`-`h3` elements default to Zodiak Light; `h4`-`h6` default to Geist Medium.

### Geist headings and text

| Class | Spec | Used for |
| --- | --- | --- |
| `.heading-h4` | Medium 24 / 1.5 / +0.02em | Card titles, team names (uppercase via class) |
| `.heading-h5` | Medium 20 / 1.5 / +0.02em | Emails |
| `.heading-h6` | Medium 16 / 1.5 / +0.02em | Tabs, footer links |
| `.text-lead` | Regular 20 / 1.5 / +0.02em | Testimonial quote |
| `.text-body` | Regular 16 / 1.5 / +0.02em | Paragraph |
| `.text-small` | Regular 14 / 1.5 / +0.02em | Nav, form, tags |
| `.text-meta` | Medium 12 / 1.5 / +0.02em, uppercase | Dates |

### Display numerals and stats

| Class | Spec |
| --- | --- |
| `.display-lg` | Zodiak Light 267.741 / -0.11em ("80", "56" on Home); fixed size from 992px, fluid below. Line height 1.16 below 1024px; from 1024px 0.83 ("80") or 0.76 (`.display-lg-tight`, "56"), no padding, rows bottom aligned with a 60px gap |
| `.display-xl` | Zodiak Light 343.483 / 0.7 / -0.11em ("56" on the News CTA) |
| `.stat-unit` | Zodiak Regular 32 / 1.5 / -0.03em ("million", "start up") |
| `.stat-unit-lg` | Zodiak Regular 40 / 1.5 / -0.02em ("Start ups") |
| `.text-stat` | Geist Regular 111.892 / 1 / -0.07em ("92%", "3x") |

### Eyebrow and tags

- `.eyebrow` / `<Eyebrow>`: Zodiak Regular 16 / 1 / +0.1em, uppercase ("Pioneers in", "Your First Cheque").
- `<SectionTag text="About us" />` (solid, the default): Geist 16 uppercase, black pill (50px radius), `8px 16px` padding, 23px sparkle icon (from Figma). Used by every section ("About us", "Why us", "Our people", "Testimony").
- `<SectionTag text="..." variant="outline" />`: Geist 14 uppercase, 1px black border, `6px 12px` padding, 18px sparkle icon. Unused since the Figma update (all tags became the black pill); kept as an option.

---

## Colors

Defined in `@theme`. Use the **semantic** names in components; brand tokens are the source values.

### Brand tokens

| Token | Value | Semantic alias |
| --- | --- | --- |
| `--color-brand-blue` | `#0963f3` | `primary`: hero background |
| `--color-brand-blue-deep` | `#0438bc` | `secondary`: footer, active tab |
| `--color-brand-blue-light` | `#b4cdf5` | `accent`: cards, contact panel |
| `--color-brand-beige` | `#f2e6d3` | `background-secondary`: tinted cards |
| `--color-brand-black` | `#000000` | `foreground`: text, buttons |
| `--color-brand-white` | `#ffffff` | `background`: page, text on blue |

### Neutrals and status

| Token | Value | Use |
| --- | --- | --- |
| `--color-gray-900` | `#363636` | Secondary text (`foreground-muted`), checkbox border |
| `--color-gray-700` | `#595959` | Team list divider |
| `--color-gray-600` | `#5b5b5b` | Input placeholder |
| `--color-gray-500` | `#909090` | Meta text |
| `--color-gray-300` | `#c3c3c3` | Placeholder, card border |
| `--color-gray-250` | `#cfcfcf` | Company card border |
| `--color-gray-200` | `#d7d7d7` | Dividers, inactive tab underline (`border`) |
| `--color-gray-150` | `#d9d9d9` | Image placeholder |
| `--color-gray-100` | `#eaeaea` | Description text on blue |
| `--color-danger` | `#e80e2f` | Required asterisk |
| `--color-nav-surface` | `rgba(238,238,238,.2)` | Navbar pill |
| `--color-input-surface` | `rgba(255,255,255,.5)` | Form fields on the blue panel |
| `--color-on-dark-muted` | `rgba(255,255,255,.5)` | Footer column labels |
| `--color-on-dark-legal` | `rgba(227,227,227,.6)` | Footer legal row |
| `--color-footer-divider` | `#8a9ed3` | Footer rule |

---

## UI elements

### Button (`<ButtonA>`)

Pill label + notch + circular arrow icon (one shape in the design). Props: `text`, `variant` (`primary` default, black; `white` on blue), `href`, `type`. Label: Geist Medium 16 / 29.7 / -0.03em, 43px tall, `6px 17px 7px 19px` padding. Colors come from `--button-bg` / `--button-fg` set by `.jelly-button` and `.jelly-button-white`. Hover (GSAP, project spec, not from Figma): the neck between the label and the circle stretches 14px (the circle is pulled right and the notch stretched to stay joined) and stays stretched while the pointer is on the button; on hover out it springs back with a jelly wobble (`elastic.out`). The arrow also exits to the top right while a second arrow slides in from the bottom left (clipped to the circle with `clip-path`). `icon={false}` renders the label pill only, with no motion. The first jelly version is kept as `ButtonBV1` on `/style-guide`. This motion was specified by the project, not taken from Figma.

### Navbar

Pill, `max-width 1161px`, `top: 20px`, `rgba(238,238,238,.2)` fill, 110px radius, `16px 16px 16px 32px` padding. Logo 161px wide, links Geist 14 white with 24px gap, white `ButtonA`. `<Navbar navItems cta />`: both props optional (defaults are the Northstar content); the logo links to `/`. After the page scrolls 30% of the viewport height the pill turns solid `#0438bc` (`secondary`, 0.3s fade) so content behind it no longer shows through; it returns to the translucent fill at the top. This is a project spec, not in Figma.

### Footer

`#0438bc` background, `60px` vertical / `64px` horizontal padding. Top row: "Back to the top" (14 uppercase underline) and two link columns (80px gap). Then the full-width wordmark (72px gap), a `#8a9ed3` rule, and the legal row (Geist Light 14, `rgba(227,227,227,.6)`). `<Footer company links legalLinks credit />`: all props optional (defaults are the Northstar content); the big wordmark links to `/`, and "Website by Flowdojo" opens `https://www.flowdojo.in` in a new tab (`rel="noopener noreferrer"`).

### People list (`PeopleSection`)

Rows: Geist 24 uppercase (+0.02em), name Medium and designation Light, `#595959` bottom border, `12px` vertical padding, 20% opacity until hovered or focused. One 333 × 429 image window sits over the list (15px above the first row); the photo slides in from the top when the pointer moves down and from the bottom when it moves up. Below 1024px it becomes a scroll-snap slider of cards with previous / next arrow buttons (44px circles, 1px black border, disabled at either end). The hover motion is a project spec, not taken from Figma.

### Forms

`.input-field`: `rgba(255,255,255,.5)` fill, soft shadow `4px 4px 34px rgba(0,0,0,.05)`, `12px 16px` padding, Geist 14 (45px tall), `#5b5b5b` placeholder, no border, no radius. `.form-label` 16px, 8px above the control; `.form-required` for the red asterisk. `.checkbox-field`: 20px square, 1px `#363636` border. Fields sit in a `#b4cdf5` panel (`24px 32px` padding) with 24px gaps. Textarea (`.input-field-textarea`) height 168px. The Home "Connect with us" section (`<ConnectSection>`) is built from these: heading + emails on the left, the blue panel (716px wide) on the right; the form posts (fetch) to `PUBLIC_CONTACT_FORM_ACTION` and is blocked with a message when it is unset. Required fields are checked on submit: the field gets a 1px `#e80e2f` outline and `.form-error` (Geist 14, `#e80e2f`) appears below it; the error clears when the person edits the field. On success the form is replaced by the success message. The contact emails are `mailto:` links that turn brand blue (`#0963f3`) on hover and focus. Errors, success and hover are project specs, not in the Figma file.

### Tabs

Geist Medium 16, `12px` vertical padding, 1px bottom border: `#0438bc` (and text) when active, `#d7d7d7` when not.

### Cards

`<WhyUsCard icon title description tone decor />`: 593px tall (min 420 on mobile), beige (`#f2e6d3`) at rest, white on hover, 1px `#c3c3c3` border, icon tile (50px, 8px radius, 1px black border), `.heading-h4` title, `.text-body` description in `foreground-muted`. Decorative gradient SVGs (`/public/images/why-us/`) are placed at the top via the `decor` prop and clipped by the card.

`<TestimonialTicket quote name role image stat />`: light beige (`#f2e6d3` at 50% over white) ticket, 1312 x 362 at desktop. Photo 267 x 314 (image scaled to the width, top aligned), quote `.text-lead`, name Geist SemiBold and role in `foreground-muted`, a dashed divider (`/public/images/testimonials/divider.svg`, stretches to the card height) and the stat (`.text-stat` in a 98px box + `.text-body` label) bottom aligned to its right. From 1200px two triangular notches (35.8px wide, 31px deep, centred 359px from the right edge) are cut into the top and bottom edge over the divider with `clip-path`; below 1200px it stacks with a dashed rule (not in the design).

`<CompanyCard logo name description />`: white, `#cfcfcf` border, 16px padding, 307px min height, logo top and text bottom. Hover / focus: `#b4cdf5` fill with the border blending in (Figma's blue Dots card); the text weight does not change. Text: Geist 16 / 24, name Regular, description Light, tracking -0.08em. The hover is the project's reading of the blue card, not a separate Figma state.

Company cards are square-cornered, `16px` padding, 307px tall: white with a `#cfcfcf` border, `#f2e6d3`, or `#b4cdf5` fill. Feature cards are `593px` tall in a three-column grid with `16px` gap.

---

## Radius

| Token / class | Value | Use |
| --- | --- | --- |
| `--radius-none` | 0 | Cards, inputs, tabs |
| `--radius-icon` / `rounded-icon` | 8px | Icon tile |
| `--radius-tag` / `rounded-tag` | 50px | Solid tag |
| `--radius-button` | 43.733px | Button label |
| `--radius-nav` / `rounded-nav` | 110px | Navbar pill |

---

## Structure

Always wrap page content in `<Container>` (`src/components/ui/Container.astro`), never hand-written `padding-global` + `container-*` divs.

| Class | Value | Use |
| --- | --- | --- |
| `.padding-global` | 20px; 32px from 768px; 64px from 1200px | Horizontal gutter |
| `.container-xlarge` | max 1312px | Page content (the design's 1440 frame minus 64px gutters) |
| `.section-padding` | 80px | Default section vertical padding |
| `.section-padding-lg` | 100px | "Why us" |
| `.section-padding-sm` | 60px | Testimonials, footer |

Breakpoints: `xsmall` 480, `small` 768, `medium` 992, `large` 1200, `xlarge` 1440. Build mobile first. Spacing uses Tailwind's 4px scale; every design gap is on it (4, 8, 12, 16, 24, 32, 40, 60, 72, 80).

---

## Text wrapping

Headings, paragraphs, list items, quotes, captions and labels use `text-wrap: pretty` (base layer in `global.css`), so the last line never holds a single word. Short two-line headings where `pretty` leaves a widow get `text-balance` (e.g. the stat band call-to-action title). Line breaks written into content (`\n` in pre-line headings such as "Building for / tomorrow.") are intentional and stay.

## Effects

Scroll animations use `fd-animate` attributes (engine and full list in `src/animations/initAnimations.js`):

- Headings (`h1`/`h2`, including article body headings): `fd-animate="heading-anime"`, a split-text reveal where letters slide up inside each word.
- Everything else: `fd-animate="fade-in-bottom"` on a single element, or `fd-animate="child-fade-in-bottom"` on a wrapper so each direct child fades in on its own. A child with its own `fd-animate` (e.g. the heading inside a tag + heading wrapper) keeps its own animation.
- Items that scroll into view together play in page order (tag, heading, text, button, cards); a heading holds the next item back slightly. Everything on screen at load plays as the first sequence.
- Card titles move with their card; they are not split.
- Start states only apply under `html.fd-anim`, which is not set for visitors who prefer reduced motion (they see everything immediately).

Lenis provides smooth scroll (`src/scripts/smooth-scroll.js`). Number roll-ups use `data-odometer` (`src/scripts/odometer.js`).

**Number odometer:** add `data-odometer` to any element whose text is a number (`<p class="text-stat" data-odometer>92%</p>`) and each digit rolls to its value when the element scrolls into view (`src/scripts/odometer.js`, loaded once in `Layout.astro`; optional `data-odometer-duration="3"` in seconds, default 2.5). Non-digits (`%`, `×`, `,`, `$`) stay static, screen readers get the real text, and reduced-motion users see the final number. The element's size and position are unchanged by the animation. Used on the About stats (80, 56) and the testimonial stats (92%, 3×). The motion is a project spec, not taken from Figma. The only shadow in the design is the soft one on form fields (`.input-field`); do not add others.

---

## Open questions

Items the design does not settle, to confirm with the designer:

1. **Hover and focus states**: none in the file besides the button arrow motion. Inputs use a 2px `#0438bc` focus outline (assumed).
2. **Font on one heading**: "Recent investments" (node `72:1559`) uses PP Kyoto Thin; every other heading uses Zodiak Light. Treated as a design inconsistency; built as Zodiak Light unless told otherwise.
3. **Letter-spacing on company card copy** varies between -0.03em and -0.08em across cards in the same grid; built as -0.03em.
4. **Footer "Website by"** credit text uses Helvetica Neue in the file; built in Geist.
5. **Copy mismatches** in the design: "NourthStar", "Hark Capital", footer links "Our Solutions / About Us / Recent Transactions" that have no matching page.
