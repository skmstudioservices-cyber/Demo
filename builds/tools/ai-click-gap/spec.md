# Build spec — The AI click gap (skmtools)

**Concept:** Search Console now reports clicks from AI Overviews and AI Mode. Nobody has published the arithmetic that turns those clicks into "what you would have had". This page does it for one site's own numbers.

**Target:** `skmtools` → `/ai-click-gap/`
**Type:** tools · **Tier:** T0 (breaking, 0–48h) with T4 shelf life
**Verdict:** SHIP NOW · **Score:** 38/45
**Publish by:** 5 December 2026. The news hook is the global rollout of AI click data in Search Console, announced 1 December 2026, ahead of the UK CMA's 3 December deadline. After that it becomes an evergreen reference and the hook weakens.

---

## 1. Why this page and not another AQI or fuel tracker

The portfolio already has live cards for the RBI decision, the frozen petrol price, the CNG hikes, the fog cancellations and the AQI scale. Those are covered. This is the one thing in this week's sweep with **no card, no build and a shelf life measured in weeks**: Google put AI-click data into every publisher's Search Console on 1 December, and no Indian site has built the read for a small site owner.

## 2. Page structure

1. **Header** — kicker, H1 "What did AI answers actually cost you?", one-sentence standfirst that names the output (clicks you would have had).
2. **Two-pane calculator** — inputs left, output right. No scroll needed on a laptop.
3. **Method** — the formula, the evidence table, the worked example.
4. **Caveats** — four bullets that stop the number being quoted as a Google figure.
5. **Footer** — provenance and the no-data-leaves-the-page promise.

## 3. The data table

| Input | Where it comes from | Why it is asked |
|---|---|---|
| Impressions, last 28 days | Search Console → Performance, Total impressions | The denominator for both CTRs |
| Clicks, last 28 days | Same screen, same dates | The numerator |
| AI-answer share (0–100%) | User-set by searching their own top 20 queries | The one number that cannot be fetched for them |
| Value per click (₹) | Cost per lead × conversion rate, or AdSense revenue per click | Converts clicks into money |

| Output | Formula |
|---|---|
| CTR now | `clicks ÷ impressions` |
| Factor | `share × 0.398` |
| Clicks without AI answers | `clicks ÷ (1 − factor)` |
| Clicks lost | `clicks_without − clicks` |
| Share lost | `lost ÷ clicks_without` |
| Money lost | `lost × value_per_click` (×12 for a year) |

**The constant.** 0.398 is the click reduction where an AI Overview appears, from Agarwal & Sen's randomised controlled trial (US desktop Chrome, January–February 2026 searches, working paper April 2026): 0.37 clicks per search with an Overview against 0.62 without.

## 4. Copy blocks

**H1:** What did AI answers actually cost you?

**Subhead:** Search Console now reports clicks from AI Overviews and AI Mode. This turns four numbers into the one figure nobody publishes: the clicks your site would have had if no AI answer stood in front of the result.

**Quotable line (the one a journalist lifts):** "A site that shows up on 45% of searches with an AI answer is losing about 18% of the clicks it would otherwise get — and Search Console's new AI click column will show you a fraction of that."

**Call to action:** *Get the audit.* → `/audit/` paid tier. Secondary: "Send this page to whoever owns your Search Console."

## 5. SEO

- **Title tag:** `AI Overviews click loss calculator | How many clicks did AI answers take?`
- **Meta description:** `Enter your Search Console impressions, clicks and AI-answer share. See the clicks you would have had without AI Overviews, and what they were worth. Free, no signup.`
- **H1:** as above. **Slug:** `/ai-click-gap/`.
- **Schema:** `WebApplication` (name, applicationCategory `BusinessApplication`, offers price 0), `FAQPage` (the five questions below), `BreadcrumbList`.
- **FAQ block:**
  1. *How many clicks do AI Overviews take?* About 40% of the clicks on searches that show one — 0.37 against 0.62 clicks per search in a randomised experiment (Agarwal & Sen, 2026).
  2. *Does Search Console show AI clicks now?* Yes, from 1 December 2026, globally: clicks and CTR from AI Overviews and AI Mode, alongside impressions, plus Query Groups.
  3. *Why can't the calculator tell me my AI-answer share?* Because Google does not publish it per site, and any blanket figure would be an invention.
  4. *Is this a Google number?* No. It is your Search Console numbers plus one measured constant.
  5. *What is a click worth if I run AdSense?* Revenue per click from AdSense; for a service business, cost per lead × conversion rate.
- **Internal links:** `/ai-visibility-check/` (is your page even eligible to be cited), `/audit/` (the paid tier), the "near me is AI-proof" memo.
- **llms.txt:** add a line pointing to `/ai-click-gap/` with the one-line method, because the method paragraph is what an AI answer would quote.

## 6. Outreach list

| Who | Why they would care |
|---|---|
| Search Engine Land, Search Engine Roundtable | Covering the Search Console AI-click rollout daily; need a worked example, not another screenshot |
| Digiday and Press Gazette | Reporting the publisher click collapse; an Indian small-site datapoint is a fresh angle |
| Barry Adams, Polemic Digital | Publicly sceptical that AI click data will move anything — this page quantifies his scepticism |
| Indian SEO newsletters (Search Engine Journal India desk, Onely India, indie SEO Slacks) | No Indian-language or India-priced version of this calculation exists |
| Small-business communities: r/SEO, r/juststart, Indie Hackers | The "what is a click worth now" thread recurs weekly |

## 7. Money layer

- **Click path:** calculator → "Get the audit" → `/audit/` (paid). The calculator is free and ungated; the audit is the paid object.
- **Why free:** the number is the hook. Gating it kills the citation, which is the only reason a journalist links.
- **Email capture:** offer "email me this result" as a second button, not a wall.
- **Adjacent offers:** (1) a monthly "AI click gap" report for ₹2,999 a month, run on the client's own Search Console export; (2) a paid teardown of 20 queries showing which ones still return a click.
- **Follow-ups:** refresh the constant when a new RCT lands; add an annual "state of the AI click gap" page each December; add a batch mode that takes a CSV export.

## 8. Risk

Low. No named person, no allegation, no medical or financial advice. Two claims must stay attributed: the 39.8% is a working paper, not peer-reviewed, and Google disputes the scale of the loss. Never print the calculator output as a Google figure.

## 9. Promote

Move `index.html` to `skmtools.pages.dev/ai-click-gap/`, drop the `noindex` meta, add the three JSON-LD blocks from section 5, add the URL to `sitemap.xml` and `llms.txt`, and point the primary CTA at `/audit/`.
