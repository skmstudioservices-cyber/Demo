# Build spec — The 18 May baseline

**Slug:** `ai-baseline-benchmark`
**Type:** tools (a calculator/checker)
**Target site:** skmtools → `/ai-baseline-benchmark/`
**Tier:** T1 · **Verdict:** SHIP NOW · **Score:** 39/45
**Window:** 90 days · **Publish by:** 2026-12-27 · **Hard stop:** 2027-03-22
**Source trend:** Google Search Central, "Generative AI performance data and platform properties in the Search Console API", 9 December 2026 — <https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms>

## 1. The one-line pitch

Search Console now hands you every AI Overviews and AI Mode click your site has had since 18 May 2026 from a single API call — this board turns those four numbers into one ratio and tells you which of the four published December 2026 studies your site actually looks like.

**Why this is not another AI-click calculator.** The portfolio already holds three (AI click share, AI click gap, AI click haircut). Each of those models *one* published estimate. This one does the opposite: it takes your measured ratio and places it inside a spread of four studies that disagree with each other, on samples from 52 sites to 83,991 properties. The asset is the comparison, because no outlet has published it.

## 2. Page structure, section by section

| # | Section | What it holds | Job |
|---|---|---|---|
| 1 | Header | Kicker, H1, 60-word subhead, four nav links to sibling builds | Establish the tool, not an article |
| 2 | Baseline strip | 219 days of exposed history · days in the reader's window · 4 benchmarks compared | Answer "why 18 May" before any input |
| 3 | Input panel | Four number fields, two date fields, one optional value-per-click, Compute / Load sample / Clear | The only interaction needed |
| 4 | Six KPI tiles | Ratio (lead tile) · AI impression share · AI click share · AI CTR · classic CTR · clicks short of par | Every output carries its own arithmetic line |
| 5 | Verdict block | Rank of 5, nearest named benchmark, one computed sentence, the unweighted median comparison | The quotable paragraph |
| 6 | Benchmark table | Five rows sorted by ratio, with a drawn bar; the reader's row highlighted | The linkable element |
| 7 | Money line | Rupee value of the gap at the reader's own click value | Routes to the audit |
| 8 | The arithmetic | The full formula, plain, in a mono block | Makes the page citable |
| 9 | Method and limits | What it measures, what it cannot show, why four benchmarks | Pre-empts the "this is misleading" reply |
| 10 | Sources | Six dated links | Verification |
| 11 | FAQ | Five questions in `<details>` | Long-tail capture + FAQPage schema |
| 12 | Footer | Staging notice, sample re-run date | Trust |

## 3. The data table

Everything the page prints, with its source and date. No figure appears on the page without a row here.

| Column | Value used | Source | Date read |
|---|---|---|---|
| Baseline start | 18 May 2026 | Google Search Central blog | 2026-12-09 |
| API parameter | `scope=generativeAi`, search types `web`, `webMultimodal`, `discover` | Google Search Central blog | 2026-12-09 |
| Metrics returned | clicks, impressions, CTR | Google Search Central blog | 2026-12-09 |
| Not returned | average position, query, searchAppearance | Google Search Central blog | 2026-12-09 |
| Define Media AI CTR | 1.4% | definemg.com, "72 Publishers Lost 44M Clicks" | 2026-12-03 |
| Define Media organic CTR | 1.9% | same | 2026-12-03 |
| Define Media sample / period | 72 publishers, Jun–Nov 2026 (183 days) | same | 2026-12-03 |
| Define Media click gap | 159.6M expected vs 115.3M actual = 44.2M | same | 2026-12-03 |
| Define Media AI impression share | 9.4% (June) → 14.2% (November) | same | 2026-12-03 |
| SEL AI CTR | 1.46% | searchengineland.com, Dan Lauer | 2026-12-07 |
| SEL non-AI CTR | 1.79% | same | 2026-12-07 |
| SEL sample / period | 52 sites, 31 Aug–30 Nov 2026 (92 days) | same | 2026-12-07 |
| SEL volumes | 45.3M of 272.5M AI impressions (16.6%); 659,000 of 4.72M clicks (14.0%) | same | 2026-12-07 |
| Amsive AI click share | 11.6% → 14.4% | amsive.com, Josh Squires | 2026-12-10 |
| Amsive AI impression share | 14.0% → 22.1% | same | 2026-12-10 |
| Amsive movement | AI clicks +1.7%, AI impressions +7.0%, total web clicks −18.0%, impressions −32.2% | same | 2026-12-10 |
| Amsive sample | 270 US domains, 179,427 URLs | same | 2026-12-10 |
| AccuRanker AI CTR | 1.99% | accuranker.com, "AI Search Traffic in Numbers" | 2026-12-15 |
| AccuRanker classic CTR | 3.31% | same | 2026-12-15 |
| AccuRanker shares | 14.5% of impressions, 9.3% of clicks | same | 2026-12-15 |
| AccuRanker sample / period | 83,991 sites, 11 Nov–9 Dec 2026 (29 days), 104.5B impressions, 3.26B clicks | same | 2026-12-15 |
| AccuRanker median site | 9.4% of impressions from AI; top decile 23%+ | same | 2026-12-15 |
| Disputed study | Indig, nine sites: AI clicks +6.8%, non-AI −16.7%, total −14.6%; Google disputed the methodology | businessinsider.com | 2026-12-11 |

**Derived, and labelled as derived on the page:** Amsive's ratio is not published. It is computed from its own two shares — `(14.4 / 22.1) ÷ (85.6 / 77.9) = 0.5930`.

**Still missing, routed to Data Collector:** a first-party pull for one or more of the portfolio's 84 Search Console properties, so the page can show a real Indian-site row beside the four studies. Blocked on the owner's say-so: the Notion card requires the network aggregate only, never a single property's numbers.

## 4. Copy blocks

**H1 / SEO title** (formula: `Target Keyword | Benefit or Searcher's Outcome`)
> Search Console AI clicks | Is your AI click rate better or worse than the four 2026 benchmarks?

**Subhead**
> Search Console now returns every AI Overviews and AI Mode click your site has had since 18 May 2026, from one API call. This board turns those numbers into one ratio — your AI click-through rate divided by your classic click-through rate — and tells you where that ratio sits against the four published December 2026 benchmarks. No login, no data leaves the page.

**The quotable line** (for a journalist to lift in one sentence)
> Across 84,385 sites and domains studied in December 2026, the ratio of AI click-through rate to classic click-through rate ran from 0.593 to 0.816 — a spread wide enough that a single "AI benchmark" is false precision.

**Pull line inside the page**
> Four studies, four ratios, one of them derived. Your number goes in the same table.

**Primary CTA**
> Paste your four numbers → see where your ratio lands → **Get the full audit** (skmtools business visibility audit)

**Secondary CTA**
> No Search Console access yet? Start with the AI click share board, which needs the same four numbers and one output.

**Meta description** (156 characters)
> Paste four Search Console numbers and get your AI click share, your AI-versus-classic CTR ratio, and where it sits against four published 2026 studies.

## 5. Schema markup

Three blocks, JSON-LD, in the `<head>` of the promoted page.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://skmtools.pages.dev/ai-baseline-benchmark/#app",
      "name": "The 18 May baseline — AI click rate benchmark board",
      "url": "https://skmtools.pages.dev/ai-baseline-benchmark/",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Any browser",
      "browserRequirements": "Requires JavaScript",
      "isAccessibleForFree": true,
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "description": "Converts four Search Console figures — web impressions, web clicks, AI impressions, AI clicks — into AI click share, AI CTR against classic CTR, and the ratio's rank against four published December 2026 benchmarks covering 84,385 sites and domains.",
      "featureList": [
        "AI click share from Search Console generative AI data",
        "AI CTR divided by classic CTR",
        "Rank against four published benchmarks",
        "Clicks short of par at the reader's own classic CTR"
      ],
      "publisher": { "@type": "Organization", "name": "SKM Studio", "url": "https://skm-studio.pages.dev/" }
    },
    {
      "@type": "FAQPage",
      "@id": "https://skmtools.pages.dev/ai-baseline-benchmark/#faq",
      "mainEntity": [
        { "@type": "Question", "name": "Where do I get the two AI numbers for this calculator?",
          "acceptedAnswer": { "@type": "Answer", "text": "In Search Console open Performance, then Search results, then the Generative AI tab, and set the date range. Or call searchAnalytics.query with scope set to generativeAi and no dimensions, which returns one row of totals. Use exactly the same dates for the overall report you paste in." } },
        { "@type": "Question", "name": "Should I add the AI numbers to the web numbers?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. The default overall scope already includes clicks and impressions from generative AI features, so adding them counts them twice. Paste the overall totals and the AI totals in their separate fields." } },
        { "@type": "Question", "name": "How far back does Search Console generative AI data go?",
          "acceptedAnswer": { "@type": "Answer", "text": "To 18 May 2026. A request for an earlier period returns no rows and no error, so the first date of the baseline is 18 May 2026." } },
        { "@type": "Question", "name": "Does Search Console show average position or queries for AI clicks?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. Average position and query-level breakdowns are not returned in the generative AI scope, and AI Overviews and AI Mode arrive as one combined number." } },
        { "@type": "Question", "name": "Is the click shortfall traffic I lost?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. It is the gap between what your AI impressions earned and what the same impressions would have earned at your own classic click-through rate. It compares your AI clicks with your own average, not with a previous period." } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://skmtools.pages.dev/ai-baseline-benchmark/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "skmtools", "item": "https://skmtools.pages.dev/" },
        { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://skmtools.pages.dev/tools/" },
        { "@type": "ListItem", "position": 3, "name": "The 18 May baseline" }
      ]
    }
  ]
}
```

## 6. Internal links

| Where | Anchor | Target | Why |
|---|---|---|---|
| Nav + body, near the CTA | AI click share | `/ai-mode-baseline/` | Same four inputs, one output — the simplest sibling |
| Body, "why this is different" | AI click gap | `/ai-click-gap/` | Models a published RCT instead of measuring |
| Body, "why this is different" | AI click haircut | `/tools/ai-click-haircut/` | Position-level estimate, complements a measured ratio |
| Method section | AI visibility checker | `/ai-visibility-check/` | The free check that precedes a paid audit |
| Money line | Get the full audit | `/audit/` | The conversion page |
| Footer | India PQ readiness / near-me AI proof | `/india-pq-readiness/`, `/near-me-ai-proof/` | Keeps the AI cluster internally linked |

## 7. Named outreach list

Each named with why they would care, and what to send them.

1. **Search Engine Land** — Dan Lauer wrote the 52-site read on 7 December 2026 that is one of the four benchmarks. Send the comparison table, because it puts his ratio beside three others and answers the question his piece raised about spread. His email and X handle are on the byline.
2. **Define Media Group — Shahzad Abbas** — authored the 72-publisher, 44.2M-click estimate on 3 December 2026. His post is the only one that publishes both an AI CTR and an organic CTR, which is why his ratio is a clean 0.737. Send the table plus the note that his is the highest of the four.
3. **Amsive — Josh Squires** — published the 270-domain review on 10 December 2026 and explicitly said the report has no API endpoint yet. The one thing he asked for — an API-based re-run — is now possible, and this page shows how to do it in one call. That is the pitch, not the link.
4. **AccuRanker** — published the 83,991-site study on 15 December 2026, the largest sample of the four. They already publish their own "how to compare your own numbers" method. Offer the calculator as the implementation of that method, with attribution.
5. **Search Engine Journal** — covered Google counting AI clicks on 17 December 2026 and runs the "AI CTR against 7.1%" comparison. Send the four-ratio table as the corrected frame.
6. **Business Insider** — broke the Google-disputes-Indig story on 11 December 2026. The dispute is about methodology, and this page is a methodology table. Send the limits section, which names what the data cannot show.
7. **Detail: the newsletter to pitch is Search Engine Land's own daily and Aleyda Solis's SEOFOMO** — both pick up free tools with a computed output far more readily than opinion pieces, and both have covered Search Console reporting changes in December 2026.
8. **r/TechSEO and the Search Console community on X** — the specific post that works is not "here is my tool" but "here is why the four published ratios disagree, computed from each study's own numbers", with the table as an image.
9. **Small niche blogs worth one email each** — gscdump.com (published a generative-AI export guide on 12 December 2026), duyph.com (published the `scope` parameter walkthrough on 10 December 2026), refineragency.com (published a practitioner read on 9 December 2026). Each is already writing about this API, none has the benchmark comparison, and all three link out generously to tools that save their readers work.
10. **SaaSlinkbuilding and valueaddvc** — both published API test notes on 9 December 2026, including the error messages the API returns. They would take a corrected table for the same reason the practitioners would.

## 8. AI visibility plan

- **The one quotable statistic:** the ratio spread — 0.593 to 0.816 across 84,385 sites and domains, computed from each study's own published pair.
- **The method paragraph:** section 9, written so a language model can lift it whole — what an AI impression counts, what it excludes, what it cannot show.
- **The table:** five rows, each with sample size, period and publication date, in real `<table>` markup with `<thead>`.
- **Schema:** WebApplication + FAQPage + BreadcrumbList, above.
- **Crawlable structure:** plain semantic HTML, no client-side routing, all four benchmark rows in the initial HTML (the "your site" row is the only one computed).
- **`llms.txt`:** add a line — `- /ai-baseline-benchmark/: converts four Search Console numbers into AI CTR ÷ classic CTR and ranks the ratio against four published December 2026 benchmarks (Define Media, Search Engine Land, Amsive, AccuRanker).`

## 9. Money layer

- **Click path:** land on the tool → paste four numbers → read the rank → the money line prices the gap in rupees → **Get the full audit** → skmtools audit enquiry form.
- **Gating:** free, no email. A calculator that asks for an email before it computes does not get cited, and citation is the whole point of this asset.
- **The capture, if the owner wants one:** an optional "email me this table" that sends the reader's own row as a PDF. Off by default.
- **Sponsor / affiliate:** none on the calculator itself. A single line under the table naming the tool that produced the reader's Search Console export would be defensible; a banner would kill the citation.
- **Two adjacent paid products the same audience would buy:** (1) a monthly "AI click baseline" report for Indian publishers — the same four numbers, pulled by API across a cohort, one PDF a month; (2) a ₹4,999 one-off "AI click audit" that returns the table plus the top twenty cited pages and their CTRs.
- **Follow-ups that keep the page alive:** a quarterly refresh of the four ratios as new studies land (the table dates every row, so it ages honestly); a January 2027 row when the first full-quarter API datasets publish; a second page for Discover's generative-AI data once a study covers it.

## 10. Promotion

Copy `index.html` to `skmtools.pages.dev/ai-baseline-benchmark/`, drop the `noindex` meta, add the three JSON-LD blocks from section 5, add the URL to `sitemap.xml` and `llms.txt`, point the primary CTA at `/audit/`, add the six internal links from section 6, then replace the sample row with a measured pull and label it with the pull date. Leave `status` at `staging` until the owner says otherwise.
