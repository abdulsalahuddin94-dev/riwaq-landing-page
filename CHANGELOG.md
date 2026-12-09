# Changelog
- **2026-12-09 · Smooth page scrolling** — mouse-wheel scrolling now glides (Lenis), off under reduced motion; dialogs and carousels keep native scroll (Abdul).
- **2026-12-09 · Phones: image viewer fills the whole screen** — zoom now uses the full screen instead of a small box (Abdul).

## 2026-12-09 · Manager's desktop: swipeable on phones · @abdulsalahuddin94-dev
- What: the previously hidden section now shows all six dashboard pages in a mobile swipe carousel, with page selection, previous/next controls, matching descriptions and tap-to-zoom screenshots. Desktop presentation is unchanged.
- Why: Abdul wanted an acceptable phone presentation without squeezing the desktop layout into a narrow screen.

## 2026-12-09 · Product screenshots: open, zoom and inspect · @abdulsalahuddin94-dev
- What: screenshots in the three-screen section open in an accessible image viewer, with pinch/wheel zoom, panning, zoom/fit controls, and close by ×, backdrop or Escape in both languages.
- Why: Abdul wanted customers to inspect the screenshots, especially on mobile, without leaving the site.

## 2026-12-09 · Phones: every tap flips the card
- What: tapping a flip card now toggles it — one tap shows the old habit, the next tap shows the Riwaq way. The 2s auto-revert is gone. Why: Abdul wanted the card to flip on every tap.

## 2026-12-09 · Flip cards flip as soon as they are in view
- What: first-flip delay cut from ~2s to 0.3s (+0.15s per column). Why: Abdul scrolled past before they flipped.

## 2026-12-09 · Flip cards: readable first, hover/tap to look back, phone carousel
- What: each card waits about 2s before its first flip; hovering (desktop) turns it back to the old habit; on phones the cards are a swipeable carousel and a tap shows the old habit for 2s, then it flips back by itself.
- Why: Abdul could not read the cards before they flipped.

## 2026-12-09 · "No more paperwork": flip cards
- What: replaced the strike-through stage with six cards. The front shows the old habit faded with a ✕; as each card enters view it flips to the Riwaq replacement with its icon. Reduced motion shows only the Riwaq side.
- Why: Abdul asked to try idea 2.

## 2026-12-09 · "No more paperwork": one habit at a time, struck out on scroll
- What: the before/after table is now a pinned stage. Each old habit shows in giant type, an orange line strikes through it as you scroll, then the Riwaq replacement takes its place (6 steps, counter 01/06). Both languages; reduced motion gets a plain list.
- Why: Abdul picked idea 1 of 4 for a stronger section.

## 2026-12-09 · System cards on phones: photo on top, framed on its subject · @abdulsalahuddin94-dev
- **What:** On phones (≤767px) each system card shows its photo as a 4:3 frame at the top, fading into the ink where the text starts, instead of a portrait crop behind the text. Each photo has its own focal point (`data-photo` + `object-position`), so the subject stays in frame: the hand taking a band from the dock, the fenced resort, the twin, the bed with the Ai Vision ticks next to the phone taking the photo, and the phone scanning the room QR.
- **Why:** Abdul: on mobile the photos didn't say anything. Card 4 showed only a hand with a phone (no inspection) and card 5 hid the QR.
## 2026-12-09 · Desktop section: the cyan highlight ring is gone · @abdulsalahuddin94-dev
- **What:** The cyan pill outline that sat on the sidebar item of the page being shown inside the Desktop section's mockup is removed (`x-desk-ring` in styles.css, its element in `Desk`). The window frame, the captures and the numbered list are untouched.
- **Why:** Abdul: «شيل الفريم ده».
- **PR:** none (pushed to `main`)

## 2026-12-09 · Guest QR card back in "The system" · @abdulsalahuddin94-dev
- **What:** "The system" has a fifth card again: Guest experience, «Guests ask. Rooms answer.», with the Flow photo of a guest scanning the room QR (`/photos/sys-guest-qr.webp`). Leads now say five layers. The stacked-card offset got a fifth step.
- **Why:** Abdul asked why the photo was removed (it went with the 6 → 4 cards cut on 2026-12-08) and chose to bring it back as a fifth card.
- **Check:** every claim matches the guest page (QR page in the hotel's brand, housekeeping / repair / front-desk asks incl. taxi, paid items on the folio).
- **PR:** none (pushed to `main`)

## 2026-12-08 · Paperless swipe tiles: compact · @abdulsalahuddin94-dev
- **What:** The phone tiles no longer stretch: the old item (small, struck through) sits right above the new one, split by a thin line, and each tile is only as tall as its text (80% wide, next tile peeking).
- **Why:** Abdul: the tiles had a big unexplained white gap («فيه فراغ ابيض كبير مش مفهوم»).
- **PR:** none (pushed to `main`)

## 2026-12-08 · "No more paperwork" swipes on phones · @abdulsalahuddin94-dev
- **What:** On phones (≤767px) the six before → after rows are a horizontal row of tiles with scroll-snap; the next tile peeks in. The "Before / After" header is hidden there (each tile shows ✕ old / ✓ new). Tiles use only the card tokens. Also fixed a stray `}` from the previous commit that broke `bun run build`.
- **Why:** Abdul: the list took too much vertical space; he asked for swipe left and right.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Hide the desktop section on phones · @abdulsalahuddin94-dev
- **What:** The "manager's desktop" section (`#desktop`) is hidden at ≤767px; the square-crop rules made for it are removed.
- **Why:** Abdul: «اخفي السكشن ده من التلفون لأنه مش بيوضح اي حاجة».
- **PR:** none (pushed to `main`)

## 2026-12-08 · Mobile layout pass · @abdulsalahuddin94-dev
- **What:** Phones (≤767px) reviewed section by section at 390 and 360 px, English and Arabic.
  - **Hero:** fills the screen; the 3D band now stands behind the first line, in the empty space at the end of the words. Line 1 is drawn with `mix-blend-mode: difference`, so it stays dark on paper and turns light where it crosses the band: no letter is ever hidden (Arabic included). Line 2 keeps its highlighter and stays clear of the band. Buttons go full width.
  - **Manifesto:** 22px instead of 28px display type, one section gap of padding (it was five screens long).
  - **Desktop section:** the window is cropped square and zoomed to the sidebar and first column, so the screenshot can be read; the sidebar ring scales with it.
  - **Products → dashboard:** the Live Board fills the stage height (cropped top-left) instead of a small 16:10 thumbnail with empty space under it.
- **Why:** Abdul: «ظبط نسخة الـ mobile علشان شكلها عشوائي جداً… البريسلت في نسخة الموبيل ممكن تظهر في ضهر الكلام».
- **PR:** none (pushed to `main`)

## 2026-12-08 · Logo: B2 overlay-matched · @abdulsalahuddin94-dev
- **What:** A second, tighter trace of `riwaq-mark.svg`, made by laying the SVG over Abdul's B2 image until the strokes coincide.
  - The orange arch now emerges right against the front arch's shoulder and bends as in B2.
  - The front arch has B2's narrow pointed apex.
  - The second ink arch runs up under the front arch.
  - It keeps the colours sampled in the previous entry.
- **Also changed:** `favicon.svg`, `favicon.ico` and `apple-touch-icon.png` are re-rendered.
- **Why:** Abdul: «الشعار مش مطابق 100%».
- **Note:** The lockup PNGs in the project files were made from the previous trace and need re-exporting.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Logo traced to match B2 exactly · @abdulsalahuddin94-dev
- **What:** `riwaq-mark.svg` was redrawn from Abdul's B2 crop by measuring each stroke. It is an ink pointed arch with its inner line, plus an orange arch stepping out behind it on the right, in the two oranges sampled from the image. The favicons, apple touch icon and lockups were regenerated from it.
- **Why:** Abdul said the first redraw wasn't a 100% match.
## 2026-12-08 · Footer wordmark fades out towards the bottom · @abdulsalahuddin94-dev
- **What:** The big «RIWAQ» / «رواق» in the footer is now painted with a vertical gradient clipped to the letters: full orange at the top, 20% orange at the bottom (`src/styles.css`, `.x-footer-word`).
- **Why:** Abdul wanted the wordmark to sink into the footer instead of sitting at full strength.
- **Decisions:** `color-mix(in oklab, var(--orange) 20%, transparent)` for the faint end, so the token stays the single source of colour; `background-clip: text` keeps it one gradient over both languages.
- **PR:** none (pushed to `main`)

## 2026-12-08 · New Riwaq logo · @abdulsalahuddin94-dev
- **What:** A new mark: a portico of three pointed arches receding into depth, with the last one lit in orange. Abdul picked direction B2 from a Google Flow round, and it was redrawn by hand as a clean SVG (`public/riwaq-mark.svg`). It is used in the site header, `favicon.svg` (which turns light in a dark browser theme), `favicon.ico` and the new `apple-touch-icon.png`. Lockups and app icons are in the project files.
- **Why:** Abdul wanted a more professional logo than the crenellated arch.
- **Decisions:** Strokes only, in ink and orange, so the mark reads at 16px. The rules are in `docs/design-system.md` §Logo.
- **PR:** none (pushed to `main`)

## 2026-12-08 · New section: the manager's desktop, pinned while scroll walks the sidebar · @abdulsalahuddin94-dev
- **What:** A new section after Screens, «One desk runs the whole resort» («مكتب واحد يدير المنتجع كله»).
  - It pins under the header, and scrolling steps through the dashboard's six sidebar pages (Live Board, Front Desk, Assignments, Team Progress, Reports, Users) inside a desktop window.
  - The list beside the window shows which page is on, with one line on what it does. A cyan live ring moves to that page's item in the screenshot's sidebar. Clicking a page jumps to it.
  - On phones the list becomes chips with the text under the window.
  - Under reduced motion it does not pin, and clicking switches pages.
  - Copy is in English and Arabic.
- **Screens:** I re-captured the five dashboard pages from the latest riwaq-hotel `main` and added `dashboard-users.webp`. `scripts/capture-screens.cjs` now also captures Users, accepts `CHROME_PATH` and `PYTHON`, and runs Python with `-E` (not `-I`) so a user-installed Pillow is found.
- **Why:** Abdul asked for a section that shows the desktop app and stops on scroll to show the sidebar pages.
- **PR:** none (pushed to `main`)

## 2026-12-08
- Arabic «المنظومة»: kashida up to 8, eased (a clipped-bar version broke the letters and was reverted) (Abdul).

## 2026-12-08 · 3D twin: geofence dashes removed, live dots are now travel arrows · @abdulsalahuddin94-dev
- **What:** The dashed geofence outlines are gone from the 3D twin section, and the three live position dots are Google Maps–style chevron arrows (`WALKER_ARROW` in `landing.tsx`) that turn to face where they are heading (`offset-rotate: auto`). They are then made smaller (2.79em of the map type, ~20px wide on a 1280 screen) and slower (34s / 44s / 26s around their paths).
- **Why:** Abdul asked to remove the dotted lines in that section and make the circles look like the Google Maps arrows, then asked for the arrows smaller and the movement slower because the speed was not believable.
- **Decisions:** The orange pulse rings stay (they read as a radar ping, not a marker). With motion reduced the arrows keep static spots through `transform`, so the base rules sit above the animated block.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Arabic hero: same composition as English — kashida line, indented line 2, band crossing both · @abdulsalahuddin94-dev
- **What:** Arabic hero line 1 is stretched with kashida inside «منتجعك» only («أدِر مـنـتـجـعك»), line 2 is set a step smaller (`0.9em`) so it ends short of the band's side and reads indented like the English line 2, and the whole Arabic desktop composition is measured in `em` (title `max-width: 7.69em`, band `width: 2.79em`, `inset-inline-end: -0.89em`).
- **Why:** Abdul wanted the Arabic hero to feel exactly like the English one — line 2 indented the same way, and the band crossing the line above and the line below.
- **Decisions:** Kashida only where a letter joins forward: «أدِر» keeps none (Abdul: those letters do not take it). 2.79em of the Arabic type lands on the same pixel width as English's `clamp(200px, 25vw, 380px)`, so the band stays the same size in both languages. Measured at 1024, 1280, 1590 and 1920 wide: the band crosses 21% of line 1 and 32% of line 2 at every width. English and phones untouched.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Arabic hero mirrors English exactly; line 2 is «بدون أي أوراق.» · @abdulsalahuddin94-dev
- **What:** Arabic hero line 2 changed from «بلا ورق.» to «بدون أي أوراق.», and on tablet/desktop the Arabic title and band now use the same rules as English (86% title width, band at the end of the lines, full size), mirrored to the left.
- **Why:** Abdul wanted the Arabic lines to match the English ones in size, and the band to jump to the other side when switching language.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Arabic hero: the band is back to full size, moved left; Arabic title a step smaller · @abdulsalahuddin94-dev
- **What:** The Arabic hero band is the same size as the English one again (25vw, not 8vw) and moved left so it stands where the end of the «ك» meets the «ق»: its edge just crosses the end of the ك and its body runs between the two lines. The Arabic hero title is a step smaller (`--ar-hero-fs`: up to 136px instead of 168px).
- **Why:** Abdul wanted the band moved, not shrunk, so it has the same feel as the English site, and asked for slightly smaller Arabic type.
- **Decisions:** Offset is still type-relative (100% − 6.9 × font-size − half the band width); checked at 1024, 1590 and 1920 wide. English and phones untouched.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Arabic hero: the band now sits in the gap between the «ك» and the «ق» · @abdulsalahuddin94-dev
- **What:** On tablet and desktop the Arabic hero band moved into the empty space between the two lines of the title: its two ends now sit between the end of the «ك» of «أدِر منتجعك» above and the «ق» of «بلا ورق.» below, and it covers neither letter (measured 0% of the ك, 0.3% of the ق). It is smaller too — about 8vw wide instead of 25vw — because the gap between the two letters is only ~119px at desktop size.
- **Why:** Abdul asked for the band's ends to be between the end of the ك above and the ق below («عايز السوار يتحرك بحيث يكون أطرافة بين نهاية حرف الـ ك فوق و حرف الـق تحت»).
- **Decisions:** The offset stays a `calc()` built from the type — the band's centre is put at the gap between the two letters (100% − 5.893 × font-size − half the band width) — so it holds as the viewport changes; checked at 1024, 1280, 1590 and 1920 wide. English and phones are untouched.
- **PR:** none (pushed to `main`)

## Arabic hero: band nudged left (factor 4.22 → 4.45) to cross the ك edge and the ق tail (Abdul)


## 2026-12-08 · Arabic hero: the band crosses the «ك», like the English one crosses the «t» · @abdulsalahuddin94-dev
- **What:** On tablet and desktop the Arabic hero band moved back onto the title, to the left, so its drawn edge runs through the «ك» of «أدِر منتجعك» and its body sits over the end of «بلا ورق.» — the mirror of the English hero, where the band's edge hides the «t» of "resort". Measured: it covers 80% of the ك (the English band covers 82% of the t), and it holds at 1024, 1280 and 1590 wide.
- **Why:** Abdul asked for the band to sit at the ك and the ق on the left, exactly where it sits in English, and then for it to cross the ك the way the English band crosses the t.
- **Decisions:** The offset is a `calc()` in `src/styles.css` worked out from the type (the line's end is at 100% − 5.98 × font-size, and the edge must reach 1.76 × font-size past it), so it tracks the letter as the viewport changes; the 5.98 needs re-measuring if line 1's wording changes. English and phones are untouched.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Arabic hero: the band no longer hides «منتجعك» · @abdulsalahuddin94-dev
- **What:** On tablet and desktop, the Arabic hero band moved from the middle of the title into the empty corner under «أدر», beside «بلا ورق.». Every letter of «أدر منتجعك» is visible now.
- **Why:** Abdul pointed out that the ج in «منتجعك» was hidden behind the band, so the word couldn't be read.
- **Decisions:** The English hero is unchanged; the band there sits at the end of the lines and only touches the last letters. Phones are unchanged; the band stands above the title.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Band: top-left highlight on the spun metal · @abdulsalahuddin94-dev
- **What:** Added a softbox to the band's reflection studio, near the viewer and up to the left. With model v3 (`5748548`), the spun face now catches a bright top-left highlight, as in the band film, instead of reading flat.
- **Why:** Abdul asked for a light reflection on the metal like the film, with the light coming from the top left.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Wristband model v3: looks like the band film · @abdulsalahuddin94-dev
- **What:** New `public/models/riwaq-band.glb` (512 KB, Draco, 16.8k triangles), modelled after `public/media/band-spin.mp4`.
  - The module is a rounded rectangle (19.6 × 35 mm, 7 mm corners) instead of a pill. It has a bright polished chrome bevel (roughness 0.07).
  - The face is gunmetal spun aluminium. Fine concentric brushing is baked into normal and roughness maps (0.24–0.36), and there is no clearcoat, so the rings catch the light.
  - The strap is a darker navy-charcoal (`#2A3241`) satin silicone with a faint navy sheen.
  - The `Screen` material is now transparent (alpha blend), so the drawn mark sits straight on the metal.
- **Site:** the reflection room in `band-3d.tsx` is lifted from near-black to mid-grey. In the dark room the metal face mirrored black at most angles.
- **Why:** Abdul asked for the band to look exactly like the video frame, with light reflecting on the metal and no black screen.
- **Decisions:** The face colour is `#6A7078` rather than the darker `#3A3F47`, because the darker value read as black in three.js. The slim keeper stays, so the video's buckle "ears" on the strap edges are left out (Abdul found the wide keeper too wide).
- **Renders:** `docs/references/band-blender-front.png`, `band-blender-materials.png` (dark studio, key light top-left).
- **PR:** none (pushed to `main`)

## 2026-12-08 · Wristband: mark on the metal, calm spin, top-left key light, no video · @abdulsalahuddin94-dev
- **What:**
  - The hero no longer shows the band video first: the 3D model starts loading at once (in parallel with three.js) and fades in. A still photo shows only if WebGL or the model fails.
  - The contactless mark is printed straight on the metal again (transparent canvas on the `Screen` mesh, cream like the band film, arcs opening to the right). There is no black screen.
  - Clicking turns the band the short way round until the mark faces you, with no extra spins.
  - The idle spin is slower (0.14 rad/s) and the mouse lean is gentler.
  - New studio lighting: a big softbox and key light top-left of the band (bright streak across the brushed metal), a rim strip on the right, and a dim room, so the metal reads as dark gunmetal like the film.
- **Why:** Abdul wants it to look exactly like the band in the original film and to move calmly.
- **Decisions:** The offline state stays red with a drawn slash. The gap under the slash is cut out of the mark, so the metal shows through.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Wristband model v2 on the site: screen drawn upright · @abdulsalahuddin94-dev
- **What:** The band's screen drawing now reads the `Screen` mesh's UV layout (a least-squares fit of UV against the front view), so the Wi-Fi mark is upright and unstretched on model v2 (`85c0088`, slim keeper, realistic materials, `Screen` mesh). Before, it came out squashed and mirrored.
- **Why:** Abdul asked for the band to look professional when it turns to face you and goes offline.
- **Decisions:** It works whatever way a future Blender export unwraps the screen.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Wristband model v2: slim keeper, realistic materials, Screen · @abdulsalahuddin94-dev
- **What:** New `public/models/riwaq-band.glb` (497 KB, Draco, 16.4k triangles).
  - The keeper loop is now only slightly wider than the strap: 23.8 mm against the 20 mm strap, with 0.6 mm clearance a side, a 1.3 mm wall, 8.5 mm long and soft bevels.
  - Materials:
    - `Strap`: navy silicone with a baked tiling micro-texture normal map, roughness 0.55–0.70 and a faint navy sheen.
    - `Module_Metal`: mid-grey spun aluminium with circular brushing baked into colour, roughness (0.30–0.40) and normal maps, plus a clearcoat.
    - `Module_Rim`: polished, roughness 0.12.
    - `Sensor_Back` and `Sensor_Window`: clearcoated.
  - The baked NFC icon is gone. A `Screen` mesh and material replace it, and the hero draws the Wi-Fi mark on them.
- **Screen:** 12.4 × 20.0 mm rounded rectangle (width:height 0.62, corner radius 2.8 mm), centred on the module face 0.2 mm above the metal. UVs run 0–1: U left to right, V bottom to top, seen from the front with the strap vertical. The module faces +Z in the GLB.
- **Why:** Abdul said the keeper was far too wide and asked for materials that look real, plus the click-to-offline screen.
- **Renders:** `docs/references/band-blender-front.png`, `band-blender-keeper.png`, `band-blender-materials.png`.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Click the wristband: it turns to face you and goes offline · @abdulsalahuddin94-dev
- **What:** Clicking or tapping the hero wristband spins it round once and lands it facing the viewer. The Wi-Fi mark on its screen is then redrawn with an animation as "offline": the orange arcs wind back, come back red one by one, and a red slash is drawn through. Click again to reconnect (orange, with a soft broadcast shimmer) and the band spins on. The screen is a canvas texture drawn on the GLB's `Screen` mesh (coming in the next Blender pass); with the current model the icon's glow shifts from orange to red instead. The hero title lines no longer catch clicks, so the band can be clicked where the words overlap it.
- **Why:** Abdul wants the band to react like the card in his reference video.
- **Decisions:** Dragging still turns the band; only a short click (under 6px, under 0.5s) toggles. Under reduced motion it turns straight to face you and the icon changes without the drawing animation. No text on the band's screen, so it reads the same on `/` and `/ar`.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Wristband 3D model added · @abdulsalahuddin94-dev
- **What:** `public/models/riwaq-band.glb`, the staff wristband rebuilt in Blender from `docs/references/band-reference.png`, so the hero's `Band3D` now shows the live model instead of the clip. Preview renders: `docs/references/band-blender-front.png` and `band-blender-back.png`.
- **Model:** real scale in metres, Y up, module facing +Z, origin at the loop centre. 18.4k triangles, Draco-compressed, 187 KB. Materials: `Strap`, `Module_Metal` (spun-aluminium texture baked to 1024 px JPEG), `Module_Rim`, `NFC_Icon`, `Sensor_Back`, `Sensor_Window`, `Strap_Hole`. Principled BSDF only; no text or logos.
- **Why:** Abdul asked for a model that matches the reference band, with auto-spin and drag to rotate on the site.
- **Decisions:** The sensor pod sits on the inside behind the module, as in the reference photos. The keeper, buckle and strap holes are on the opposite side. Holes are dark inset plugs, not cut-outs, so the smooth strap has no shading artifacts. The source `.blend` and build scripts are kept outside the repo in `Riwaq-3D/wristband/`.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Interactive 3D wristband in the hero · @abdulsalahuddin94-dev
- **What:** The hero wristband can now be a real 3D model (`public/models/riwaq-band.glb`, rebuilt in Blender with the same materials and colours as the band video). It spins on its own, leans toward the mouse, and can be dragged to turn it (with a little inertia). `src/components/site/band-3d.tsx` loads three.js only when the model exists, so the page stays light, and shows the band video until the model is ready.
- **Why:** Abdul wants the band to spin and react to the mouse.
- **Decisions:** The model is framed to the same size as the old video and the hero buttons sit above it, so they stay clickable. Rendering pauses when the hero is off screen. Under reduced motion the band does not spin or lean, but can still be dragged. Draco decoders are in `public/draco/`. Without the GLB the hero is exactly the previous video.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Hero back to the previous design · @abdulsalahuddin94-dev
- **What:** The hero is the v2 design again: grid background, pulsing dot on the eyebrow, the big wristband, the actions at the end of the lead row, and the IoT / Geofencing / 3D twin / Employee management / AI chips. The 3D-twin proof card and the outcome chips are removed.
- **Why:** Abdul didn't like the new hero, especially the image in it.
- **Decisions:** The new line heights are kept (English 1.02, Arabic 1.5) because Abdul asked for the cramped lines to be fixed. So are the spaces between the title lines, so screen readers don't run the words together. Everything else from the last change stays.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Shorter page, Gulf section, modern header, phone menu, Arabic line spacing · @abdulsalahuddin94-dev
- **What:**
  - Shorter page: the marquee is gone, "The system" has 4 cards instead of 6 (team and AI merged; guests live in the Screens section), the small eyebrows above most headings are gone, and the products pin is 200svh instead of 300.
  - Hero: actions now sit right under the lead. Outcome chips ("Know where every housekeeper is", …) replace the jargon. A 3D-twin card in the first screen links to the twin. The wristband stands at the end of the lines in Arabic too, so it no longer covers «منتجعك». The decorative grid and the pulsing dot are gone.
  - New section "Built for Gulf resorts" with four reasons, all backed by the products: spread-out resorts (geofencing + twin), multinational teams (photo + PIN, picture-first, English + Hindi), heat (Ai Autopilot counts walking time between rooms), heritage (items flagged for specialist approval).
  - Header: a floating glass pill bar that marks the section you're in. Under 1100px a menu button opens a sheet with numbered links, the demo button and the language switch.
  - Arabic line spacing: headings, the hero and the pillar titles were touching top to bottom. They now use 1.45–1.5. English display type was loosened slightly.
  - Twin: less zoom, so the image is sharper. The title is solid cyan instead of outlined. The meaningless floating tags are gone. The HUD says "Simulated showcase".
  - FAQ: 4 more answers (time to go live, who supplies the hardware, what the property needs, staff location and data). Prices are deliberately not mentioned.
  - Form: inline errors in the page's language, no false "Request noted", and a privacy line. Footer: "Riwaq builds it. Your brand runs it."
  - Tokens and clean-up: `--header-h`, `--font-mono`, the duplicate base layer merged, `text-wrap: pretty/balance`, darker placeholder, manifesto floor at 45%.
- **Why:** Abdul chose "all of it, plus shortening the page" after the impeccable critique. He also asked for no prices (B2B buyers get them on contact), a logical reason why the service is for Gulf hotels, a more modern nav, a proper phone version, and fixed Arabic line spacing.
- **Decisions:** No price or cost wording anywhere (Abdul). Gulf reasons only claim what the product does today; gender-matched SOS routing is not claimed because it isn't built. impeccable detect went from 13/21/10/11 findings (EN desktop/phone, AR desktop/phone) to 3/3/0/0. The two left are the hero eyebrow pattern and manifesto words before they light up.
- **Still open:** the demo form needs an inbox (email or WhatsApp) from Abdul.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Quick fixes from the first impeccable critique · @abdulsalahuddin94-dev
- **What:** Headline parts now have spaces between them, so screen readers read "resort without", not "resortwithout". The manifesto's unlit words were 14% ink and are now 35%. The pillar number and kicker are white on the photo, since orange gave only 2.5:1. The Arabic white-label line uses a new `--orange-deep` token for 3:1 contrast. The language switch says «عربي» instead of a lone «ع». The Arabic products section notes that the screens are shown in English (`products.screensNote`).
- **Why:** Findings F5, F10, F15 and F20 plus contrast findings from the impeccable critique (Abdul asked for improvement suggestions).
- **PR:** none (pushed to `main`)

## 2026-12-08 · impeccable skill installed in the repo · @abdulsalahuddin94-dev
- **What:** Added the impeccable design skill (v4.13.1, Apache-2.0, from github.com/pbakaus/impeccable `plugin/skills/impeccable`) to `.claude/skills/impeccable`, so every Claude Code session on this repo, cloud or local, has `/impeccable critique|audit|polish…`. First critique run: 17/32 ("acceptable"); report in the project files (`riwaq-website/impeccable-critique-2026-12-08.md`).
- **Why:** Abdul asked for `npx impeccable install` and suggestions to improve the interface.
- **Decisions:** `npx impeccable install` can't download its bundle from cloud sessions (impeccable.style is blocked by the proxy), so the skill files are vendored from the GitHub source instead. Its runtime binary downloads to `~/.impeccable/bin` on first use and is not committed. Update later with `npx impeccable update` on a local machine, or by re-copying from GitHub.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Products section: big screens, text underneath · @abdulsalahuddin94-dev
- **What:** In the pinned "Three screens" section the screenshots now fill the width and as much height as the screen allows (`--mh`), with the tab's title and text underneath instead of beside them. Both dashboard frames share one height; phones are sized by height.
- **Why:** Abdul: the images were too small; make them big with the text under them.
- **Decisions:** On short laptop screens (under 860px tall) the section lead is hidden to give the screens room; on phones two phones show, side by side.
- **PR:** none (pushed to `main`)

## 2026-12-08 · New "The system" photos from Google Flow · @abdulsalahuddin94-dev
- **What:** The six cards in "The system" now use images made for the site instead of hotel photography: wristbands docked at the staff entrance, the resort from above with glowing geofences, a scale model turning into a 3D twin, a housekeeper with her phone, Ai Vision checking a bed, a guest scanning the room QR (`public/photos/sys-*.webp`, 1376×768).
- **Why:** Abdul asked to use Google Flow images.
- **Decisions:** Generated in Abdul's Google Flow (project "Riwaq website images", Nano Banana 2.1, 16:9, 0 credits). The old photos stay in `public/photos/` but are no longer used by the page.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Products section pins on scroll, browser frames fixed · @abdulsalahuddin94-dev
- **What:** The "Three screens. One truth." section now pins under the header while you scroll through it, and the tabs switch on their own (Manager dashboard → Housekeeper app → Guest page) with a progress line beside them; clicking a tab scrolls to its part. Fixed the broken screenshot frames: the browser bar (three dots + address) and screenshot styles had been lost in v2, and the two dashboard shots now share one 16:10 crop, so there is no empty white area under the Live Board.
- **Why:** Abdul: "fix these images, make the scroll pin on this section and the tabs change".
- **Decisions:** Section is three screens tall, stage sticky at 72px (header height). Under reduced motion there is no pinning; it is a normal tabs section. On phones the leads are hidden in the pinned stage so everything fits one screen.
- **PR:** none (pushed to `main`)

## 2026-12-08 · Website v2: a complete system, from the future, Arabic + English · @abdulsalahuddin94-dev
- **What:** Rebuilt the page around the new message: Riwaq is not software but a complete IoT system (wristbands and gadgets, room sensors, geofencing, employee management, AI) and we turn the resort into a 3D digital twin; "No more paperwork"; "your first step into digital transformation". New sections: hero with giant type around the real spinning wristband clip from the staff app, marquee, manifesto whose words light up on scroll, "The system" (Arabic stretches with kashida) with six stacked sticky photo cards, a 3D-twin section with animated geofences and walking wristbands over the resort render, "No more paperwork" before/after rows that strike out as you scroll, the three screens in tabs, "Your name. On everything." with a live preview as you type the hotel's name, a digital-transformation timeline that draws on scroll, FAQ, demo form over the majlis photo, and a giant wordmark footer. Arabic version at `/ar` (right-to-left) with a language switch in the header and footer; all copy in `src/components/site/copy.ts`.
- **Why:** Abdul: make clear we sell a full integrated system, not a program, with punchy slogans; use impeccable to make it look like it came from the future, with animation; Arabic and English; ideas from his UI reference video; use our wristband in place of the video's 3D card.
- **Decisions:** Wristband = the existing studio clip (`public/media/band-spin.mp4`, from Eman's app), blended onto the page, so no Blender rebuild was needed. Fonts: Unbounded (display), Alexandria + Thmanyah if installed (Arabic display), Readex Pro (text); Inter and Fraunces dropped (impeccable flags Inter-everywhere and the thin-serif default). No icon tile above every heading (impeccable anti-pattern). New tokens `--ink`, `--paper`, `--signal`; new Card tone `photo`. Every scroll effect stops under reduced motion. Showcase numbers on the 3D twin are labelled as the fictional Marsa Dhahab. Photos are the dashboard's own heritage photography (`public/photos/`).
- **PR:** none (pushed to `main`)

## 2026-12-07 · First version of the Riwaq website · @abdulsalahuddin94-dev
- **What:** One-page B2B site selling Riwaq to hotels, white label. Sections: hero (Live Board + housekeeper phone), the three products (dashboard, housekeeper app, guest room page), Live Board with the 3D map, AI (Ai Autopilot, Ai Vision, Ask Ai), Front Desk calendar, guest request flow (QR → items → housekeeper → bill), wristbands and SOS, team and reports, white label, rollout steps, FAQ, demo request form. 15 real screenshots captured from the dashboard and Eman's staff app and guest page (`public/screens/`, refresh with `scripts/capture-screens.cjs`).
- **Why:** Abdul wants a website about the system itself, aimed at hotels as buyers, in its own Lovable project so he can edit the design there.
- **Decisions:** Brand on the site is Riwaq; the product is sold white label (Abdul). Product changes must be reflected on this site (Abdul, rule in `CLAUDE.md`). Palette follows the product (navy, Gulf blue, orange) with the Riwaq arch mark; Fraunces for headings, Inter for text. Same Card and token rules as the product; one addition, `--space-section` (2 × 32px) between page sections. The demo form isn't connected to an inbox yet (`CONTACT_EMAIL` in `landing.tsx` is empty, so it says so instead of pretending to send).
- **PR:** none (pushed to `main`)
