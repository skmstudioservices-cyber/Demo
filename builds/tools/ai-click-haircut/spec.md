# Build spec — The AI click haircut

**Slug:** `ai-click-haircut`
**Type:** `tools` (a calculator: inputs in, a rupee figure out)
**Target site:** skmtools — `/tools/ai-click-haircut/`
**Promotes to:** skmtools, beside the existing AI-visibility checker, so the checker finds the problem and this page prices it.
**Built:** 18 December 2026 · **Publish by:** 20 December 2026 · **Hard stop:** 15 February 2027 (the settlement's "coming months" will be dated by then; refresh or the page reads stale)
**Score:** 38/45 · **Verdict:** SHIP NOW · **Tier:** T0 · **Window:** 60 days

---

## 1. The one-line pitch

Google will pay $1 billion and let schools and parents run Search with no AI Overview, no AI Mode and no Lens. That makes the AI layer a switch Google can implement per account — so what it takes off a business's clicks is a number, not a mood. This page prices it from three published click-through studies and prints every substitution.

## 2. Why this page exists now

| Date | Event | Source |
|---|---|---|
| 16 Dec 2026 | Google agrees to pay $1 billion and to let parents and schools use Search without AI Mode, settling FTC claims. FTC official called it the largest penalty under the Children's Online Privacy Protection Rule. | Reuters, 16 Dec 2026 — https://www.reuters.com/business/google-pay-1-billion-let-schools-opt-out-ai-mode-ftc-settlement-2026-12-16/ |
| 16 Dec 2026 | Google confirms K-12 administrators globally can choose a Search without AI Overviews, AI Mode or Lens, and parents can disable Gemini through Family Link, "in the coming months". | Google blog, 16 Dec 2026 — https://blog.google/products-and-platforms/products/education/ai-products-controls/ |
| 16 Dec 2026 | FTC complaint alleges Google integrated AI features into Search for children without parental consent; settlement carries no admission of wrongdoing. | AP, 16 Dec 2026 — https://apnews.com/article/google-artificial-intelligence-education-students-39f1e77e7fe235b8b00e10af06ef8b27 ; ABC News, 16 Dec 2026 — https://abcnews.com/Business/google-pay-1-billion-schools-opt-ai-settlement/story?id=138983911 |
| 16 Dec 2026 | Largest COPPA penalty on record, per the FTC; Google says the deal was voluntary. | CBS News, 17 Dec 2026 — https://www.cbsnews.com/news/google-ftc-settlement-1-billion-kids-privacy-schools-ai-search/ ; NBC News, 16 Dec 2026 — https://www.nbcnews.com/tech/tech-news/google-ai-search-student-devices-schools-can-disable-features-1b-ftc-s-rcna614970 |

The angle nobody has taken: every outlet covered the settlement as a child-privacy story. None of them turned it into the publisher's question — *the AI layer can be switched off per account, so how much of my click is it holding?*

## 3. Page structure, section by section

| # | Section | Job | Content |
|---|---|---|---|
| — | Header | Stamp the snapshot before anything else | Kicker, H1, standfirst (the settlement in two sentences), stamp block: what is dated, what is not live |
| 01 | What the settlement actually switches | The news payload above the fold | Five-row table: AI Overviews / AI Mode / Lens / Gemini / everyone else. Column four separates "Committed" from "Not covered" — the last row is the argument |
| 02 | The haircut on your own numbers | The calculator | Six inputs, eight outputs, the hero loss figure, a working strip that reprints every substitution |
| 03 | The position ladder | The table a journalist can quote | Ten rows: position, sourced haircut, bar, clicks lost at the reader's impressions. The reader's own row highlights |
| 04 | What the studies actually measured | Method transparency | Four rows: study, date, sample, result. Plus why the numbers differ (units, countries, query mix) |
| 05 | FAQ | Long-tail capture and objection handling | Six questions, `<details>` blocks, first one open |
| — | Footer | What it does not claim | Attribution, no-advice line, full source list |

## 4. The formula, with the weight of every input

```
C₀  = I × CTR₀                        clicks with no AI answer
H   = A × h(pos)                      the haircut, as a share of clicks
L   = I × A × CTR₀ × h(pos)           clicks lost a month
C₁  = C₀ − L                          clicks kept
E   = L × R                           enquiries lost
₹m  = E × V                           value a month
₹y  = 12 × ₹m
ΔI  = I × H ÷ (1 − H)                 extra impressions needed to hold clicks level
CTR′ = CTR₀ ÷ (1 − H)                 the CTR you would need instead
```

| Input | Symbol | Weight in `L` | Default | Where the default comes from |
|---|---|---|---|---|
| Monthly impressions | `I` | linear, coefficient `A·CTR₀·h` = **0.04408 clicks per impression** | 10,000 | Sample input, labelled |
| Share of impressions showing an AI answer | `A` | linear, **+4.408 clicks per percentage point** | 100% | Assumption. No published India figure exists; 100% is the worst case and the page says so |
| Baseline CTR | `CTR₀` | linear, **+58 clicks per percentage point** | 7.6% | Ahrefs, 4 Feb 2026: position-1 informational CTR, December 2023 |
| Position haircut | `h(pos)` | linear, **+7.6 clicks per percentage point**; comes from a lookup, not a slider | pos 1 → 58.0% | Ahrefs, 4 Feb 2026, position table |
| Lead rate | `R` | only in `E` and `₹`, not in `L` | 3% | Editable placeholder, labelled |
| Value per enquiry | `V` | only in `₹`, not in `L` | ₹5,000 | Editable placeholder, labelled |

**Sample run printed on the page (pos 1, all other defaults):** 10,000 × 7.6% = **760** clicks without AI; 760 × 58% = **440.8** lost; **319.2** kept; 440.8 × 3% = **13.224** enquiries lost; × ₹5,000 = **₹66,120 a month**, **₹7,93,440 a year**; extra impressions needed 10,000 × 0.58 ÷ 0.42 = **+13,810**; CTR needed 7.6% ÷ 0.42 = **18.10%**.

## 5. The data table

| Column | Values | Source | Date |
|---|---|---|---|
| Position-1 CTR effect of an AI Overview | −58.0% | Ahrefs, "Update: AI Overviews Reduce Clicks by 58%" | 4 Feb 2026 |
| Positions 2–10 | −50.8 / −46.4 / −38.8 / −32.6 / −30.5 / −29.7 / −28.8 / −29.7 / −19.4 % | Ahrefs, same study | 4 Feb 2026 |
| Pre-AI position-1 CTR, informational | 7.6% (Dec 2023) → 3.9% (Dec 2025) | Ahrefs, same study | 4 Feb 2026 |
| Earlier measurement, same method | −34.5% at position 1 | Ahrefs, "AI Overviews Reduce Clicks by 34.5%" | 17 Apr 2025 |
| Click per search visit | 8% with a summary, 15% without; 1% click inside the summary; session ends 26% vs 16% | Pew Research Center, 900 adults, 68,879 searches, March 2025 | 22 Jul 2025 |
| Average CTR change across accounts | −15.49%; −37.04% with a featured snippet; −19.98% non-branded | Amsive, 700,000 keywords, via Search Engine Land | 21 Apr 2025 |
| Settlement terms | $1bn; web-search mode; K-12 admins and parents; "in the coming months" | Reuters + Google blog | 16 Dec 2026 |

**Not used, and why:** no Indian AI-Overview coverage figure exists, so the page prints none and makes `A` an input. No number is carried over from any prior run.

## 6. Copy blocks

**Headline (H1):** What an AI answer takes off your click

**Subhead:** On 16 December 2026 Google agreed to pay $1 billion and to let schools and parents run Search without AI Overviews, AI Mode or Lens. That makes the AI layer a switch, not weather. This page prices what the switch costs a business whose clicks sit under it — from three published click-through studies, each named and dated.

**The quotable line (for a journalist, one sentence):** At a 58% position-1 haircut, a page earning 10,000 impressions a month loses 441 clicks a month — and needs 13,810 impressions, 138% more, to get them back.

**Second quotable line:** The FTC settlement gives schools a switch and gives publishers nothing; the only thing it gives a publisher is proof that the AI layer is a setting.

**Call to action (primary):** Run the AI-visibility check on your own business name — does an AI answer name you, or your competitor?

**Call to action (secondary):** Get the monthly haircut for your site — paste your Search Console CTR and we email the figure when Google dates the rollout.

## 7. SEO

**Title (formula `Target Keyword | Benefit or Searcher's Outcome`):**
`AI Overviews CTR loss calculator | What an AI answer costs your clicks`

**Meta description (154 characters):**
`Enter impressions, position and CTR. Get the clicks an AI answer takes, in rupees, from Ahrefs' 58% position-1 figure and Pew's 8% vs 15%.`

**H1:** What an AI answer takes off your click
**URL:** `/tools/ai-click-haircut/`
**Compact keywords targeted:** ai overviews ctr drop · ai overviews click loss calculator · how much traffic do ai overviews take · google ftc settlement ai mode opt out · is my site in ai overviews · ai visibility audit india · ai overviews effect on clicks by position
**Demand evidence:** no search-volume figure was obtained for this run. The trigger is a rank, not a count: the story ran on the Hacker News front page on 17 December 2026 and across Reuters, AP, NBC, CBS, NPR, ABC and TechCrunch within 24 hours. Volume evidence must be pulled from Search Console after promotion, not asserted here.

**Schema (JSON-LD, three blocks):**

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "The AI click haircut",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Any",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "description": "Calculates the clicks and rupee value an AI answer removes from a page, from the published position-by-position click-through figures.",
      "isAccessibleForFree": true
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Does the FTC settlement help an Indian business?",
          "acceptedAnswer": { "@type": "Answer", "text": "Not directly. The controls are for K-12 administrators and for parents on a child's account. What it proves is that the AI layer is a per-account setting Google can implement." } },
        { "@type": "Question", "name": "Is 58% the right haircut to use?",
          "acceptedAnswer": { "@type": "Answer", "text": "It is the right starting figure if you rank first for informational queries, because that is the Ahrefs sample (4 February 2026). Change the position and your own baseline CTR and the calculator follows." } },
        { "@type": "Question", "name": "What if only some of my queries show an AI answer?",
          "acceptedAnswer": { "@type": "Answer", "text": "Set the share to that percentage. The haircut is linear in it: 20% of impressions at a 58% position-1 effect is an 11.6% haircut, not 58%." } }
      ]
    },
    {
      "@type": "Dataset",
      "name": "Published click-through effects of AI Overviews, 2025-2026",
      "creator": { "@type": "Organization", "name": "SKM Studio" },
      "datePublished": "2026-12-18",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "description": "Position-by-position click-through effects from Ahrefs (4 Feb 2026, 17 Apr 2025), Pew Research Center (22 Jul 2025) and Amsive via Search Engine Land (21 Apr 2025), with method notes and sample sizes."
    }
  ]
}
```

## 8. Internal links (skmtools, on promotion)

| Link to | Anchor text | Why |
|---|---|---|
| `/tools/ai-visibility-check/` | Check whether an AI answer names your business | The finder; this page is the pricer. Reciprocal link at the top of both |
| `/tools/ai-click-gap/` | The AI click gap, by site | Same audience, different measurement |
| `/tools/ai-mode-baseline/` | Baseline your AI Mode traffic in Search Console | Search Console started reporting AI Mode on 4 Dec 2026; this is where the reader gets their own `A` |
| `/tools/ai-visibility-error-bars/` | Six AI-visibility tools, and what each counts | For the reader who wants to buy a monitor |
| `/tools/ai-quote-integrity-check/` | Is the AI quoting your price right? | The next question after "am I cited" |
| `/tools/near-me-ai-proof/` | Why near-me queries survive the AI layer | The portfolio argument, for the reader who owns a local site |

Outbound: Reuters and the Google blog post as the primary sources, nofollow-free, opening in a new tab.

## 9. Named outreach list

| Who | Why they would care | The one line to send |
|---|---|---|
| Search Engine Land (news desk) | Ran the Pew and Amsive studies; this is the calculator those studies imply | "You covered the CTR studies. Here is the per-site calculator built from all four, with the method printed." |
| Search Engine Roundtable (Barry Schwartz) | Covers every Google AI-search change within hours | "The settlement gave schools a switch. This prices what the switch is worth to a publisher." |
| Search Engine Journal | Publishes AI-search measurement pieces weekly | "One table, four studies, ten positions, and the arithmetic visible." |
| Ahrefs blog (Ryan Law) | Author of both CTR studies; a calculator using his numbers is a citation he can check | "Your 58% figure, applied per position, with the sample inputs printed — tell me if the weighting is wrong." |
| Aleyda Solis, SEOFOMO newsletter | Curates measurement tools for a practitioner list | One paragraph plus the URL; no pitch |
| Detailed.com (Glen Allsopp) | Publishes AI-search traffic studies on real sites | "You have the site-level data; this is the public-data version, and it disagrees with a single-number headline." |
| TechCrunch / The Verge | Covered the settlement as a privacy story | "The settlement's second-order effect: the AI layer is now provably switchable, which makes the traffic loss a setting." |
| Hacker News | The story was on the front page on 17 Dec 2026 | Submit the calculator, not an essay; the working strip is what survives the comment thread |
| r/TechSEO and r/SEO | Practitioners arguing about the 34.5% vs 58% gap | Post the method table, invite correction on the units |
| Inc42 / Storyboard18 / afaqs | Indian marketing trade press, needs an India angle | "No Indian coverage figure exists for AI Overviews — say so on the record, and here is what a shop can still measure." |
| Small Indian SEO newsletters and agency blogs (e.g. a 2,000-subscriber practitioner list) | Would link to a free tool that prints its own maths | Offer the calculator plus the JSON-LD as a drop-in |

## 10. Money layer

- **Money page:** skmtools business-visibility audit. Click path: calculator result → "your haircut is X, here is the enquiry value you are losing" → "run the free AI-visibility check" → audit result page → service enquiry.
- **Gating:** the calculator is fully free and ungated; the email capture sits under the result ("send me the figure when Google dates the rollout"). A gated calculator on a breaking story loses the link, and the link is the asset.
- **Adjacent revenue:** a paid monthly AI-visibility report for agencies (₹2,999/month), and a sponsored placement for one AI-visibility vendor that passes a stated test.
- **Follow-ups:** a quarterly refresh of the position ladder as Ahrefs republishes; a "dated rollout" page the day Google names a date; an India-only coverage survey run on the portfolio's own 84 properties, which would be the first first-party Indian figure and the strongest possible link magnet.

## 11. Risk line

Arithmetic only, never advice. The FTC's allegations are attributed to the FTC; Google denies wrongdoing and the settlement records no admission — the page says both. No Indian rollout date is printed, because Google said "in the coming months". The 58% figure is always presented as a US-sample study result with its sample size and method, never as a fact about Indian traffic. No named jeweller, publisher or agency is accused of anything.
