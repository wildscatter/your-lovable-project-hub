---
name: igaming-seo
description: SEO rules for the WildScatter affiliate site (Vite + React + react-helmet-async + prerender). Use when adding or changing a page, route, blog post, title, meta description, canonical, structured data, sitemap, robots, internal links, headings, images, or anything that affects ranking or Core Web Vitals.
---

# iGaming SEO for WildScatter

The site is a React SPA that is **prerendered to static HTML** at build time. Google sees what `scripts/prerender.mjs` writes, so SEO only counts if it renders on the server.

## How this repo does SEO (read before changing anything)

- `src/components/SEOHead.tsx` sets title, description, robots, Open Graph, Twitter, canonical and JSON-LD through Helmet. Every indexable page renders exactly one `<SEOHead>`.
- `src/entry-server.tsx` lists `publicRoutes` (prerendered + put in the sitemap) and `privateRoutes` (prerendered, `noindex`). **A new public page must be added to `publicRoutes`**, or it gets no static HTML and no sitemap entry. Blog posts come from `src/data/blogPosts.ts` automatically.
- `scripts/prerender.mjs` writes `dist/<route>.html` and regenerates `dist/sitemap.xml`. Don't hand-edit `public/sitemap.xml` and expect it to win.
- Nothing that matters for SEO may depend on `useEffect`, `window`, client-only data or a click: it won't be in the prerendered HTML.

## Checklist for every indexable page

1. **Title**: 50–60 characters, primary keyword first, brand last: `Best No Deposit Bonuses 2026 | WildScatter`. Unique per page.
2. **Meta description**: 140–160 characters, says what the reader gets and includes the keyword once. No keyword lists.
3. **Canonical**: absolute `https://wildscatter.com/...`, no trailing slash mismatch, no query strings.
4. **One `<h1>`**, matching the search intent of the title. Then `h2`/`h3` in order; never skip levels for styling.
5. **Intro answers the query in the first 2–3 sentences.** Bonus pages: amount, wagering, min deposit, who it's for.
6. **Structured data** (pass via `jsonLd`):
   - Home: `Organization` + `WebSite`.
   - Articles: `Article` (headline, datePublished, dateModified, author with a real name/profile, image) + `BreadcrumbList`.
   - Pages with a visible FAQ: `FAQPage`, only with questions that are visibly on the page.
   - **Never** self-serve `Review`/`AggregateRating` stars for casinos we promote; Google ignores them and it's a spam signal.
7. **Internal links**: every new page gets at least 2 links in from existing pages and links out to 2–3 relevant pages, with descriptive anchor text (not "click here").
8. **Images**: `alt` that describes the image, explicit `width`/`height` (prevents CLS), `loading="lazy"` below the fold, WebP/AVIF, never lazy-load the LCP image.
9. **Outbound affiliate links**: `rel="sponsored nofollow noopener"` and `target="_blank"`. The Telegram link is not an affiliate link; `rel="noopener noreferrer"` is fine.
10. **noindex** utility pages (auth, reset, thank-you) via `noindex` prop and keep them out of `publicRoutes`.

## E-E-A-T for gambling (YMYL)

Gambling is "Your Money or Your Life" content, so trust signals rank:
- Named author with a bio and an author page; "Last updated" date on reviews and bonus pages.
- "How we rate" methodology linked from every review/bonus list (`HowWeRate.tsx` exists).
- Clear affiliate disclosure, responsible-gambling page linked in the footer, licence info for each casino named.
- Real specifics (wagering x35, max cashout €100, withdrawal time 24h) beat adjectives.

## Core Web Vitals

- LCP < 2.5 s: the hero image/heading must be in the prerendered HTML, preloaded if it's an image, and not hidden behind an entrance animation.
- CLS < 0.1: reserve space for images, fonts (`font-display: swap` + size-adjusted fallback), floating CTAs and banners. Use the `fix-layout-shift` skill to measure.
- INP < 200 ms: keep third-party scripts (PostHog, chat) deferred; no heavy work on click.
- Avoid `backdrop-filter`/large `blur()` on big areas (recent commit removed these for a reason).

## Keyword and content approach

- One primary intent per URL. Don't build two pages that target "best casino bonus" and "top casino bonuses".
- Group content into hubs: bonuses (no deposit, free spins, cashback, VIP), guides (wagering explained, how to withdraw), and reviews. Hub pages link to every child; children link back.
- Write for the reader first: the `human-copywriting` and `gambling-content-compliance` skills apply to every page.
- If the site targets several countries, use separate URLs + `hreflang`; never auto-redirect by IP for Googlebot.

## Before you finish

Run `npm run build && npm run seo:check` (fails on missing/duplicate titles, wrong canonicals, icon OG images, broken JSON-LD, affiliate links without `sponsored nofollow`, utility pages in the sitemap). Then open the generated `dist/<route>.html`: check the `<title>`, description, canonical, JSON-LD and that the main content is present as HTML. Confirm the route is in `dist/sitemap.xml`.
