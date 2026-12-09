# Screens on the site

Every product picture on the site is a real screenshot of the product, in `public/screens/`. When the dashboard, the housekeeper app or the guest page changes, re-capture the screens it touches and check the copy next to them.

How to refresh: see the header of `scripts/capture-screens.cjs` (run both product apps locally, then `node scripts/capture-screens.cjs`, or `ONLY=dashboard-front-desk node scripts/capture-screens.cjs` for one).

| File | Captured from | Used in (landing.tsx) |
|---|---|---|
| `dashboard-live-board.webp` | riwaq-hotel `/app/board` | Hero, AI (Ask Ai), Desktop, og:image |
| `dashboard-3d-map.webp` | riwaq-hotel `/app/board` → Map | (spare) |
| `dashboard-3d-map-wing.webp` | riwaq-hotel `/app/board` → Map → Lagoon Wing | Live Board |
| `dashboard-room-drawer.webp` | riwaq-hotel `/app/board` → room 105 | White label |
| `dashboard-front-desk.webp` | riwaq-hotel `/app/front-desk` | Products, Front Desk, Desktop |
| `dashboard-assignments.webp` | riwaq-hotel `/app/assign` | AI (Ai Autopilot), Desktop |
| `dashboard-team.webp` | riwaq-hotel `/app/team` | Team & reports, Desktop |
| `dashboard-reports.webp` | riwaq-hotel `/app/reports` | Team & reports, Desktop |
| `dashboard-users.webp` | riwaq-hotel `/app/users` | Desktop |
| `app-rooms.webp` | hotel-hearth-ops `/housekeeper` (Rooms tab) | Hero phone |
| `app-wristband-pairing.webp` | hotel-hearth-ops sign-in → band paired | Wristbands & safety |
| `app-guest-requests.webp` | hotel-hearth-ops Requests tab | Guest requests |
| `app-me-sos.webp` | hotel-hearth-ops Me tab | Wristbands & safety |
| `app-room-ai-inspection.webp` | hotel-hearth-ops room 316 | Products, AI (Ai Vision) |
| `guest-room-page.webp` | hotel-hearth-ops `/guest/r105` | Products, Guest requests |
| `guest-items.webp` | hotel-hearth-ops `/guest/r105` → Housekeeping | Guest requests |

The **Desktop** section (`Desk` in landing.tsx) shows the six sidebar pages in a pinned window, in sidebar order. If the dashboard sidebar gains, loses or reorders a page, update `t.desk.pages` and `DESK_SHOT` together.

On phones, the same section is a non-pinned carousel: swipe or select a page, read its description, and tap its full screenshot to zoom. All six pages remain available in both languages. The mobile presentation reads the same page list and screenshot mapping as desktop.

In **Three screens. One truth.**, each visible dashboard, housekeeper and guest screenshot opens its original full capture in an image viewer. Supports wheel/pinch zoom, drag to pan, zoom/fit controls, and dismissal by close button, backdrop or Escape. Viewer controls follow the page language; opening a new image resets its zoom.

## Claims to keep in step with the products
- Housekeeper app languages (today: English + Hindi).
- Sign-in: job → photo → 4-digit PIN; shared Android phones.
- AI names: Ai Autopilot (assignments, moves a room once per shift, manager can undo), Ai Vision (4 guided photos), Ask Ai (assistant + morning briefing).
- Guest page categories: Housekeeping, Something not working, Front desk, Emergency (manager + security only). No in-room dining.
- Items are Included or Paid; paid items post to the room bill; the housekeeper never sees prices.
- Status dimensions: housekeeping, occupancy, maintenance, availability are separate.

## Photos and media (not screenshots)
| File | Source | Used in |
|---|---|---|
| `public/media/band-spin.mp4` + `band-spin-poster.jpg` | EmG38/hotel-hearth-ops `src/assets/video/` (wristband studio clip) | Hero |
| `public/photos/resort-twin.webp` | riwaq-hotel `public/maps/resort-overview.webp` (3D render; re-copy after a Blender change) | 3D twin |
| `public/photos/*.webp` (najdi-walk, fort-tower, courtyard-dusk, palm-garden, room-heritage, royal-terrace, majlis-night, courtyard-dawn) | riwaq-hotel `src/assets/photos/` | System cards, contact |
