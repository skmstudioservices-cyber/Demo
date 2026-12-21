# Build spec — AI Citation Readiness Index

**Slug:** `aeo-readiness-index` · **Type:** `tools` (a checker that scores) · **Target site:** skmtools
**Target path:** `/ai-citation-index/` on skmtools.pages.dev, with the free checker above the fold and the audit enquiry behind the result
**Notion concept:** *Is my shop recommended by ChatGPT — the AEO checker (skmtools)* · card `428d732a925f8199b084fb958a33ba34`
**Tier:** T1 · **Score:** 41/45 · **Verdict:** SHIP NOW · **Window:** 90 days from 21 Dec 2026 · **Publish by:** 10 Jan 2027
**Built:** 21 December 2026 · **Hard stop:** none. The page is structural; it needs a refresh, not a retirement.
**Hub:** https://skm-lab.pages.dev/builds/tools/aeo-readiness-index/

## The one-line pitch

Twelve checks, weighted by what four studies published in December 2026 actually measured, score an Indian shop out of 100 on whether an AI answer can name and cite it — and print the fix order by points per hour.

## Why this card, and not the two above it

- **42 — December 2026 bank holiday board (banksnearme).** Window spent. The build shipped to staging on 18 December (`builds/tools/bank-holiday-checker/`, refreshed from score 39 to 41 that day), its own publish-by of 19 December has passed, and the page dies on 31 December with four shopping days left. Rebuilding it would duplicate an existing artefact. Skipped, not killed: it returns on 1 December 2027 as a data swap.
- **41 — this card.** Highest-scored Draft that is neither overdue (due 10 Jan 2027) nor already built.
- **40s below it.** The 4 December repo card is past its window; one is marked duplicate; the gold-loan LTV card, the GRAP board and the gold-rate card already have builds.

## What the page is, and what it is not

It is not a re-run of `builds/tools/ai-visibility-check/` (1 Dec 2026, six checks out of 100, a crawler-and-schema audit). The difference is the thing being scored. That page asks *can an engine read my site*. This page asks *will it name my business for a city query* — and every weight is set from a coefficient published in December 2026, with the source printed beside the weight. Two builds, one funnel: the crawler audit is the plumbing, this is the citation.

## Page structure, section by section

| # | Section | Holds | Why it is there |
|---|---|---|---|
| 0 | Masthead | Kicker (`SKM Studio · staging build · free check, no signup · as of 21 Dec 2026`), H1 in the searcher's words, standfirst, model line (12 checks, weight sum 30) | Says "instrument, not essay" in the first screen |
| 1 | Index board | Index /100, band name, band sentence, 12-segment weight bar, four KPIs (weighted points, checks passing, points left, fastest gain) | The answer before any input. It is the screenshot people share |
| 2 | The twelve checks | One row per check: number, name, weight chip, why, the dated evidence line, YES/NO toggle. Three presets | Every control changes a number; no dead buttons |
| 3 | Fix queue | Table ranked by points per hour: weight, points gained, effort minutes, rate, who does it; footer shows index after all fixes | This is the part a shop owner can act on tonight |
| 4 | What the studies measured | 13-row table: finding, number, sample and place, source, date, which check it sets | The E-E-A-T block, and the thing an AI answer can quote |
| 5 | Method | Formula, the 3.333 points per unit of weight, why each weight is what it is, what the index is not, worked sample with the arithmetic | Citable method paragraph; the anti-hype paragraph |
| 6 | FAQ | Six questions, including "do these numbers apply to an Indian shop" | FAQPage schema source; long-tail capture |
| 7 | CTA + footer | Audit pitch, source list with dates, build date, non-affiliation line | The money click, and the trust floor |

## The data table

Every column the page needs, and where each number comes from. All figures are third-party study results, dated; none is a search-volume estimate, because none was obtained.

| Column / figure | Value used | Source | Date |
|---|---|---|---|
| Listings named by at least one AI assistant | 15.8% of 13,516 (84.2% never) | FoundByName, *State of AI Local Search*, ed. 2 — foundbyname.com/study/ai-local-search-edition-2 | 1 Dec 2026 |
| Page states trade + city + service vs not | +17 to +23 percentage points | FoundByName ed. 2 (7,219 readable home pages) | 1 Dec 2026 |
| Listing has a website vs not | +8.7 points | FoundByName ed. 2 | 1 Dec 2026 |
| One star higher at equal review count | +8.0 points | FoundByName ed. 2 (prediction rejected by the data) | 1 Dec 2026 |
| Twice the reviews, same city and trade | +3.5 points | FoundByName ed. 2 | 1 Dec 2026 |
| Maps top-20 businesses no AI tool names | 65.1% of 16,885 | Local Falcon, reported by Contractor Magazine — contractormag.com | 8 Dec 2026 |
| Businesses named by only one tool | 67.6% of 4,685 | Local Falcon via Contractor Magazine | 8 Dec 2026 |
| Citations to the business's own site | 49.2% of 4,541 citations | Webvello — webvello.com/research/ai-citations-local-services | 9 Dec 2026 |
| Citations to a Maps / Business Profile page | 0.04% (2 of 4,541) | Webvello | 9 Dec 2026 |
| ChatGPT links the site when it names the business | 61% of 6,107 answers | Rankry — rankry.ai/blog/what-ai-cites-for-local-businesses/ | 2 Dec 2026 |
| Sites cited per answer, Perplexity vs ChatGPT | 19.3 vs 2.7 | Nimza, *Local AI Visibility Index*, Dec 2026 ed. (3,044 slots, 563 cities) | answers 15 Sep – 21 Dec 2026 |
| Cities where the Maps number one was named | 91 of 554 (16%) | Nimza, Dec 2026 ed. | Dec 2026 |
| Local searches returning an AI Overview, 2026 | 38% → 90% | Complete SEO (35,280 searches, 49 business types, 24 US cities) | 15 Dec 2026 |
| llms.txt adoption, top 1,000 Tranco domains | 147 verified = 14.7% | incredible.one AI crawler robots audit (as carried in `builds/tools/ai-crawler-audit/`) | 16 Dec 2026 |
| AEO as a product category | Wellows 2.0 "Get cited in ChatGPT and Google AI, and stay cited", #1 on Product Hunt, 363 upvotes | LaunchPact December 2026 leaderboard (third-party aggregator, an estimate of rank not volume) | 2 Dec 2026 |
| Weight set | C1 3, C2 3, C3 1, C4 3, C5 4, C6 2, C7 2, C8 2, C9 2, C10 3, C11 2, C12 3 — sum 30 | this build, derived from the rows above | 21 Dec 2026 |

**Not obtained, therefore not printed:** any Indian search volume for these phrases; any Search Console row for skmtools (it is not in the 83-property list read on 30 Nov 2026). The card's own demand evidence is a competitor signal, and the page treats it as one.

## Copy blocks

**H1** (the searcher's words, not the category's): *Will an AI answer name your shop — or the shop next door?*

**Subhead:** Twelve checks, each weighted by what four studies published in December 2026 actually measured. Score your shop out of 100, then get the fix order ranked by points per hour. Nothing is stored, nothing is sent: the arithmetic runs in this page.

**The quotable line** (the one a journalist or an AI answer can lift): *In the largest of the December 2026 studies, 84.2% of 13,516 local listings were never named by any AI assistant — and the single biggest thing the ones that were named had in common was a page that stated its trade, its city and a service.*

**The honest line** (keeps the page out of trouble, and is the reason to trust it): *Every study behind these weights ran in the United States. What travels is the shape of the finding, not the percentage.*

**CTA:** *The index is the free part* → "Twelve checks tell you what is missing. The paid audit runs the same twelve across your three closest competitors, in your city, and tells you which of them an assistant names today — with the date and the model version on every line." → button: **Request the audit**.

**Micro-copy on the toggles:** every row must say what changes when you flip it. No label-only checkboxes.

## SEO

**Target keyword:** `is my shop on chatgpt` (compact set below). **SEO title** (formula `Target Keyword | Benefit or Searcher's Outcome`):

> `AI Citation Readiness Index | Find out if ChatGPT names your shop`

56 characters before the brand suffix; add `| SKM Studio` in the CMS only if the template requires it.

**Meta description** (154 characters):

> Twelve weighted checks, scored out of 100, on whether ChatGPT, Gemini and Perplexity can name and cite your shop. Free, no signup, and it shows its arithmetic.

**Compact keywords** (the phrases a ready-to-act searcher types; demand evidence named, none invented):

| Keyword | Demand evidence | Source, date |
|---|---|---|
| is my shop on chatgpt | competitor signal: a paid product for exactly this query hit #1 on Product Hunt with 363 upvotes | LaunchPact Dec 2026 leaderboard (third-party estimate), 2 Dec 2026 |
| ai visibility checker india | no volume figure obtained; carried from the card's compact set | card `428d732a925f81b084fb958a33ba34`, 21 Dec 2026 |
| get cited in chatgpt | same category signal as above | LaunchPact, 2 Dec 2026 |
| aeo audit free | category vocabulary established by the studies above | FoundByName / Webvello / Nimza, Dec 2026 |
| how to rank in ai overviews | AI Overviews on local searches 38% → 90% in 2026, so the question has an audience | Complete SEO, 15 Dec 2026 |
| chatgpt seo for local business | the four studies' own framing of the problem | Rankry, 2 Dec 2026 |

**Schema markup** (JSON-LD, all three blocks on the page):

1. `WebApplication` — name, applicationCategory `BusinessApplication`, `offers` price 0 INR, `featureList` the twelve check names, `datePublished` 2026-12-21.
2. `FAQPage` — the six FAQ entries verbatim, each with its source line.
3. `BreadcrumbList` — Home → Tools → AI Citation Readiness Index.

Add `Organization` with `sameAs` to SKM-Studio on the site template, not per page.

## Internal links to money pages

| Anchor text | Destination | Why this one |
|---|---|---|
| Request the audit (button, end of page) | skmtools `/audit/` | The only money page this query set reaches |
| "the crawler audit that comes first" | skmtools `/ai-visibility/` | The sibling tool; catches the reader who is not ready to buy |
| "your listing on the maps directory" | mapsnearme listing page | Second product for a shop that fails the NAP check |
| "free browser tools" | SKM-Studio tools index | Brand surface, and the internal-link spine |

## Named outreach list

Ordered by who is likeliest to cite a number.

1. **FoundByName** (study authors, ed. 2, 1 Dec 2026) — pitch: an Indian replication of your 200-market design, 20 city × trade cells, published with your method and a link back. They have already published a method they want reused.
2. **Contractor Magazine** (ran the Local Falcon data, 8 Dec 2026) — pitch: the 65.1% invisibility figure, with the Indian analogue for 20 clinics and 20 salons.
3. **Webvello** (citation-source study, 9 Dec 2026) — pitch: their 49.2% own-site finding is the weight behind C4; offer the index as the practitioner version.
4. **Nimza** (Local AI Visibility Index, Dec 2026) — pitch: their 19.3-versus-2.7 citations-per-answer split is why C2 exists; ask for a data-swap.
5. **Search Engine Land** — the news hook is the 38% → 90% AI Overviews shift; the asset is the weighted checklist.
6. **Search Engine Roundtable** (Barry Schwartz) — the "84.2% never named" figure is a one-line item.
7. **Near Media / Mike Blumenthal** — local-search newsletter; the NAP and identity angle (0.04% Maps citations) is his beat.
8. **Sterling Sky / Joy Hawkins** — the star-rating effect (+8.0 at equal review count) contradicts what most local SEOs assume.
9. **Whitespark / Darren Shaw** — the review-volume coefficient (+3.5 for 2× reviews) fits their local ranking-factor surveys.
10. **SEOFOMO (Aleyda Solis)** — a free tool with a printed method is her newsletter's shape.
11. **r/smallbusinessindia** and **r/SEO** — one answer each, no link drop; the tool answers a question already asked there.
12. **Product Hunt** — the category is already launching there (Wellows 2.0, 2 Dec 2026); ship the India version as a launch, not a post.

## Money layer

- **Click path:** index board → fix queue → "Request the audit" → skmtools enquiry form. Secondary: NAP failure → mapsnearme listing.
- **Gating:** the checker is free and ungated. The competitor comparison is the paid part. No email wall before the score — the score is the proof the audit is worth paying for.
- **Placement:** no sponsor inside the twelve checks. One footer line for the mapsnearme listing, nowhere else.
- **Adjacent offers:** (a) a ₹4,999 one-off "AI citation baseline" report per city; (b) a quarterly re-run subscription, since AI answers drift and the page already carries a date.
- **Follow-ups that keep the page alive:** a quarterly re-run of the twelve checks for 50 Indian shops (a running number, which is what makes it linkable twice a year); an India replication of FoundByName's design; a January refresh when the 2026 cohort's answers are re-tested.

## Risk line

Never promise a citation, a ranking or an AI mention. Every result is a point-in-time reading of inputs the shop controls, not a prediction of what a model will say. AI answers are not reproducible — say so on the page, as this build does. Attribute every study by name and date; do not restate a US finding as an Indian one. No affiliation with OpenAI, Google, Anthropic or Perplexity. Effort minutes are estimates and are labelled as such.

## Provenance of the prototype

`index.html` is one file, no external request, no font CDN, no analytics, no form. It computes on load and on every toggle. Arithmetic verified in Node against the page's own `CHECKS` array on 21 Dec 2026: weight sum 30; default state 12 points → index 40; all-pass → 100; all-fail → 0. Sample run: C5 passes at weight 4 and C7 fails at weight 2, giving 100 × 4 ÷ 30 = 13.33 points for the C5 fix, and 13.33 ÷ (45 ÷ 60) = 17.78 points per hour.
