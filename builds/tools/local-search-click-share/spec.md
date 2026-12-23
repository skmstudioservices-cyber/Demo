# Build spec — Local search click share

**Slug:** `local-search-click-share` · **Type:** tools (calculator) · **Target:** mapsnearme → `/local-search-click-share/`
**Concept (Notion):** "Near me" is AI-proof — the portfolio defence memo
**Card:** https://app.notion.com/p/423d732a925f81e9a86af7bbf6d81232
**Tier:** T4 structural · **Window:** 365 days · **Score:** 41/45 · **Verdict:** BUILD NEXT
**Built:** 2026-12-23 · **Publish by:** 2026-12-27 · **Hard stop:** 2027-12-23
**Hub URL:** https://skm-lab.pages.dev/builds/tools/local-search-click-share/

---

## 1. The one-line pitch

A query with "near me" in it returns a map pack; a query about a price returns an AI answer. This page splits a site's own impressions along that line and prices the half an AI answer can reach.

## 2. Forced-connection sentence

This works because mapsnearme is the portfolio's local-directory surface, and this page is the arithmetic that tells its owner which half of the traffic the map pack protects and which half an AI answer can take.

## 3. Why this shape, and why not the memo

The card was filed as an internal defence memo with two halves: (a) rank the 30+ near-me sites by exposure, (b) publish "which local searches still get a click in 2026" — "the benchmark nobody has published for India". A memo is read once. The benchmark, made into a calculator the reader runs on their own Search Console numbers, is a linkable asset: it carries a quotable figure, a printed method, five sourced rates and a money page behind it.

**Relationship to existing builds, checked before writing:**

| Build | Question it answers | Why this is not a duplicate |
|---|---|---|
| `builds/tools/near-me-ai-proof` (5 Dec 2026) | What does the "near me" search cost per enquiry against the city-name search? | That is a **CPC and cost-per-enquiry** instrument built on one lead-gen study. This is an **impression-split and click-loss** instrument. |
| `builds/tools/ai-search-click-loss` (23 Dec 2026) | What did the published click-loss studies measure, normalised to one monthly rate? | That is a **register of studies** for any site. This is the **local-intent split** — the part of the mix the studies did not isolate. It borrows that register's weight method and says so. |
| `builds/tools/ai-click-gap` (3 Dec 2026) | What do the AI clicks Search Console now reports cost you? | That prices reported AI traffic. This prices **unreported exposure**. |

## 4. Page structure, section by section

| # | Section | Job | Element |
|---|---|---|---|
| 1 | Masthead | The whole thesis in one headline, one deck line | H1, deck, source strip (trend, date, evidence count, "our weights, printed") |
| 2 | Hero split | The quotable number, above the fold, and the page's signature visual | Exposure % in display type; a two-segment bar (protected / exposed) that redraws as inputs change; the measured band printed under it |
| 3 | Calculator | Let the reader do the arithmetic on their own numbers | 6 inputs (impressions, clicks, local-intent share + slider, local AIO rate select, non-local AIO rate, monthly click loss) → 8 outputs, one rewriting verdict line, two guards (negative, clicks > impressions) |
| 4 | Evidence tables | Prove every rate | Table A: five local-vs-non-local AI Overview studies, each with sample, date and a proportional bar. Table B: five click-loss studies, three with weights, two printed without |
| 5 | What it changes | Three moves the arithmetic justifies | Three cards: price the local half, put the exposed slice on a table, re-run every 90 days |
| 6 | Method | Make the instrument auditable | Formula block, weight list with numbers, "what is an assumption" paragraph, "what would change the answer" |
| 7 | FAQ | Catch the long tail and feed FAQPage schema | 5 `<details>` blocks, first open |
| 8 | CTA | Route to money | Dark band → mapsnearme listing claim |
| 9 | Footer | Attribution and limits | Full source list with dates, method note, no-affiliation line, staging notice |

**Design:** mineral survey sheet. Pale sage ground `#eceee5` with a 52px two-axis grid, near-black ink `#16211c`, exposed = signal red `#9e2f26` on a hatched fill, protected = map green `#2f6b46`, map blue `#1f5470` for links and method. Georgia display, system sans body, mono for every numeral. The split bar is the identity: a reader who remembers one thing remembers the hatched right-hand segment.

## 5. Data table — every number, its source and its date

| # | Measure | Value | Used as | Source | Date |
|---|---|---|---|---|---|
| 1 | Local-intent keywords with an AI Overview | 0 of 23 | A<sub>L</sub> option (0.0%) | Indexed, 317 US commercial keywords, 11 industries — https://www.joinindexed.com/studies/ai-overview-by-industry-2026 | Published 19 Sep 2026; SERPs observed 31 Jul – 19 Sep 2026 |
| 2 | Non-local keywords with an AI Overview | 56.5% of 294 | A<sub>N</sub> default | Same study | Same |
| 3 | Local-intent keywords returning a local pack | 95.7% of 23 | The protection claim | Same study | Same |
| 4 | All keywords with an AI Overview | 52.4% of 317 | Context row | Same study | Same |
| 5 | Local searches with an AI Overview | 7.9% | A<sub>L</sub> option (default) | Ahrefs, 146M desktop SERPs — https://ahrefs.com/blog/ai-overview-triggers/ | Published 10 Nov 2025; SERPs September 2025 |
| 6 | Non-local searches with an AI Overview | 22.8% | Cross-check | Same study | Same |
| 7 | "Near me" variants showing an AI Overview / a map pack | 0% / 100% | A<sub>L</sub> option (0.0%) | DAC whitepaper, 739 SERPs, 4 verticals — https://www.dacgroup.com/wp-content/uploads/2025/08/AI-Overviews-vs.-the-Maps-Pack-Whitepaper-DAC-1.pdf | 2025 |
| 8 | "Near me" checks showing an AI Overview | 22.0% (36 of 160) | A<sub>L</sub> option (22%) | Make It Loud, 512 metro-Atlanta searches — https://makeitloud.net/research/google-ai-overviews-local-search-study-2026.pdf | Published 19 Nov 2026 |
| 9 | Cost and how-to questions showing an AI Overview | 97% (31 of 32) | Why the exposed slice is the price-and-question slice | Same study | Same |
| 10 | Transactional "near me" queries with an AI Overview | 1.5% of 5.47M queries, 53 brands | A<sub>L</sub> option (1.5%) — **as reported by Make It Loud, not read at source** | Seer Interactive, 2026, via Make It Loud | 2026 / reported 19 Nov 2026 |
| 11 | Local vs general AI Overview rate, Australia | 24.7% vs 40.1% | A<sub>L</sub> option (24.7%) | DNHQ, 116,918 SERPs, 18 industries — https://digitalnomadshq.com.au/state-of-ai-search/local-search/ | 2026 |
| 12 | Total clicks, 9 sites | −14.6% over 195 days | R weight 9.71% | Kevin Indig — https://www.reputation-insider.com/googles-new-ai-search-data-challenges-the-companys-claims-about-website-traffic/ | 7 Dec 2026 |
| 13 | Total clicks, 20 sites (19 comparable) | −16.2% over 71 days | R weight 14.11% | Franz Enzenhofer — https://joho-todai.com/en/google-ai-search-traffic-decline-click-impact/ | 3 Dec 2026 |
| 14 | Median organic decline, 554 sites | −28% over 730 days | R weight 76.18% | Usermaven — https://usermaven.com/research/organic-search-traffic-benchmark | Published 9 Dec 2026 |
| 15 | Traditional search clicks, 143 sites | −14% | Printed, no weight (no window start) | Siege Media via Search Engine Land — https://searchengineland.com/google-ai-clicks-rise-traditional-search-clicks-fall-study-503770 | 4 Dec 2026 |
| 16 | AI share of impressions and clicks, 52 sites | 16.6% / 14.0% | Printed, no weight (a CTR gap, not a change) | Search Engine Land — https://searchengineland.com/what-new-google-ai-search-click-data-reveals-503744 | 7 Dec 2026 |
| 17 | Google Cloud post: AI search means "far fewer people" visit websites | Quote | The trend peg | The Verge — https://www.theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites | 22 Dec 2026 (post 15 Dec 2026) |
| 18 | Google calls the post an "editorial lapse" | Quote | The honesty half of the peg | TechCrunch — https://techcrunch.com/2026/12/21/google-blames-editorial-lapse-for-deleted-blog-post-on-ai-search-and-traffic-declines/ | 21 Dec 2026 |
| 19 | Press Gazette report of the deletion and Google's statement | Report | Second citation for the walk-back | https://pressgazette.co.uk/news/google-says-editorial-lapse-led-to-blog-stating-far-fewer-clickthroughs-because-of-ai/ | 22 Dec 2026 |

**Not printed anywhere on the page:** keyword search volumes. No keyword-volume tool is authorised on this run, so no volume figure appears in the copy, the meta or the schema.

## 6. Copy blocks

**Headline (H1):** How much of your search traffic still ends at a place?

**Subhead / deck:** A query with "near me" in it returns a map pack. A query about a price returns an AI answer. Enter your own impressions, clicks and query mix, and this board splits the two — the clicks AI cannot answer, and the clicks it can.

**The quotable line (one sentence a journalist can lift):** "Across five published measurements of local-intent queries, an AI Overview appeared on between 0% and 24.7% of them — against 56.5% of non-local commercial keywords in the one study that measured both."

**Second quotable line:** "Google told publishers AI search means 'far fewer people' visit their sites, deleted the post, and called it an editorial lapse within a week — and in the same month five independent studies put the click loss between 14% and 28%."

**Call to action (primary):** Find your listing — mapsnearme, free claim.
**Call to action (secondary, for the audit reader):** Run the same split on your own site — skmtools visibility audit.

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`Local search click share calculator | See how much of your traffic AI answers can take`

**Meta description (152 chars):**
`Enter your impressions, clicks and local-intent share. This board splits the traffic a map pack protects from the traffic an AI answer can take.`

**H1 variants for the promoted page (pick one per site):**
- mapsnearme: "How much of your search traffic still ends at a place?"
- skmtools: "The local-intent exposure calculator — which of your clicks AI cannot answer"

## 7. Schema markup

Emit three blocks, in this order. All values must match the visible page; do not add a `keywords` property.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://mapsnearme.pages.dev/local-search-click-share/#app",
      "name": "Local search click share calculator",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Any",
      "browserRequirements": "Requires JavaScript",
      "isAccessibleForFree": true,
      "description": "Splits a site's monthly impressions into local-intent queries a map pack answers and queries an AI answer can reach, then prices the exposed slice using published click-loss studies.",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "publisher": { "@type": "Organization", "name": "SKM Studio", "url": "https://skm-studio.pages.dev/" }
    },
    {
      "@type": "Dataset",
      "name": "Published AI Overview rates on local-intent queries, 2025–2026",
      "description": "Five published measurements of AI Overview presence on local-intent search queries, with sample size and publication date for each.",
      "creator": { "@type": "Organization", "name": "SKM Studio" },
      "datePublished": "2026-12-23",
      "temporalCoverage": "2025-09/2026-11",
      "spatialCoverage": "US, AU",
      "citation": [
        "Indexed, AI Overviews by industry, 19 September 2026",
        "Ahrefs, What triggers AI Overviews, 10 November 2025",
        "DAC, AI Overviews vs the Maps Pack, 2025",
        "Make It Loud, AI Overviews and local search, 19 November 2026",
        "DNHQ, State of AI Search Australia, 2026"
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Are near me searches really free of AI Overviews?", "acceptedAnswer": { "@type": "Answer", "text": "No. One 23-keyword sample found none, but Ahrefs measured 7.9% of local searches with an AI Overview and Make It Loud measured 22% of 160 near-me checks. Local intent reduces the rate sharply; it does not remove it." } },
        { "@type": "Question", "name": "Why is the click-loss rate so much lower than the 28% headline?", "acceptedAnswer": { "@type": "Answer", "text": "Because the headline is not monthly. Usermaven's minus 28% is a median across 730 days, which is 1.34% a month. Indig's minus 14.6% over 195 days is 2.40% a month and Enzenhofer's minus 16.2% over 71 days is 7.20%. Weighted by sample size the composite is 2.27% a month." } },
        { "@type": "Question", "name": "Does this apply to a directory rather than a publisher?", "acceptedAnswer": { "@type": "Answer", "text": "Unknown. Every weighted study measured content sites; none measured a local directory. The local-intent evidence is about SERP features, not about clicks." } },
        { "@type": "Question", "name": "What should I type if I only know my total traffic?", "acceptedAnswer": { "@type": "Answer", "text": "Use impressions and clicks from Search Console's Performance report for the last 28 days, then estimate the local-intent share from the Queries tab by dividing impressions on near-me and locality queries by total impressions." } },
        { "@type": "Question", "name": "Is 56.5% the right rate for non-local queries in India?", "acceptedAnswer": { "@type": "Answer", "text": "It is the only published rate with a printed sample and date, and it is a US figure used as a placeholder. The input is editable." } }
      ]
    }
  ]
}
```

## 8. Internal links and the money path

**On the page (outbound, contextual):**

| Anchor text | Destination | Why |
|---|---|---|
| the AI-search click-loss register | skmtools `/ai-search-click-loss/` | The study register this page's weight method comes from |
| what the near-me search costs per enquiry | skmtools `/near-me-ledger/` | The CPC half of the same argument |
| the AI crawler access checker | skmtools `/tools/ai-crawler-audit/` | For the reader who wants to know if AI can read the site at all |
| find your listing | mapsnearme `/` | Money page |

**Money path:** the CTA lands on mapsnearme's city index → a category page → the listing card → "claim this listing" → the sponsored-listing enquiry form. Every page of the path already exists; the only new work is the CTA band and one tracked parameter (`?src=click-share`) so the claim form can attribute the visit.

**Conversion logic:** the reader arrives worried about AI. The page tells them, with their own numbers, that the local half is the half that still gets clicked — which is an argument for being present in the map, which is what a listing sells.

## 9. Outreach list — named, with the reason each one would care

| Who | Why they would cite it | What to send |
|---|---|---|
| **Search Engine Land** (news desk, Barry Schwartz / Danny Goodwin) | They ran the Siege Media and 52-site studies this page normalises; a page that reconciles five local-intent samples is a follow-up they have not published | The band figure (0%–24.7% vs 56.5%) and the method table |
| **Search Engine Journal** | Covered the Usermaven benchmark (11 Dec 2026) and the 30-result sign-in wall; local intent is their open thread | The "22% of near-me checks, not 0%" correction |
| **Press Gazette** | Broke the Google "editorial lapse" walk-back on 22 Dec 2026; a calculator that quantifies the claim is the missing half of their story | The five-study band and the honest limitation paragraph |
| **Ahrefs blog team** (Ryan Law / Joshua Hardwick) | Published the 146M-SERP local-vs-non-local split; this page is the first to put their 7.9% next to four competing rates and show the spread | A link request citing their row, with the band chart |
| **Indexed** (joinindexed.com, the 317-keyword study) | Their 0-of-23 finding is the strongest claim in the field and the easiest to over-read; this page credits them and refuses the "AI-proof" framing | The correction paragraph and a quote request |
| **Make It Loud** (makeitloud.net) | Their 19 Nov 2026 Atlanta study is the newest local measurement and the least linked | Reciprocal citation, already in the table |
| **SparkToro / Rand Fishkin** | Publishes on search-traffic shifts with a sceptical eye and links to primary data | The method block, weights and limitations |
| **Detailed.com** (Glen Allsopp) | Tracks AI Overview presence with its own datasets and links to competing numbers | The five-study table |
| **Local Search Forum** and **r/localsearch** | Practitioners asking "does AI kill near-me traffic" weekly; a calculator answers it with their own numbers | The tool, no pitch |
| **Indian SEO newsletters** — SEOFomo India edition, Growth Notes (Sahil), Digital Deepak's list | No India-specific local-AI measurement exists; this page says so plainly and gives the US/AU band as the working range | The "no India measurement" paragraph as the story |

## 10. Promotion

1. Move `index.html` to mapsnearme `/local-search-click-share/`, drop the noindex meta, keep the CSS inline or lift it into the site's own stylesheet.
2. Add the three JSON-LD blocks from section 7 verbatim.
3. Replace the CTA band's link with the tracked city index URL.
4. Add the URL to `sitemap.xml` and to `llms.txt` with the one-line description from section 6.
5. Cross-link from `/ai-search-click-loss/` and `/near-me-ledger/` on skmtools.
6. Refresh the five local rates and the three click-loss rates every 90 days as a dated snapshot. Do not rebuild the page; update the table and the `dateModified`.
