# Design system (website)

Same rules as the Riwaq product repos (PD-10 one component per job, PD-11 one set of tokens and one Card). Tokens live in `src/styles.css`.

## Colour
| Token | Use |
|---|---|
| `--navy`, `--navy-deep` | Text, header, dark sections (`--coastal-gradient`) |
| `--sky` | Eyebrows on light sections |
| `--orange` (`--primary`) | The one action colour (buttons). Navy text on it, never white |
| `--orange-soft` | Feature icon tiles |
| `--sand`, `--brass` | Eyebrows on dark sections |
| `--ink`, `--paper` | Text and page canvas of the v2 site |
| `--signal` | Only for live / IoT things: geofences, wristbands, live dots |

## Type
- Line height: Arabic display and headings use 1.45 (hero 1.5) because dots, hamzas and descenders collide at tight leading; English display 1.0–1.04. `text-wrap: pretty` on text, `balance` on headings.
- `--header-h` (72px) is the header token; sticky things sit under it.
Unbounded (`--font-display`) for display English; Alexandria, or Thmanyah Serif Display when installed (`--font-display-ar`), for display Arabic; Readex Pro (`--font-sans`) for all text in both languages. Arabic never uses outlined (stroked) text. Sizes: `--fs-*` plus `.x-giant` / `.x-h1` / `.x-h2` clamps in `src/styles.css`.

## Motion
Scroll-linked through `useScrollVar` (writes `--p` 0→1 on the element) and `useInView` (adds `is-in`) in `src/components/site/motion.ts`. Every animation sits in `prefers-reduced-motion: no-preference` or reads the `rest` value, and the hero video pauses on its poster under reduced motion.

## Spacing and surfaces
8 / 16 / 32 (`--space-1/2/3`), `--space-half` 4px for tight inline gaps, `--space-section` (2 × `--space-3`, 48px on phones) between page sections. Card radius 24px, inset 16px, control 12px, pill 999px.

## Components
| Job | Component |
|---|---|
| Any card, panel, tile | `Card` (`src/components/ui/card.tsx`): `variant="inset"`, `padding`, `tone="media"` (screenshot frame), `tone="dark"` (on navy sections), `tone="photo"` (full-bleed photo card) |
| Dashboard screenshot | `BrowserShot` (`src/components/site/screens.tsx`), a `Card tone="media"` with a browser bar |
| Phone screenshot | `PhoneShot` (the capture already includes the phone frame) |
| Button / link button | `Button` (`src/components/ui/button.tsx`) with `.btn-pill` |
| Page sections | `src/components/site/landing.tsx` (`x-*` classes); copy in `copy.ts` |
| Tabs | `Tabs` (`src/components/ui/tabs.tsx`); the Products section drives it from scroll (`.x-products.is-pinned`, sticky stage, `--p` progress line) |
| FAQ | `Accordion` (`src/components/ui/accordion.tsx`) |
| Text input | `TextField` (`src/components/site/fields.tsx`, `.ds-input`); `error` shows inline `.ds-field-error` text in the page's language (forms use `noValidate`) |
| Multi-line input | `TextAreaField` (same file) |
| Toast | `sonner` `Toaster` in `__root.tsx` |
| Header | Floating glass pill bar (`.x-header-bar`); links in one pill track, the section in view gets the ink pill (`aria-current`). Under 1100px a menu button opens a `Sheet` (`src/components/ui/sheet.tsx`, `.x-menu`) |
| Reasons list | `Card` per reason with a round ink icon (`.x-reason`), used by "Built for Gulf resorts" |

## Logo (Abdul, 2026-12-08: direction B2 from Google Flow, redrawn as SVG)
- Mark: `public/riwaq-mark.svg`, traced 1:1 from Abdul's B2 image by laying the SVG over it. A front pointed arch in ink `#0C1526`; a second ink arch behind it, whose top runs under the front arch; and a lit arch further back that the front arch cuts in two, deeper orange `#D6681A` inside and `#E3801F` outside. Uniform flat-cut strokes (43 on a 512-wide box), no fills. The overlap is the logo: don't tidy it into separate full arches.
- `public/favicon.svg` is the same mark, with the ink strokes turning light in a dark browser theme. `favicon.ico` and `apple-touch-icon.png` are rendered from it.
- Lockups (EN, AR, bilingual with "SMART HOSPITALITY OS", app icons) are PNGs in the project files under `riwaq-website/logo/`. Wordmark type: Unbounded 700 (Latin) and Alexandria 800 (Arabic).
- Don't recolour the arches or redraw the curves; change the SVG only to match a new approved image. On dark backgrounds the ink arches become `#F4F6FA`.
