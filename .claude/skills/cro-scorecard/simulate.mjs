// Persona walk-through for WildScatter pages: where are the Telegram and bonus CTAs,
// how much does a visitor see before them, and is every CTA tracked?
// Usage: node .claude/skills/cro-scorecard/simulate.mjs [baseUrl] [path ...]
//   baseUrl defaults to http://localhost:4173 (npm run build && npx vite preview).
// Read-only: it never clicks an outbound link.
import { createRequire } from "node:module";

// Use the project's playwright if installed, else a global one (require() honours NODE_PATH).
const { chromium } = await import("playwright").catch(() => createRequire(import.meta.url)("playwright"));

const base = (process.argv[2] ?? "http://localhost:4173").replace(/\/$/, "");
const paths = process.argv.slice(3).length ? process.argv.slice(3) : ["/", "/blog", "/blog/best-online-casinos-2026"];
const viewports = {
  "mobile (cold social traffic)": { width: 375, height: 812, isMobile: true, hasTouch: true },
  "desktop (Google searcher)": { width: 1366, height: 768 },
};

const browser = await chromium.launch();
for (const [persona, viewport] of Object.entries(viewports)) {
  const context = await browser.newContext({ viewport, isMobile: viewport.isMobile, hasTouch: viewport.hasTouch });
  for (const path of paths) {
    const page = await context.newPage();
    const captured = [];
    page.on("request", (r) => {
      if (/\.i\.posthog\.com\//.test(r.url())) captured.push(r.url());
    });
    const t0 = Date.now();
    await page.goto(base + path, { waitUntil: "networkidle" });
    await page.waitForTimeout(2000); // let entrance animations finish
    const report = await page.evaluate(() => {
      const fold = innerHeight;
      const ctas = [...document.querySelectorAll("a")]
        .filter((a) => /t\.me\//.test(a.href) || a.rel.includes("sponsored"))
        .map((a) => {
          const r = a.getBoundingClientRect();
          const visible = r.width > 0 && r.height > 0 && getComputedStyle(a).visibility !== "hidden";
          return {
            kind: /t\.me\//.test(a.href) ? "telegram" : "bonus",
            label: a.innerText.trim().replace(/\s+/g, " ").slice(0, 40),
            top: Math.round(r.top + scrollY),
            aboveFold: visible && r.top + scrollY < fold,
            tapTarget: `${Math.round(r.width)}x${Math.round(r.height)}`,
            visible,
          };
        });
      const words = document.body.innerText.split(/\s+/).filter(Boolean).length;
      const legal = /18\+/.test(document.body.innerText);
      return { fold, pageHeight: document.documentElement.scrollHeight, words, legal, ctas };
    });
    const first = (kind) => report.ctas.filter((c) => c.kind === kind && c.visible).sort((a, b) => a.top - b.top)[0];
    const tg = first("telegram");
    const bonus = first("bonus");
    const screens = (c) => (c ? (c.top / report.fold).toFixed(1) + " screens" : "MISSING");
    console.log(`\n== ${persona} :: ${path}  (${Date.now() - t0} ms)`);
    console.log(`   words ${report.words}, page ${(report.pageHeight / report.fold).toFixed(1)} screens, 18+ shown: ${report.legal}`);
    console.log(`   first Telegram CTA: ${screens(tg)}${tg ? ` "${tg.label}" ${tg.tapTarget}` : ""}`);
    console.log(`   first bonus CTA:    ${screens(bonus)}${bonus ? ` "${bonus.label}" ${bonus.tapTarget}` : ""}`);
    console.log(`   analytics requests seen: ${captured.length}`);
    await page.close();
  }
  await context.close();
}
await browser.close();
