# Build spec — AI visibility error bars

**Concept:** The AI-search console landscape — six tools, what each counts, and the one number none of them can see (skmtools)
**Slug:** `ai-visibility-error-bars`
**Build type:** tools (a calculator, not an explainer — it prints its own arithmetic)
**Tier:** T1 · **Window:** 45 days · **Score:** 38/45 · **Verdict:** SHIP NOW
**Built:** 2026-12-15 · **Publish by:** 2026-12-18 · **Hard stop:** 2027-01-29
**Target site:** skmtools · **Target path:** `/ai-visibility-error-bars/`
**Source trend:** https://www.producthunt.com/leaderboard/daily/2026/12/10 (10 Dec 2026), sharpened by Google Search Central, 1 Dec 2026.

---

## 1. The one-line pitch

Six tools now sell you a citation rate for AI answers. This page is the only one that prints the error bar on that rate — and shows that Google's own AI data arrives in 20-point bands, so the two numbers you can buy cannot be compared without arithmetic.

## 2. Who it is for and what they type

An agency owner or in-house marketer in India who has been quoted $29 to $495 a month for "AI visibility" and cannot tell whether a 3-point move in a dashboard is a result. They are not looking for a definition of GEO. They are about to choose a plan, or about to explain a plan to a client, and they need a number they can defend.

## 3. Page structure, section by section

| # | Section | Job | Content |
|---|---|---|---|
| 0 | Masthead | Establish that this is an instrument, not an essay | Kicker, H1, dek, a dateline strip carrying the three dates that matter (built, Google's AI-click release, vendor prices read) |
| 1 | Answer strip | Answer before scroll | Four figures: margin of error, smallest detectable lift, share of the advertised grid actually sampled, how many times finer the panel is than Google's band |
| 2 | Your plan, as a sample | Turn a pricing page into a sampling budget | Five inputs (prompts, engines, cadence, monthly answer cap, observed citation rate) plus five one-click presets that load real published plans |
| 3 | Two rulers | Make the resolution gap visible | Ruler A: point estimate with its 95% interval on a 0–100% scale. Ruler B: Google's five 20-point bands with the same point dropped into one of them |
| 4 | The working | Prove the arithmetic | Eight lines, each with the substitution shown, ending in a one-sentence verdict |
| 5 | Six tools, what each one counts | The buying-decision table | Six rows × six columns, with the blind spot named in the last column |
| 6 | The number none of them prints | The quotable argument | A pull-quote callout, the formula in plain words, and the 4.5% → 7.3% example that Google's bands cannot show |
| 7 | Method and sources | Earn the citation | Method paragraph stating the two assumptions this model breaks, then eight dated sources |
| 8 | Questions | Long-tail capture | Five FAQs, each answering a question the table raises |
| 9 | Footer | Staging disclosure and corrections line | Formula restated in one line; an explicit invitation to correct vendor figures |

## 4. The data table

Six rows. Every cell has a source; none is from memory.

| Column | What it holds | Source |
|---|---|---|
| Tool | The product name, plus the Google surface for the free row | Vendor pages as compiled by About Martech, prices read 12 Nov 2026; Google Search Console Help |
| What it counts | Mentions, citations, impressions, clicks, or share of voice — in the vendor's own terms | About Martech, 23 Nov 2026; Google Search Central, 1 Dec 2026 |
| Where the number comes from | First-party logs vs sampled prompts | Same |
| Published entry price | Monthly list price of the entry plan | About Martech, 23 Nov 2026 (prices read 12 Nov 2026) |
| Prompts / allowance | Prompt count, engine count, monthly answer or credit cap | Same |
| What it cannot see | The blind spot, stated as a limitation of method, never as an accusation | Derived: prompts × engines × runs vs the published cap |

**Rows:** Google Search Console (generative AI performance report) · Profound · Peec AI · Otterly.AI · Scrunch · AthenaHQ. A seventh layer — OpenAI's ChatGPT Business Hub, folded into Writesonic's AI Search Console on 10 Dec 2026 — is named in a note under the table rather than in it, because it counts links and clicks on one engine only and publishes no prompt allowance.

**Two consistency checks the table makes visible:**
- Peec AI's caps are exactly the daily grid of its prompt counts: 50 × 3 × 30 = 4,500; 150 × 3 × 30 = 13,500; 350 × 3 × 30 = 31,500.
- Scrunch Core advertises 125 prompts on 4 LLMs and a 5,000-response cap. The daily grid needs 15,000. Core samples a third of it.

**Missing, and said so on the page:** no vendor publishes an accuracy benchmark, and none publishes the answer count next to the percentage on the dashboard. The page does not imply either exists.

## 5. Copy blocks

**H1 (display):** What a 50-prompt panel cannot tell you

**Subhead:** Six tools now sell you a citation rate for AI answers. None of them prints the error bar on it. Google's own AI data arrives in 20-point bands. Enter what your plan actually samples and see what your number can resolve.

**The quotable line:** A citation rate without an answer count is a rumour with a decimal point.

**Second quotable line:** Google reports AI impression share in 20-point bands, so a brand that moves from 4.5% to 7.3% of answers — a 62% relative gain — produces no visible change in its own report.

**Call to action (above the fold, after the answer strip):** Run the free 10-point AI-visibility check on your own domain → skmtools audit.

**Micro-copy on the input card:** "Load a plan" — five presets, each labelled with the vendor and its published entry price, so the reader's first click is their own decision, not an abstract number.

**Footer corrections line:** No vendor has been asked to confirm these figures — corrections are welcome and will be dated.

## 6. SEO

**SEO title** (formula: `Target Keyword | Benefit or Searcher's Outcome`):
`AI visibility tool error bars | See what your citation rate can actually resolve`

**Meta description** (155 characters):
`Six AI visibility tools sell a citation rate. None prints the sampling error, and Google's bands are 20 points wide. Enter your plan and see what it resolves.`

**URL:** `/ai-visibility-error-bars/` — slug names the thing computed, not the trend. It survives the trend.

**H-structure:** H1 once; H2 per section (7); H3 only inside Method and the table's secondary label. No keyword stuffing: the primary phrase appears in the H1, the dek, the meta and one H2.

**Internal links (out):**
1. `/builds/tools/ai-visibility-price-index/` — the cost side of the same decision. Anchor: "what each plan costs per 1,000 answers".
2. `/builds/tools/ai-visibility-check/` — the free 10-point check. Anchor: "run the check on your own domain". Primary CTA.
3. `/builds/tools/ai-click-gap/` — the click-share side. Anchor: "what AI answers cost you in clicks".
4. `/builds/tools/ai-mode-baseline/` — Search Console baseline. Anchor: "set the Search Console baseline first".
5. SKM-Studio tools index. Anchor: "free browser tools".

**Internal links (in):** from each of the four pages above, in a single "before you buy" line; from the skmtools audit result page; from the ideas library entry for the price index.

## 7. Schema markup (JSON-LD, paste as one block)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "AI visibility error bars",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Any browser",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "description": "Computes the margin of error and the minimum detectable lift on an AI citation rate, from the prompts, engines and monthly answer cap of a published plan.",
      "featureList": "Margin of error at 95% confidence; minimum detectable difference at 80% power; sampled share of the advertised grid; resolution against Google's 20-point impression-share bands"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Is a ±1.38 point margin of error actually good?", "acceptedAnswer": { "@type": "Answer", "text": "At 4,500 answers a monthly move of 2.8 points or more is real at 80% power; anything under that is indistinguishable from sampling noise." } },
        { "@type": "Question", "name": "Why does the answer count matter more than the prompt count?", "acceptedAnswer": { "@type": "Answer", "text": "The standard error is computed on answers, not prompts. Fifty prompts asked once is 50 observations; fifty prompts on three engines daily for a month is 4,500." } },
        { "@type": "Question", "name": "Can I use Search Console instead and skip the subscription?", "acceptedAnswer": { "@type": "Answer", "text": "For Google surfaces yes, and it is free and first-party. The limit is resolution: impression share arrives in 20-point bands." } },
        { "@type": "Question", "name": "Does ChatGPT Business Hub replace a panel?", "acceptedAnswer": { "@type": "Answer", "text": "No. It is first-party and free with a claimed business, but it counts links and clicks from one engine only and shows neither the prompts nor the competitors behind them." } },
        { "@type": "Question", "name": "Why is the interval wider in real life than this page says?", "acceptedAnswer": { "@type": "Answer", "text": "Answers are not independent trials. Prompts overlap and repeat answers are near-identical, so the effective sample is smaller than the raw count. Treat the figure as a floor." } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Tools", "item": "https://skmtools.pages.dev/" },
        { "@type": "ListItem", "position": 2, "name": "AI visibility error bars", "item": "https://skmtools.pages.dev/ai-visibility-error-bars/" }
      ]
    }
  ]
}
```

## 8. Named outreach list

Each entry: who, why this page is useful to them specifically, and what to send.

| # | Who | Why they would cite it | What to send |
|---|---|---|---|
| 1 | **Search Engine Land** (Barry Schwartz's news desk covers every GSC change) | They covered the 1 Dec AI-click release; this page quantifies what that release cannot show | The 20-point band finding, with the 4.5% → 7.3% example and the Google blog citation |
| 2 | **Search Engine Roundtable** | Same beat, faster cycle, and it links primary analysis | One-paragraph summary plus the working formula and the hub URL |
| 3 | **Search Engine Journal** (already wrote the 31 Aug worldwide-rollout piece) | They noted the reports "don't indicate how many clicks" — this page is the follow-up with arithmetic | The Scrunch 125 × 4 × 30 = 15,000 finding, which needs no vendor comment to stand |
| 4 | **About Martech** (published the 23 Nov price compilation this table rests on) | A methodology page that reads their own numbers back at them is a natural reciprocal link | The two consistency checks (Peec's caps match its grid; Scrunch's does not), with a correction invitation |
| 5 | **Aleyda Solis, SEOFOMO** | Weekly newsletter that regularly features free tools with a method | The one-line pitch, the sample run, and the offline-openable prototype |
| 6 | **Glenn Gabe, G-Squared / Search News You Can Use** | Covers AI-surface measurement with scepticism about vendor numbers | The method paragraph, including the two assumptions the model breaks |
| 7 | **r/SEO and r/bigseo** (weekly "what tool" threads) | The question "which AI visibility tool" is asked weekly and answered with affiliate links | A plain answer with the calculator link, disclosed as our own build |
| 8 | **Indie Hackers / r/juststart** small-brand threads | Solo operators buying the $29 tier are exactly the ±2.2-point case | The Otterly Lite arithmetic, no pitch |
| 9 | **Chinmoy Pathak / Indian SEO communities on LinkedIn** (agency owners in Bengaluru, Pune, Noida) | Indian agencies are being sold these plans in rupees and cannot check the sample | A LinkedIn post with the sample run in the first line |
| 10 | **Writesonic, Peec AI, Otterly.AI and Scrunch product teams** (correction request, not outreach) | A dated table with a corrections line is a link they can defend internally | A short note: "here is what we recorded from your published page on 12 Nov 2026 — confirm or correct" |

**Do not** email Profound: it publishes no price, so there is nothing to correct and the email reads as a sales approach.

## 9. Distribution, beyond the page

- One LinkedIn post for Indian agency owners: the sample run as the first line, no link in the first comment.
- One answer in each of the two live Reddit "AI visibility tool" threads, disclosed.
- Newsletter to existing skmtools audit enquirers.
- A YouTube screen recording of the calculator, 90 seconds, same keyword.
- Quarterly refresh: re-read the four vendor pricing pages, bump the "prices read" date, re-run the table. The formula does not change, which is why the page outlives the trend.

## 10. Money layer

**Path:** page → "run the free 10-point check on your own domain" → skmtools audit result → enquiry form. The page earns the visit by answering the buying question; the audit earns the money by finding the fault.

**Gating:** free, no email. A gated version of the calculator would kill the link it is built to earn.

**Affiliate:** none on this page. Naming five vendors and taking a commission from any of them would void the comparison.

**Adjacent offers:** (1) a paid quarterly "AI visibility benchmark" report for Indian agencies, sold as a PDF with the panel arithmetic shown; (2) a ₹15,000 one-off "sample your own prompt set" service that runs the reader's 50 prompts and hands back a table with intervals.

**Follow-ups that keep it alive:** the quarterly price refresh; a `/ai-visibility-error-bars/method/` sub-page if the clustering question draws traffic; a comparison with the click-side page once Search Console has 90 days of AI click data.

## 11. Risk

Naming live competitors and pricing them is fair comment. Every method claim is attributed to the vendor's own published page with a read date, and the table carries a corrections line. The page does not state or imply that any paid tool is inaccurate — it states what each one samples, which is a published fact. The Writesonic research figure (161,286 prompts, no two engines agreeing on more than 24% of sources) is labelled a vendor claim in the source list.

**Brand-safety check:** no named individual's conduct, no court case, no health, disaster, political or communal content. Cleared.
