/**
 * Homepage smoke test (Playwright, no test runner needed).
 *
 * Usage: start the site (`npm run build && npm run start`), then
 *   BASE_URL=http://localhost:3000 npm test
 *
 * Requires the `playwright` package with Chromium available. It resolves a
 * globally installed copy (NODE_PATH) so the project does not pin a browser.
 */
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  console.error(
    "Playwright is not available. Install it with `npm i -D playwright && npx playwright install chromium`.",
  );
  process.exit(1);
}

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
const SECTION_IDS = [
  "top",
  "about",
  "how-it-works",
  "shadow-mode",
  "technology",
  "timeline",
  "audiences",
  "news",
  "contact",
];
const FORBIDDEN_CLAIMS =
  /\b(autonomous driving|self-driving|driverless|regulatory approval|certified|production-ready)\b/i;

const results = [];
const check = (name, passed, detail = "") => {
  results.push({ name, passed, detail });
  console.log(`${passed ? "PASS" : "FAIL"}  ${name}${detail ? ` (${detail})` : ""}`);
};

const browser = await chromium.launch();

const openPage = async (options = {}, launchArgs) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...options });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  const response = await page.goto(BASE_URL, { waitUntil: "networkidle" });
  return { context, page, errors, response, launchArgs };
};

// 1. Basic render, structure and content rules.
{
  const { context, page, errors, response } = await openPage();
  check("homepage responds 200", response?.status() === 200, String(response?.status()));
  check("html lang is en", (await page.getAttribute("html", "lang")) === "en");
  check("single h1", (await page.locator("h1").count()) === 1);
  for (const id of SECTION_IDS)
    check(`section #${id} present`, (await page.locator(`#${id}`).count()) === 1);
  const placeholders = await page.locator("[data-placeholder]").count();
  check("missing information is visibly marked", placeholders >= 6, `${placeholders} placeholders`);
  const bodyText = await page.locator("body").innerText();
  check("no unverified autonomy/approval claims", !FORBIDDEN_CLAIMS.test(bodyText));

  await page.keyboard.press("Tab");
  check(
    "first Tab focuses skip link",
    (await page.evaluate(() => document.activeElement?.textContent)) === "Skip to content",
  );

  // Scroll-reveal content becomes visible once its section enters the viewport.
  await page.locator("#shadow-mode").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  check(
    "shadow-mode data labelled illustrative",
    await page.getByText("Illustrative data only", { exact: false }).isVisible(),
  );
  check(
    "human driver shown in control",
    await page.getByText("Human driver", { exact: true }).first().isVisible(),
  );
  await page.getByRole("button", { name: "Throttle" }).click();
  check(
    "signal toggle updates",
    (await page.getByRole("button", { name: "Throttle" }).getAttribute("aria-pressed")) === "true",
  );

  check("no console or page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await context.close();
}

// 2. No horizontal overflow across breakpoints.
for (const width of [375, 768, 1280]) {
  const { context, page } = await openPage({ viewport: { width, height: 800 } });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  check(`no horizontal overflow at ${width}px`, overflow <= 0, `${overflow}px`);
  await context.close();
}

// 3. Reduced motion: everything readable, nothing pinned or collapsed.
{
  const { context, page, errors } = await openPage({ reducedMotion: "reduce" });
  const pinned = await page.locator(".pin-spacer").count();
  check("reduced motion: no pinned sections", pinned === 0);
  const stepBody = page.getByText("Predictions are compared with the driver", { exact: false });
  check("reduced motion: all pipeline steps readable", await stepBody.isVisible());
  check("reduced motion: no errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await context.close();
}

await browser.close();

// 4. No WebGL: the static vehicle poster remains and the page still works.
{
  const noGl = await chromium.launch({ args: ["--disable-webgl", "--disable-3d-apis"] });
  const context = await noGl.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(BASE_URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  check("no WebGL: canvas not mounted", (await page.locator("#top canvas").count()) === 0);
  check("no WebGL: vehicle poster visible", await page.locator("#top svg").first().isVisible());
  check("no WebGL: no page errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await noGl.close();
}

const failed = results.filter((result) => !result.passed);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length > 0 ? 1 : 0);
