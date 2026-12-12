// SEO check of the prerendered output. Run after `npm run build`: `npm run seo:check`.
// Exits with code 1 when an error is found; warnings don't fail.
import { readFile, access } from "node:fs/promises";

const SITE = "https://wildscatter.com";
// Help organisations and regulators: editorial links, not affiliate links.
const EDITORIAL = /(gamcare|begambleaware|gamblersanonymous|ncpgambling|gamstop|gamblingtherapy|gamblingcommission|mga\.org\.mt|t\.me|telegram)/;
const errors = [];
const warnings = [];
const fileFor = (route) => (route === "/" ? "dist/index.html" : `dist${route}.html`);
const exists = (path) => access(path).then(() => true, () => false);
const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
const meta = (html, key) => {
  const tag = html.match(new RegExp(`<meta[^>]+(?:name|property)="${key}"[^>]*>`))?.[0];
  return tag ? attr(tag, "content") : undefined;
};

const sitemap = await readFile("dist/sitemap.xml", "utf8");
const sitemapRoutes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, "") || "/");
const titles = new Map();
const descriptions = new Map();

for (const route of sitemapRoutes) {
  const err = (msg) => errors.push(`${route}: ${msg}`);
  const warn = (msg) => warnings.push(`${route}: ${msg}`);
  if (!(await exists(fileFor(route)))) { err("in sitemap but not prerendered"); continue; }
  const html = await readFile(fileFor(route), "utf8");

  const title = html.match(/<title[^>]*>([^<]*)<\/title>/)?.[1] ?? "";
  if (!title) err("missing <title>");
  else if (title.length > 65) warn(`title is ${title.length} characters (aim for ≤ 60)`);
  if (titles.has(title)) err(`title duplicates ${titles.get(title)}`);
  titles.set(title, route);

  const description = meta(html, "description") ?? "";
  if (!description) err("missing meta description");
  else if (description.length < 110 || description.length > 165) warn(`description is ${description.length} characters (aim for 120–160)`);
  if (descriptions.has(description)) err(`description duplicates ${descriptions.get(description)}`);
  descriptions.set(description, route);

  const canonical = html.match(/<link[^>]+rel="canonical"[^>]*>/)?.[0];
  const expected = SITE + (route === "/" ? "/" : route);
  if (!canonical) err("missing canonical");
  else if (attr(canonical, "href") !== expected) err(`canonical is ${attr(canonical, "href")}, expected ${expected}`);

  if (/noindex/.test(meta(html, "robots") ?? "")) err("noindex page is in the sitemap");
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1s !== 1) err(`${h1s} <h1> elements (expected 1)`);
  if (!/<html[^>]+lang="/.test(html)) err("missing <html lang>");

  const ogImage = meta(html, "og:image") ?? "";
  if (!ogImage) err("missing og:image");
  else if (/favicon|icon/.test(ogImage)) err(`og:image is an icon (${ogImage})`);
  else if (!(await exists(`dist${ogImage.replace(SITE, "")}`))) err(`og:image file not found (${ogImage})`);
  if (meta(html, "twitter:card") !== "summary_large_image") warn("twitter:card is not summary_large_image");

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch { err("JSON-LD does not parse"); }
  }

  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="/.test(tag)) err(`image without alt: ${tag.slice(0, 80)}`);
    if (!/\bwidth="/.test(tag) || !/\bheight="/.test(tag)) warn(`image without width/height: ${tag.slice(0, 80)}`);
  }

  for (const [tag] of html.matchAll(/<a\b[^>]*>/g)) {
    const href = attr(tag, "href") ?? "";
    if (/^https?:\/\//.test(href) && !href.startsWith(SITE) && !EDITORIAL.test(href)) {
      const rel = attr(tag, "rel") ?? "";
      if (!/sponsored/.test(rel) || !/nofollow/.test(rel)) err(`outbound link without rel="sponsored nofollow": ${href}`);
    }
    if (href.startsWith("/") && !href.startsWith("//")) {
      const path = href.split(/[?#]/)[0].replace(/\/$/, "") || "/";
      if (!sitemapRoutes.includes(path)) warn(`internal link to a page not in the sitemap: ${href}`);
      if (/[?]/.test(href)) warn(`internal link with a query string: ${href}`);
    }
  }
}

for (const route of ["/auth", "/reset-password", "/email-sent", "/404"]) {
  if (sitemapRoutes.includes(route)) errors.push(`${route}: utility page is in the sitemap`);
  if (await exists(fileFor(route))) {
    const html = await readFile(fileFor(route), "utf8");
    if (!/noindex/.test(meta(html, "robots") ?? "")) errors.push(`${route}: utility page is not noindex`);
  }
}

const robots = await readFile("dist/robots.txt", "utf8");
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) errors.push("robots.txt does not point to the sitemap");
if (/Disallow:\s*\/\s*$/m.test(robots)) errors.push("robots.txt blocks the whole site");

for (const w of warnings) console.warn(`warn  ${w}`);
for (const e of errors) console.error(`error ${e}`);
console.log(`SEO check: ${sitemapRoutes.length} pages, ${errors.length} errors, ${warnings.length} warnings.`);
process.exit(errors.length ? 1 : 0);
