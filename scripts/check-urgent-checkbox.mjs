#!/usr/bin/env node
// "This is urgent" on a built book, with the book's own stylesheet: the note
// form's checkbox (#tb-sg-urgent) and the editor's Propose changes dialog
// (#tb-ed-urgent). Quartz draws checkboxes itself (appearance: none, a 16px
// bordered box), so a form rule that resets the width or border leaves nothing
// to see; the unit tests can't catch that, as they never load Quartz's CSS.
//
//   node scripts/check-urgent-checkbox.mjs <site base URL> [screenshot dir]
//
// For each form, at 390px and 1280px wide, in light and dark: the box is at
// least 12x12px and visible, and ticking it changes how it is drawn (its
// computed background). No network beyond the site: the function's calls are
// refused, which is fine, as both forms open without them. Run from quartz-book's
// builder (CI copies this file into its test/), where playwright-core is installed.
// Exit status 1 on any failure.
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const [base, outDir] = process.argv.slice(2);
if (!base) {
  console.error("usage: check-urgent-checkbox.mjs <site base URL> [screenshot dir]");
  process.exit(2);
}
if (outDir) mkdirSync(outDir, { recursive: true });

const catalog = await (await fetch(new URL(".well-known/textbook-catalog.json", base))).json();
const chapter =
  catalog.pages.find((p) => p.path.startsWith("/chapters/") && !p.concept) ??
  catalog.pages.find((p) => p.path !== "/");
const url = new URL(chapter.path.replace(/^\//, ""), base).toString();
const host = new URL(base).host;

const browser = await chromium.launch(
  process.env.PW_CHROMIUM_CHANNEL ? { channel: process.env.PW_CHROMIUM_CHANNEL } : {},
);
let failed = 0;
const check = (name, ok, detail) => {
  console.log(`[${ok ? "  ok  " : " FAIL "}] ${name}${ok ? "" : `  ${JSON.stringify(detail)}`}`);
  if (!ok) failed++;
};

// How the box is drawn: size, visibility, and the computed paint that changes when ticked.
const look = (sel) => {
  const el = document.getElementById(sel);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const s = getComputedStyle(el);
  return {
    w: r.width,
    h: r.height,
    visible: s.visibility === "visible" && s.display !== "none" && Number(s.opacity) > 0,
    paint: [s.appearance, s.backgroundColor, s.backgroundImage, s.borderColor].join(" | "),
  };
};

// Opens a form on a fresh page; returns the checkbox's id.
const FORMS = {
  async note(page) {
    await page.goto(url, { waitUntil: "load" });
    const p = page.locator("[data-pnum]").first();
    await p.hover();
    await p.locator("button.tb-pnote").click();
    await page.waitForSelector("#tb-sg-urgent", { state: "attached", timeout: 5000 });
    return "tb-sg-urgent";
  },
  async editor(page) {
    // #edit opens the editor on load; the Propose changes dialog is built with it,
    // hidden until the author has changes, so it is shown here directly.
    await page.goto(`${url}#edit`, { waitUntil: "load" });
    await page.waitForSelector("#tb-ed-urgent", { state: "attached", timeout: 5000 });
    await page.evaluate(() => {
      document.querySelector(".tb-ed-scrim").hidden = false;
    });
    return "tb-ed-urgent";
  },
};

for (const [form, open] of Object.entries(FORMS)) {
  for (const width of [390, 1280]) {
    for (const scheme of ["light", "dark"]) {
      const ctx = await browser.newContext({ viewport: { width, height: 844 }, colorScheme: scheme });
      await ctx.addInitScript((t) => {
        try {
          localStorage.setItem("theme", t);
          // Past the first-time "How contributing works" explainer.
          localStorage.setItem("tb-contribute-explained", "1");
        } catch {}
      }, scheme);
      await ctx.route("**/*", (r) => (new URL(r.request().url()).host === host ? r.continue() : r.abort()));
      const page = await ctx.newPage();
      const at = `${form} ${width}px ${scheme}`;
      try {
        const id = await open(page);
        await page.locator(`#${id}`).scrollIntoViewIfNeeded();
        const before = await page.evaluate(look, id);
        check(`${at}: box at least 12x12`, before && before.w >= 12 && before.h >= 12, before);
        check(`${at}: box visible`, before?.visible, before);
        await page.locator(`label:has(#${id})`).click();
        const ticked = await page.evaluate((i) => document.getElementById(i).checked, id);
        const after = await page.evaluate(look, id);
        check(`${at}: the label ticks it`, ticked, ticked);
        check(`${at}: ticking changes how it is drawn`, after && after.paint !== before?.paint, { before, after });
        if (outDir) await page.locator(`#${id}`).locator("xpath=../..").screenshot({ path: join(outDir, `${form}-${width}-${scheme}.png`) });
      } catch (e) {
        check(`${at}: form opens`, false, String(e.message ?? e).split("\n")[0]);
      }
      await ctx.close();
    }
  }
}
await browser.close();
console.log(failed ? `${failed} failed` : "all passed");
process.exit(failed ? 1 : 0);
