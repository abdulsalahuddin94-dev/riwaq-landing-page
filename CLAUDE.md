# CLAUDE.md

This repo is the **Riwaq (رِواق) marketing website**: a B2B site that sells the Riwaq hotel operations system to hotels and resorts. It is not the product. Front-end only, no backend. Synced with Lovable (`main` → Lovable).

Owner: **@abdulsalahuddin94-dev** (Abdul). Abdul writes in Egyptian Arabic; reply to him in Arabic. Code, commits, docs and site copy are in English.

## What the site sells (the three products)
| Product | Repo | Where it shows on the site |
|---|---|---|
| Manager & front desk dashboard (Live Board, 3D map, Front Desk calendar, Assignments, Team, Reports, Users) | `abdulsalahuddin94-dev/riwaq-hotel` | Hero, Products, Live Board, AI, Front Desk, Team & reports, White label |
| Housekeeper phone app (face + PIN sign-in, wristband pairing, rooms, AI photo inspection, requests, SOS) | `EmG38/hotel-hearth-ops` (`/housekeeper`) | Hero phone, Products, AI, Guest requests, Wristbands & safety |
| Guest room page (QR in the room: housekeeping, something not working, front desk, emergency) | `EmG38/hotel-hearth-ops` (`/guest/:roomId`) | Products, Guest requests |

## Rule: product changes must reach this site (Abdul, 2026-12-07)
This site is what sells the service, so **any change to the dashboard, the housekeeper app or the guest page must be reflected here**: copy, feature lists, FAQ and screenshots. When you finish work in one of those repos, check `docs/screens.md` and `src/components/site/landing.tsx`, then update the site in the same session (or tell Abdul it still needs doing). Re-capture screenshots with `scripts/capture-screens.cjs`.

## Positioning
- **Not software, a complete system (Abdul, 2026-12-08).** Riwaq is sold as an integrated operating system built on IoT (wristbands and gadgets, room sensors), geofencing, employee management and AI, and we are responsible for turning the resort into a **3D digital twin**. It is the hotel's **first step into digital transformation**. Lead with **No more paperwork**. Never call it "an app" or "a product".
- The site is **bilingual**: English at `/`, Arabic at `/ar` (right-to-left, one language per page). All copy lives in `src/components/site/copy.ts`; change both languages together.
- Brand on this site: **Riwaq**. The product itself is **white label**: each hotel gets it under its own name, logo and colours. That's why the showcase hotel **Marsa Dhahab** (fictional) shows no Riwaq branding inside the dashboard and apps.
- Always say Marsa Dhahab is a fictional showcase property. No invented clients, testimonials, logos or numbers presented as real results.
- Only claim what the products actually do. Check the product repos before adding a feature claim (for example: housekeeper app languages are English + Hindi today, not Arabic).
- AI features are named **Ai Autopilot**, **Ai Vision**, **Ask Ai**. The role is **Housekeeper**. There is no supervisor role (AI photo inspection replaces it). In-room dining is not offered.

## Design system (same rules as the product repos)
- **Look (2026-12-08, Abdul: "from the future", reference: a UI video with giant Arabic type).** Paper-white canvas, ink type set huge (Unbounded / Alexandria for Arabic, Readex Pro for text), the product orange as a highlighter, cyan `--signal` only for live/IoT things. Motion is scroll-linked (`src/components/site/motion.ts`) and must stop under `prefers-reduced-motion`. Arabic never uses outlined text (the joins show).
- **One component per job (PD-10).** Use `src/components/ui/*` and `src/components/site/fields.tsx` (`TextField`, `TextAreaField`). Never add a native `<input>`, `<select>` or `<textarea>` in a page; add the field to `fields.tsx` first.
- **Tokens and the one Card (PD-11).** Spacing 8 / 16 / 32 (`--space-1/2/3`, `--space-half` 4px for tight inline gaps, `--space-section` = 2 × `--space-3` between page sections). Every card, panel, tile and screenshot frame is the `Card` from `src/components/ui/card.tsx` (`.ds-card`): radius `--radius-card` 24px (`variant="inset"` 16px), one border, one shadow, 16px padding. Never give a card its own radius, border, shadow or padding; change the token in `src/styles.css`.
- No inline `style={{}}` in components: add a class in `src/styles.css`.
- Status is never colour alone. Decoration (reveal-on-scroll) stops under `prefers-reduced-motion`.
- See `docs/design-system.md`.
- The impeccable skill is vendored in `.claude/skills/impeccable` (Abdul, 2026-12-08). Run `/impeccable critique` or `/impeccable polish` on a section before pushing UI changes.

## Every change you finish must
- Update `docs/` if it touches them, and add an entry at the top of `CHANGELOG.md` (what, why, who asked).
- Pass `npx tsc --noEmit` and `bun run build`.
- Push straight to `main` (Abdul's workflow for this repo); never force-push or rewrite pushed history (Lovable).

@AGENTS.md
