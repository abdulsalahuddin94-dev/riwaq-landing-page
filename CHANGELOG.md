# Changelog

## 2026-12-07 · First version of the Riwaq website · @abdulsalahuddin94-dev
- **What:** One-page B2B site selling Riwaq to hotels, white label. Sections: hero (Live Board + housekeeper phone), the three products (dashboard, housekeeper app, guest room page), Live Board with the 3D map, AI (Ai Autopilot, Ai Vision, Ask Ai), Front Desk calendar, guest request flow (QR → items → housekeeper → bill), wristbands and SOS, team and reports, white label, rollout steps, FAQ, demo request form. 15 real screenshots captured from the dashboard and Eman's staff app and guest page (`public/screens/`, refresh with `scripts/capture-screens.cjs`).
- **Why:** Abdul wants a website about the system itself, aimed at hotels as buyers, in its own Lovable project so he can edit the design there.
- **Decisions:** Brand on the site is Riwaq; the product is sold white label (Abdul). Product changes must be reflected on this site (Abdul, rule in `CLAUDE.md`). Palette follows the product (navy, Gulf blue, orange) with the Riwaq arch mark; Fraunces for headings, Inter for text. Same Card and token rules as the product; one addition, `--space-section` (2 × 32px) between page sections. The demo form isn't connected to an inbox yet (`CONTACT_EMAIL` in `landing.tsx` is empty, so it says so instead of pretending to send).
- **PR:** none (pushed to `main`)
