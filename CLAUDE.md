# WildScatter

Personal contact page (wildscatter.com): the VIP manager's photo, the title and one Telegram button. As of December 2026 the site has no casino, bonus, gambling or affiliate content, and none should be added back. The older guidance below (funnel, affiliate links, blog) is kept for history only.
## Stack

- Vite + React 18 + TypeScript, Tailwind + shadcn/ui (Radix), react-router, react-helmet-async
- Prerendered to static HTML: `npm run build` runs a client build, an SSR build of `src/entry-server.tsx`, then `scripts/prerender.mjs` (writes `dist/<route>.html` and `dist/sitemap.xml`)
- Supabase (auth/data), PostHog (analytics), Cloudflare (`wrangler.jsonc`, `public/_redirects`)
- Originally generated with Lovable; Lovable may also push to this repo

## Commands

- `npm run dev` · `npm run build` · `npm run lint` · `npm test`
- `npm run seo:check`: SEO check of the prerendered `dist/` (run after `npm run build`; fails on SEO errors)

## Key files

- Routes: `src/App.tsx`; prerendered routes: `publicRoutes` / `privateRoutes` in `src/entry-server.tsx`
- SEO tags: `src/components/SEOHead.tsx`
- Telegram link: `src/lib/telegram.ts` (import `telegramUrl`, never hard-code the link)
- Funnel components: `src/components/casino/` (Header, Hero, FloatingCTA, TopCasinos, VipOfferWizard, Chatbot, Footer...)
- Blog content: `src/data/blogPosts.ts`

## Rules

- Nothing SEO-relevant may depend on `useEffect`/`window`: it must be in the prerendered HTML. No browser globals at module level.
- A new public page must be added to `publicRoutes` and render one `<SEOHead>`.
- Keep the PostHog `capture` events on every CTA (`telegram_link_clicked` with a `location`).
- Affiliate links: `rel="sponsored nofollow noopener"`. 18+, T&Cs and responsible gambling links stay visible.
- Copy: specific, plain, no hype; never invent bonus terms (`TODO(verify)` instead).

## Skills and agents

Project skills and Emil Kowalski's design skills live in `.claude/skills/` (see its README). Subagents live in `.claude/agents/`:

- `design-engineer`: builds/polishes UI with Emil's skills
- `design-reviewer`: strict read-only design/UX/funnel review
- `seo-auditor`: technical + on-page SEO audit of the prerendered output (read-only)
- `seo-fixer`: applies SEO fixes from an audit, then re-runs `npm run seo:check`
- `conversion-copywriter`: hero, CTA, Telegram and bonus microcopy
- `casino-content-writer`: blog posts, bonus guides, reviews, FAQs
- `compliance-checker`: responsible gambling / advertising check
- `conversion-analyst`: scores Telegram/bonus conversion /10 with persona simulation and PostHog (read-only)
- `code-reviewer`: correctness, SSR safety, performance, a11y, security

Suggested redesign loop: `seo-auditor` (baseline) → `design-engineer` (build, use `/prototype` for open questions) → `design-reviewer` + `compliance-checker` + `code-reviewer` → fix (`seo-fixer` for SEO) → `seo-auditor` again.
