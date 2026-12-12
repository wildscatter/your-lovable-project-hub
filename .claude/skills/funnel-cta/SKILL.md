---
name: funnel-cta
description: Rules for the two conversion actions on WildScatter, the Telegram button and the fast bonus / VIP offer button. Use when adding, moving, restyling or tracking a CTA, building the hero, sticky/floating buttons, bonus cards, or any page section meant to convert visitors.
---

# Funnel CTAs: Telegram + fast bonus

The site is a funnel. Every page has one job: move a visitor to **join Telegram** or **claim a bonus** (VIP offer wizard / casino link), without hurting trust or SEO.

## Where things live

- Telegram URL: `src/lib/telegram.ts` (`telegramUrl`). **Always import it**; never paste the link anywhere else.
- Floating buttons: `src/components/casino/FloatingCTA.tsx` (Telegram + VIP offer, opens `VipOfferWizard`).
- Header CTA: `src/components/casino/Header.tsx`. Hero: `Hero.tsx`. Casino list: `TopCasinos.tsx`.
- Analytics: PostHog (`posthog.capture`).

## Placement

1. **Above the fold on mobile (375×667)**: the hero shows the value in one line and one primary button. The second action may be a secondary (outline/ghost) button. Never two equal-weight buttons fighting.
2. **Repeat, don't spam**: hero, after the bonus/casino list, end of every article, plus one persistent element (floating button or a mobile bottom bar). Not in every section.
3. **Floating/sticky elements** must not cover content, cookie banners, form inputs, or the page's own CTA. Respect `env(safe-area-inset-bottom)`. Reserve space so they don't cause layout shift.
4. Thumb reach: primary mobile actions sit in the bottom half; tap targets ≥ 44×44 px with ≥ 8 px between them.

## Look

- One primary button style per page. The fast bonus button uses the accent color; the Telegram button may keep Telegram blue (`#2AABEE`) with its paper-plane icon, because recognition beats brand consistency here.
- Label = what happens next, verb first, specific: "Get 100 free spins", "Join our Telegram". Not "Submit", "Click here", "Learn more".
- One short reassurance line under a primary CTA is allowed: "18+ · T&Cs apply · No spam". Keep it true.
- Press feedback (`active:scale-[0.97]`), hover only on hover-capable devices, focus-visible ring. Use Emil's `emil-design-eng` for details; no bouncing/pulsing/shaking attention animations on a loop.

## Honesty (non-negotiable)

- No fake countdowns, fake "only 3 left", fake live counters, or pre-ticked consent boxes.
- Bonus amounts and terms shown next to a CTA must match the operator's current terms and include the key condition (wagering, min deposit). See `gambling-content-compliance`.

## Tracking

Every CTA fires one PostHog event with a `location` property, using the existing names:
- `telegram_link_clicked` `{ location: "hero" | "header" | "floating_cta" | "article_end" | ... }`
- For bonus/VIP actions reuse the existing event names in the codebase (grep `posthog.capture` first); add a new name only if none fits, in `snake_case`, `object_action` form.
Outbound affiliate links keep their tracking params; don't strip query strings.

## Done means

- Both actions are reachable within one scroll on mobile and desktop on every public page.
- No CTA covers content at 320 px width.
- Events fire once per click (check PostHog debug or the network tab).
