---
name: cro-scorecard
description: Score a WildScatter page or the whole funnel out of 10 for how likely a visitor is to join Telegram or click a bonus, using persona walk-throughs, a fixed rubric and PostHog data. Use when asked "how good is the site for conversion", "will people click", "rate the funnel", or before and after a redesign.
---

# Conversion scorecard

The site has two goals: **Telegram join** and **bonus click** (affiliate link). This skill gives a repeatable score so two reviews a month apart can be compared. Score what a visitor actually sees and can do, not what the code intends.

## 1. Gather evidence (always all three)

1. **Simulation**: `npm run build`, then `npx vite preview --host 127.0.0.1 --port 4173`, then
   `node .claude/skills/cro-scorecard/simulate.mjs http://127.0.0.1:4173 / /blog /blog/<slug>`.
   It reports, per persona and page: first Telegram and bonus CTA position (in screens), tap-target size, word count, whether 18+ is shown, and whether PostHog sends anything. To check the live site, pass `https://wildscatter.com` if the network allows it, or open it in a browser and read the same values.
2. **Follow each CTA one step**: open the Telegram link and read what the visitor lands on (group or personal chat, member count, request-to-join). Open the bonus link's domain only to confirm it resolves; never sign up or deposit.
3. **PostHog** (read only): pageviews by path, device and referrer; `telegram_link_clicked` and `casino_affiliate_link_clicked` by `location`. Report the sample size. Under ~300 visitors per page, say the data cannot rank anything yet and score from the walk-through.

## 2. Personas

Walk each one through and write 2-4 lines of what they see, think and do.

| Persona | Entry | Device | What they need in 5 seconds |
| --- | --- | --- | --- |
| Cold social visitor | `/` from Instagram/TikTok bio link | mobile | Who is this, what do I get, one obvious tap |
| Google searcher | a blog post from a query like "no deposit bonus" | mobile + desktop | The answer they searched for, then a relevant next step without scrolling 3 screens |
| Returning player | `/` direct | mobile | The fastest route to today's code or offer |
| Sceptic | any page | desktop | Who runs this, 18+, terms, responsible gambling, does the Telegram look real |

## 3. Rubric (each 0-10, show one line of evidence per score)

| Area | 9-10 | 5-6 | 0-2 |
| --- | --- | --- | --- |
| **Conversion** | Both CTAs within the first screen on every public page, labels say what you get, landing step matches the promise | CTAs on some pages only, or a promise the next step does not keep | No CTA on entry pages, or broken link |
| **Clarity** | A stranger can say what the site offers after 5 s | Offer is implied (photo, mood) but not stated | Visitor cannot tell what happens on click |
| **Interactivity** | One-tap path plus a reason to come back (fresh codes, a question answered) | Static page, one tap | Nothing to do, or forms that block |
| **Trust** | Real operator info, consistent brand across pages, honest numbers, visible 18+/T&Cs/affiliate note | Disclosures present but social signals weak or mismatched | Fake urgency, invented claims, hidden disclosures |
| **Mobile** | 44 px+ tap targets, no jank, fast first paint, works at 320 px | Small secondary button, slow reveal | Overlaps, unreadable, CTA off-screen |
| **Measurability** | Every CTA fires its event with `location`, data arriving | Some CTAs untracked | Analytics not loading |

Overall = mean of the six, rounded to 0.5. Measurability caps nothing, but if it is 0-2 say first that no real numbers exist.

## 4. Output

- Score table, then persona notes.
- **Top 5 changes, ranked by (expected lift x confidence) / effort**, each with: what to change, where (`file:line`), why, and how to measure it (event + location).
- Never recommend fake urgency, fake counters, invented bonus amounts, hiding 18+/T&Cs, or anything `gambling-content-compliance` forbids. Use `TODO(verify)` for any bonus term not confirmed.
