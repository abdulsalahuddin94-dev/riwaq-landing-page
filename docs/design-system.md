# Design system (website)

Same rules as the Riwaq product repos (PD-10 one component per job, PD-11 one set of tokens and one Card). Tokens live in `src/styles.css`.

## Colour
| Token | Use |
|---|---|
| `--navy`, `--navy-deep` | Text, header, dark sections (`--coastal-gradient`) |
| `--sky` | Eyebrows on light sections |
| `--orange` (`--primary`) | The one action colour (buttons). Navy text on it, never white |
| `--orange-soft` | Feature icon tiles |
| `--sand`, `--brass` | Riwaq mark, eyebrows and AI names on dark sections |

## Type
Fraunces (`--font-display`) for `.display` and `.h1`; Inter (`--font-sans`) for everything else. Sizes: `--fs-display`, `--fs-h1`, `--fs-h2`, `--fs-h3`, `--fs-body-lg`, `--fs-body`, `--fs-caption`, `--fs-eyebrow`.

## Spacing and surfaces
8 / 16 / 32 (`--space-1/2/3`), `--space-half` 4px for tight inline gaps, `--space-section` (2 × `--space-3`, 48px on phones) between page sections. Card radius 24px, inset 16px, control 12px, pill 999px.

## Components
| Job | Component |
|---|---|
| Any card, panel, tile | `Card` (`src/components/ui/card.tsx`): `variant="inset"`, `padding`, `tone="media"` (screenshot frame), `tone="dark"` (on navy sections) |
| Dashboard screenshot | `BrowserShot` (`src/components/site/screens.tsx`), a `Card tone="media"` with a browser bar |
| Phone screenshot | `PhoneShot` (the capture already includes the phone frame) |
| Button / link button | `Button` (`src/components/ui/button.tsx`) with `.btn-pill` |
| Section with heading | `Section`, `SectionHead`, `FeatureList` (`src/components/site/section.tsx`) |
| FAQ | `Accordion` (`src/components/ui/accordion.tsx`) |
| Text input | `TextField` (`src/components/site/fields.tsx`, `.ds-input`) |
| Multi-line input | `TextAreaField` (same file) |
| Toast | `sonner` `Toaster` in `__root.tsx` |
