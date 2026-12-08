/*
 * Re-captures the product screenshots in public/screens/ from the real apps.
 *
 * 1. Run the dashboard (abdulsalahuddin94-dev/riwaq-hotel):     bunx vite dev --host 127.0.0.1 --port 5173
 * 2. Run the staff app + guest page (EmG38/hotel-hearth-ops):   bunx vite dev --host 127.0.0.1 --port 5174
 * 3. From this repo:  node scripts/capture-screens.cjs   (needs Playwright + Chromium, and python3 with Pillow)
 *
 * Optional env: DASHBOARD_URL, STAFF_URL, CHROME_PATH (a Chromium to use instead of Playwright's own), LOGO_PNG (served for Lovable-hosted logo assets that
 * don't load outside Lovable), ONLY=name1,name2 to refresh some screens.
 * See docs/screens.md for which screen shows what and where it is used on the page.
 */
const { chromium } = require("playwright");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const DASH = process.env.DASHBOARD_URL || "http://127.0.0.1:5173";
const STAFF = process.env.STAFF_URL || "http://127.0.0.1:5174";
const OUT = path.join(__dirname, "..", "public", "screens");
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "riwaq-screens-"));
const ONLY = process.env.ONLY ? process.env.ONLY.split(",") : null;
const want = (n) => !ONLY || ONLY.includes(n);

/** Convert a capture to webp: browser shots to 2000px wide, phone frames to 760px with transparent rounded corners. */
function toWebp(src, name, kind) {
  const py = `
import sys
from PIL import Image, ImageDraw
src, dst, kind = sys.argv[1], sys.argv[2], sys.argv[3]
i = Image.open(src)
if kind == "phone":
    i = i.convert("RGBA"); w, h = i.size
    m = Image.new("L", (w, h), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, w - 1, h - 1), radius=int(w * 0.138), fill=255)
    i = Image.composite(i, Image.new("RGBA", (w, h), (0, 0, 0, 0)), m); i.thumbnail((760, 1600)); i.save(dst, quality=85)
else:
    i = i.convert("RGB"); i.thumbnail((2000, 2000)); i.save(dst, quality=82)
`;
  execFileSync(process.env.PYTHON || "python3", ["-E", "-c", py, src, path.join(OUT, name + ".webp"), kind]);
  console.log("saved", name);
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

  // ── Dashboard (1440×900 @2x) ──
  const d = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const go = async (r) => { await d.goto(DASH + r, { waitUntil: "networkidle" }); await d.waitForTimeout(2500); };
  const shoot = async (name) => { const f = path.join(TMP, name + ".png"); await d.screenshot({ path: f }); toWebp(f, name, "browser"); };

  if (want("dashboard-live-board")) { await go("/app/board"); await shoot("dashboard-live-board"); }
  if (want("dashboard-room-drawer")) {
    await go("/app/board");
    await d.getByText("Rooms by wing", { exact: true }).scrollIntoViewIfNeeded();
    await d.locator('button:has-text("105")').first().click(); await d.waitForTimeout(2000);
    await shoot("dashboard-room-drawer");
  }
  for (const [route, name] of [["front-desk", "dashboard-front-desk"], ["assign", "dashboard-assignments"], ["team", "dashboard-team"], ["reports", "dashboard-reports"], ["users", "dashboard-users"]]) {
    if (want(name)) { await go("/app/" + route); await shoot(name); }
  }
  if (want("dashboard-3d-map") || want("dashboard-3d-map-wing")) {
    await go("/app/board");
    await d.getByText("Rooms by wing", { exact: true }).scrollIntoViewIfNeeded();
    await d.locator("button[role=radio]").filter({ hasText: "Map" }).first().click();
    await d.waitForTimeout(25000); // the 3D model loads and renders in software GL
    const box = d.locator(".rm-wingbar").locator("xpath=..");
    await d.evaluate(() => document.querySelector(".rm-wingbar").parentElement.scrollIntoView({ block: "start" }));
    await d.waitForTimeout(4000);
    const clip = async (name) => {
      const bb = await box.boundingBox(); const y = Math.max(bb.y, 0);
      const f = path.join(TMP, name + ".png");
      await d.screenshot({ path: f, clip: { x: bb.x, y, width: bb.width, height: Math.min(bb.height, 900 - y) } });
      toWebp(f, name, "browser");
    };
    if (want("dashboard-3d-map")) await clip("dashboard-3d-map");
    await d.evaluate(() => [...document.querySelectorAll(".rm-wingbtn-name")].find((e) => e.textContent.includes("Lagoon")).closest("button").click());
    await d.waitForTimeout(12000);
    if (want("dashboard-3d-map-wing")) await clip("dashboard-3d-map-wing");
  }

  // ── Staff app + guest page (phone frame @2x) ──
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 }, deviceScaleFactor: 2 });
  if (process.env.LOGO_PNG) {
    const logo = fs.readFileSync(process.env.LOGO_PNG);
    await ctx.route("**/__l5e/assets-v1/**", (r) => r.fulfill({ contentType: "image/png", body: logo }));
  }
  const m = await ctx.newPage();
  const frame = () => m.locator(".mobile-frame").first();
  const phone = async (name) => {
    await m.waitForTimeout(2500); const f = path.join(TMP, name + ".png");
    await frame().screenshot({ path: f }); toWebp(f, name, "phone");
  };
  await m.goto(STAFF + "/housekeeper", { waitUntil: "networkidle" }); await m.waitForTimeout(3000);
  await frame().click(); await m.waitForTimeout(1500); // past the splash
  await m.getByText("Ligaya", { exact: true }).click(); await m.waitForTimeout(1000);
  for (const digit of "1234") await m.getByRole("button", { name: digit, exact: true }).click(); // demo: any 4 digits
  if (want("app-wristband-pairing")) await phone("app-wristband-pairing"); // 2.5s in: band paired
  await m.waitForTimeout(13000);
  if (want("app-rooms")) await phone("app-rooms");
  const tab = (t) => frame().getByText(t, { exact: true }).last().click();
  await tab("Requests"); if (want("app-guest-requests")) await phone("app-guest-requests");
  await tab("Me"); if (want("app-me-sos")) await phone("app-me-sos");
  await tab("Rooms"); await m.waitForTimeout(1000);
  await frame().getByText("316", { exact: true }).first().click();
  if (want("app-room-ai-inspection")) await phone("app-room-ai-inspection");

  await m.goto(STAFF + "/guest/r105", { waitUntil: "networkidle" });
  if (want("guest-room-page")) await phone("guest-room-page");
  await m.getByText("Housekeeping", { exact: true }).first().click();
  if (want("guest-items")) await phone("guest-items");

  await browser.close();
})();
