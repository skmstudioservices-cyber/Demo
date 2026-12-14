# Build spec — AI Visibility Price Index

**Concept:** AI visibility, priced — what Brandy, Profound and the rest charge to tell an Indian shop what ChatGPT says about it (skmtools)
**Card:** https://app.notion.com/p/436d732a925f819d8febefedd10c048d · score 39/45 · T1 · window 30 days
**Source trend:** Product Hunt daily leaderboard, 14 December 2026 — https://www.producthunt.com/leaderboard/daily/2026/12/14
**Build type:** `tools` (a calculator, not an article)
**Hub:** https://skm-lab.pages.dev/builds/tools/ai-visibility-price-index/
**Target site:** skmtools → `/ai-visibility-price-index/`
**Publish by:** 2026-12-18 · **Hard stop:** 2027-01-13 (prices go stale; re-read the four pricing pages before promotion)

---

## The one-line pitch

Every AI-visibility vendor sells a different unit — prompts, credits, checks, responses — so the only honest comparison is rupees per 1,000 answers, and at 25 prompts across 4 engines the published plans spread 8.25×.

## The correction this build carries

The card named Brandy alongside Profound as an AI-visibility tracker. Brandy (brandyhq.com) is brand asset management — logos, colours, fonts, guideline pages — priced from $0 to $500 a month by brand space, with no prompt tracking at all. It was checked on 14 December 2026 and excluded. A page that prices Brandy as an AI-visibility tool would be wrong on its first line, which is exactly the kind of error this asset exists to catch. Profound stays in, but only as a named absence: it retired its Starter ($99) and Growth ($399) plans in September 2026 and now sells Enterprise by quote, so it has no price to convert.

## Page structure, section by section

1. **Navy masthead.** Eyebrow `SKM Lab · staging build · prices read 14 December 2026`; H1; dek. The date is in the eyebrow because the whole page is only true on the day it was read.
2. **Answer strip (four cells).** Your monthly answers · cheapest plan that covers you · its cost per 1,000 answers · the spread. This is the answer, above the fold, before any table.
3. **01 — your volume.** Four inputs: prompts, engines, checks per month, rupees per dollar. Defaults 25 / 4 / 30 / 92.5412. Under them, a live working strip that prints the arithmetic with the user's own numbers substituted.
4. **02 — the ledger.** Eleven plans, sorted by fit. Columns: vendor & plan · published price (with the vendor's own unit under it) · answers per month · your cost per month (₹ and $) · ₹ per 1,000 answers with a relative bar · covers you? · fit score · what the figure actually is (plan allowance / plan + overage / estimate for N subscriptions). The winning row is gold.
5. **03 — the arithmetic.** The five formulas in a monospace block, plus the weights stated in a red-bordered callout.
6. **04 — method and sources.** Per-plan table: billing unit as the vendor states it, capacity used here, date read, URL, and the note where two published readings disagree.
7. **05 — limits.** What the page cannot tell you: it has not tested any tool, does not know accuracy, and does not know which handles Hindi well.
8. **Footer.** Slug, staging/noindex, FX rate, and the fact that the arithmetic runs inside the file, offline.

## Data table

| Vendor | Plan | Price / month (USD) | Billing unit, as stated | Capacity used (answers/month) | Engines | Free tier | Read on | Source |
|---|---|---|---|---|---|---|---|---|
| Peec AI | Starter | 95 | prompts × models × daily | 4,500 (vendor states) | 3 | no | 2026-12-14 | https://peec.ai/pricing |
| Peec AI | Pro | 245 | prompts × models × daily | 13,500 (vendor states) | 3 | no | 2026-12-14 | https://peec.ai/pricing |
| Peec AI | Advanced | 495 | prompts × models × daily | 31,500 (vendor states) | 3 | no | 2026-12-14 | https://peec.ai/pricing |
| Otterly.AI | Lite | 29 | prompts × engines × 30 | 1,800 (15 × 4 × 30) | 4 | no | 2026-12-14 | https://otterly.ai/pricing |
| Rankscale | Pro | 99 | credits, 1 credit = 1 answer (floor) | 1,200 | 15 | no | 2026-12-14 | https://rankscale.ai/pricing |
| AthenaHQ | Starter | 295 | credits, 1 credit = 1 answer | 3,600 | 11 | yes ($25 credit) | 2026-12-14 | https://athenahq.ai/pricing |
| Scrunch AI | Core | 250 | responses | 5,000 | 4 | 7-day trial | 2026-12-14 | https://scrunch.com/pricing |
| Semrush | AI Visibility Toolkit, Base | 99 | prompts × platforms × 30 (disputed) | 3,000 | 4 | no | 2026-12-14 | https://www.semrush.com/pricing/ai/ |
| Ahrefs | Custom Prompts, Basic | 50 (+$0.020/check overage) | checks | 2,500 | 7 | no | 2026-12-14 | https://ahrefs.com/brand-radar |
| Ahrefs | Custom Prompts, Growth | 100 (+$0.015/check) | checks | 7,000 | 7 | no | 2026-12-14 | https://ahrefs.com/brand-radar |
| Ahrefs | Custom Prompts, Scale | 250 (+$0.010/check) | checks | 25,000 | 7 | no | 2026-12-14 | https://ahrefs.com/brand-radar |
| Profound | Enterprise | not published | quote only | — | up to 10 | trial only | 2026-12-14 | https://www.tryprofound.com/pricing |

**Derived figures, all arithmetic on the rows above:**

- FX: 1 USD = ₹92.5412, fxfeed.io quote dated 14 December 2026 (https://fxfeed.io/currencies/inr/2026-12).
- Sample volume: 25 prompts × 4 engines × 30 checks = **3,000 answers a month**.
- Cheapest covering plan: Ahrefs Custom Prompts Basic, $50 + 500 × $0.020 = $60 → ₹5,552.47 → **₹1,850.82 per 1,000 answers**.
- Dearest covering plan: Peec AI Advanced, ₹45,807.89 → ₹15,269.30 per 1,000. Spread **8.25×**.
- Annual at the cheapest covering plan: ₹5,552.47 × 12 = **₹66,629.64**.

**Disputed readings, named on the page:**

- Otterly Lite: 15 prompts on its own page; 16 on one round-up, 20 on another, both claiming the vendor page. The lower figure is used.
- Scrunch Core: 5,000 answers in one reading, 15,000 responses in another. Lower used.
- Rankscale Pro: 1,200 credits, but the vendor says credits buy up to 4,800 answers on cheap engines. The 1-credit floor is used.
- Semrush Base: 25 prompts, but Semrush does not publish whether a prompt on four platforms consumes one slot or four. The one-slot reading is used; the four-slot reading would make it ₹12,214 per 1,000.

## Copy blocks

**Headline (H1):** AI visibility, priced in rupees per 1,000 answers

**Subhead:** Eleven published plans, four different billing units, one exchange rate. Set your own prompt volume and this page prices every plan against it — then prints the arithmetic so you can check it.

**The quotable line** (for a journalist, a Reddit answer, or the meta description): *At 25 prompts across four AI engines, the published AI-visibility plans cost between ₹1,851 and ₹15,269 per 1,000 answers — an 8.25× spread for the same unit, because no two vendors sell the same one.*

**Second quotable line:** *Profound no longer publishes a price at all: it retired its $99 and $399 plans in September 2026 and quotes Enterprise only, so the only honest row for it is "not published".*

**Call to action (primary):** Check your own shop free — run the AI-visibility audit on skmtools. → `/audit/`
**Call to action (secondary, low commitment):** Get the price re-read — the four pricing pages behind this ledger, re-checked monthly, by email.

## SEO

**Title:** `AI Visibility Tool Pricing India | Cost per 1,000 AI Answers` (formula: target keyword | searcher's outcome)

**Meta description (154 chars):** `Eleven AI visibility plans in rupees per 1,000 AI answers at 92.54/USD. Set your prompts and engines, see the real monthly cost, check the arithmetic.`

**Slug:** `/ai-visibility-price-index/`

**H1:** as above. **H2s:** Your volume · The ledger · The arithmetic · Method and sources · What this page cannot tell you.

**Schema — `SoftwareApplication` list plus a `FAQPage`, both inline JSON-LD:**

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Dataset",
      "name": "AI visibility tool price index, India, December 2026",
      "description": "Eleven published AI-visibility plans converted to rupees per 1,000 AI answers at the 14 December 2026 USD/INR rate of 92.5412.",
      "dateModified": "2026-12-14",
      "creator": {"@type": "Organization", "name": "SKM Studio Network"},
      "variableMeasured": ["published monthly price (USD)", "monthly answer allowance", "engines included", "rupees per 1,000 answers"],
      "citation": ["https://peec.ai/pricing", "https://otterly.ai/pricing", "https://rankscale.ai/pricing", "https://athenahq.ai/pricing", "https://scrunch.com/pricing", "https://www.semrush.com/pricing/ai/", "https://ahrefs.com/brand-radar", "https://www.tryprofound.com/pricing"]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type": "Question", "name": "How much does an AI visibility tool cost in India?", "acceptedAnswer": {"@type": "Answer", "text": "At 25 prompts across four engines and daily checks, the eleven published plans in this ledger run from about ₹5,552 to ₹45,808 a month, or ₹1,851 to ₹15,269 per 1,000 AI answers, at 92.5412 rupees to the dollar on 14 December 2026."}},
        {"@type": "Question", "name": "Why can't I compare the plans by their monthly price?", "acceptedAnswer": {"@type": "Answer", "text": "Because four different units are being sold: prompts, credits, checks and responses. A $99 plan tracking 50 prompts on three models daily is 4,500 answers a month; a $99 plan with 1,200 credits is 1,200 answers at the floor. Dividing by the answer count is the only comparison that survives."}},
        {"@type": "Question", "name": "Does Profound publish a price?", "acceptedAnswer": {"@type": "Answer", "text": "No. Profound retired its Starter and Growth plans in September 2026 and now sells Enterprise by quote, according to the FAQ on its own pricing page, last updated 16 November 2026."}}
      ]
    }
  ]
}
```

## Internal links to money pages

| Anchor text | Destination | Why |
|---|---|---|
| "check your own shop free" | skmtools `/audit/` | the conversion: a free AI-visibility run, then the paid audit enquiry |
| "what ChatGPT actually says about your shop" | skmtools AI-visibility checker | the same audience, one step earlier |
| "the AI Click Share baseline" | skmtools `/ai-click-share/` | readers who want their own first-party AI traffic number, not a vendor's |
| "near-me pages and AI answers" | SKM-Studio `/near-me-ai-proof/` | the portfolio's own evidence page |
| "rupee cost of a 50 bps repo move" | skmtools `/emi-repricing-clock/` | cross-sell to the other calculator the same SMB owner uses |

## Outreach list — named, with why each one would care

1. **Product Hunt** — the trend source. A comment on the 14 December AI-visibility launches linking the price index is on-topic and not spam. One comment, no link-drop in the launch page itself.
2. **Search Engine Land (India/global)** — runs "what tools cost" pieces; the 8.25× spread is a citable sentence.
3. **Search Engine Journal** — same beat, more SEO-practitioner audience; the "four billing units" framing is a column idea, not just a link.
4. **TechFromEurope.eu** — publishes dated price ledgers per product (Peec, Profound). A cross-market comparison with India's FX line is a natural extension of what they already do.
5. **Apiserpent.com** — wrote the "Profound retired its self-serve plans" piece and the Ahrefs-vs-Semrush unit comparison; this build is the calculator their articles imply.
6. **SEO Tool Ledger / BestAEOtools / Supereo** — price-comparison blogs that would link a calculator they cannot build themselves.
7. **r/SEO and r/bigseo** — a genuine "here is every plan converted to one unit, sources dated" post; answer the pricing threads, do not post blind.
8. **r/IndianStartups and r/IndiaBusiness** — the ₹ angle is the hook; the 8.25× spread is the argument.
9. **Small Indian SEO newsletters** (SEO India Digest, Growth Bytes) — one-paragraph pitch: an India-priced version of a US-only comparison.
10. **GEO/AEO agency blogs in India** — they quote vendor prices in dollars and lose the rupee conversion; give them the table with attribution.

## Money layer

- **Click path:** ledger table → "check your own shop free" → skmtools AI-visibility run → audit result → enquiry form.
- **Gating:** the calculator is free and ungated (it earns the link). The monthly price re-read is the email capture: a 12-line email, no PDF.
- **Affiliate/sponsor:** none on the ledger. A paid placement inside a price comparison destroys the only asset — the arithmetic. A single "sponsor this ledger" line in the footer is the ceiling.
- **Two adjacent businesses:** (a) a ₹4,999 "what does ChatGPT say about your shop" audit pack for Indian SMBs, delivered from the same tool; (b) a quarterly India AI-visibility price report sold to agencies at ₹2,000, which is the tracker idea in the ideas library.
- **Follow-ups that keep it alive:** monthly price re-read (the tracker), a "cheapest plan for 5 / 25 / 100 / 500 prompts" ladder, and a Hindi-query test page once the language column can be filled from vendor docs rather than guesses.

## Handoff

| Job | Agent | Why |
|---|---|---|
| Fill the language column (does each tool handle Hindi queries) | **Data Collector** | needs vendor docs read one by one; the page currently says "not stated" rather than guessing |
| Re-read the four pricing pages before promotion | **Data Collector** | prices move; the page is only true on its read date |
| The visual on skmtools | **Design** | the hub page is a spec, not the production artefact |
| Publish into skmtools' own stack, schema, sitemap | **Dev** | the hub is noindex staging |

## Risk line

Naming competitors is fine only with a link to each vendor's own published price and the fetch date. No claim about any tool's accuracy, no disparagement, and a plain statement that the page has not tested them. Brand safety: low. The one correction carried is factual (Brandy is brand asset management) and is stated with its source, not as an opinion about Brandy.
