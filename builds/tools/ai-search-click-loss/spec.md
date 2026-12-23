# Build spec — The AI search click-loss register

**Slug:** `ai-search-click-loss`
**Type:** `tools` (a calculator: three inputs in, a rupee figure out, over a table of eight published studies)
**Target site:** skmtools — `/ai-search-click-loss/`
**Promotes to:** skmtools, beside `/tools/ai-visibility-check/` and `/tools/ai-click-gap/`. The checker finds the problem; the gap calculator prices one site's own Search Console data; this page is the register of what everybody else measured, so the two others have a benchmark to sit against.
**Built:** 23 December 2026 · **Publish by:** 24 December 2026 · **Hard stop:** 6 February 2027 (the trend card's 45-day window; refresh, do not rebuild)
**Score:** 41/45 · **Verdict:** SHIP NOW · **Tier:** T1 · **Window:** 45 days
**Notion card:** https://app.notion.com/p/43ed732a925f81aa91a7e4750e00b0c2

---

## 1. The one-line pitch

Eight measurements of AI-search click loss, 20 to 554 sites each, all with their sample size and date printed — normalised to one monthly rate and priced against the reader's own clicks.

## 2. Why this page exists now

| Date | Event | Source |
|---|---|---|
| 15 Dec 2026 | A Google Cloud blog post says AI answer engines mean "far fewer people click through to see the source". Post later deleted. | The Verge, 22 Dec 2026 — https://www.theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites |
| 21 Dec 2026 | Google calls the post an "editorial lapse" that "didn't reflect Google Search's guidance", and says Search still drives significant traffic. | TechCrunch, 21 Dec 2026 — https://techcrunch.com/2026/12/21/google-blames-editorial-lapse-for-deleted-blog-post-on-ai-search-and-traffic-declines/ |
| 22 Dec 2026 | Press Gazette reports the deletion and Google's statement in full, including that the post went against Google's own guidance to publishers. | Press Gazette, 22 Dec 2026 — https://pressgazette.co.uk/news/google-says-editorial-lapse-led-to-blog-stating-far-fewer-clickthroughs-because-of-ai/ |
| 3–11 Dec 2026 | Five separate studies publish click-loss measurements within nine days: Enzenhofer (3 Dec), Define Media (3 Dec), Siege Media via SEL (4 Dec), SEL's own analysis (7 Dec), Indig (7 Dec), Orbit Media (9 Dec), Usermaven (9 Dec). | Links in the register, section 04 of the page |
| 16 Dec 2026 | Google commits to letting schools and parents run Search without AI Overviews, AI Mode or Lens, "in the coming months". | Reuters, 16 Dec 2026 — https://www.reuters.com/business/google-pay-1-billion-let-schools-opt-out-ai-mode-ftc-settlement-2026-12-16/ |

The gap nobody filled: every outlet covered the admission as a story. Nobody put the eight studies side by side with their windows and sample sizes, which is the only way the numbers can be used by a site owner who is not a statistician.

## 3. Page structure, section by section

| # | Section | Job | Content |
|---|---|---|---|
| — | Masthead | Stamp the snapshot | Kicker with the date, H1, standfirst naming the three numbers (8 studies, 3 normalised, 71–730 days), four-cell stamp strip |
| 01 | The one-line answer | The quotable line above the fold | Two paragraphs, the pull quote, and Google's statement paired with Google's correction in the same paragraph |
| 02 | The calculator | The tool | Three inputs, three study toggles, hero rupee figure, 8-cell output grid, a working strip that reprints every substitution |
| 03 | Normalisation | The arithmetic a sceptic needs | Three-row table: reported loss, window in days, √n weight, monthly rate, share of composite. Formula printed under the table |
| 04 | The register | The linkable asset | Eight rows: study, sample, window, finding as published, normalised yes/no with the reason. Sticky header, hover highlight |
| 05 | Method | Why the weights are what they are | Four paragraphs: the unit of comparison, why √n and what straight weighting would have given, the recovery credit, what would make the page wrong |
| 06 | FAQ | Long-tail capture and objection handling | Six `<details>` blocks, first open, including "is 28% a year or over two years" |
| — | Footer | What it does not claim | Date stamp, sources pointer, no-advice line, no-network promise |

## 4. The data table (columns and sources)

| Column | Content | Source |
|---|---|---|
| Study | Named team or publication | Publication linked in draft and on the page |
| Sample (n) | Sites in the measurement | Each study's own method section |
| Window | Start and end, plus days | Published in each study except Siege Media (end only) |
| Finding as published | The number in the study's own unit | Publication, dated |
| Normalised? | Yes / No + reason | Our judgement, stated on the row |
| √n weight | √n ÷ Σ√n over the three normalisable studies | Computed, Σ√n = 31.009341 |
| Monthly rate | 1 − (1 − loss)^(30 ÷ days) | Computed |
| Share of composite | weight × monthly rate | Computed |

Full register, eight rows, as printed on the page:

1. **Siege Media** — 143 sites, window to 29 Nov 2026 — AI clicks +1%, traditional search clicks −14% — Search Engine Land, 4 Dec 2026 — https://searchengineland.com/google-ai-clicks-rise-traditional-search-clicks-fall-study-503770 — not normalised (start of window not published).
2. **Search Engine Land own analysis** — 52 sites, 2026 — AI 16.6% of impressions and 14.0% of clicks; AI CTR 1.46% vs 1.79% — 7 Dec 2026 — https://searchengineland.com/what-new-google-ai-search-click-data-reveals-503744 — not normalised (a CTR gap, not a click change).
3. **Define Media Group** — 72 publishers, Jun–Nov 2026 (183 days) — est. 44 million clicks lost — 3 Dec 2026 — https://www.definemg.com/google-ai-72-publishers-lost-44m-clicks/ — not normalised (absolute volume, no rate).
4. **Kevin Indig** — 9 sites, 18 May – 29 Nov 2026 (195 days) — total clicks −14.6%, AI +6.8%, non-AI −16.7%, replacement ≈ 4% — 7 Dec 2026 — via https://www.reputation-insider.com/googles-new-ai-search-data-challenges-the-companys-claims-about-website-traffic/ — normalised. Google disputed the method on 11 Dec 2026.
5. **Franz Enzenhofer** — 20 sites, 19 comparable, 71 days to 30 Nov 2026 — −16.2% across 19 — 3 Dec 2026 — https://joho-todai.com/en/google-ai-search-traffic-decline-click-impact/ — normalised.
6. **Orbit Media** — 101 B2B sites, 1 Sep – 30 Nov 2026 — CTR of links inside AI features by industry; 51,000+ pages, 19M+ AI citation impressions — 9 Dec 2026 — https://www.orbitmedia.com/blog/ai-citation-clickthrough-rates/ — not normalised (per-industry, no single change).
7. **Usermaven** — 554 sites, 514 measurable, six autumn weeks 2024 vs 2026 (730 days) — median −28%, likely range 23–34%; 71% of sites lost, 34% lost half or more; 2 AI visits per 100 search visits lost — 9 Dec 2026 — https://usermaven.com/research/organic-search-traffic-benchmark — normalised.
8. **Google Cloud blog + Google statement** — post 15 Dec 2026, deleted; statement 21–22 Dec 2026 — "far fewer people click through to see the source"; then an editorial lapse — The Verge 22 Dec 2026, Press Gazette 22 Dec 2026 — not normalised (a statement, not a measurement).

## 5. The formula, with the weight of every input

```
r_i   = 1 − (1 − loss_i)^(30 ÷ days_i)        monthly rate for study i
w_i   = √n_i ÷ Σ√n                            weight, over the included studies only
R     = Σ (w_i × r_i)                          composite monthly loss rate
L     = C × R                                  clicks lost a month, gross
L_net = L × (1 − R_rep)                        after the recovery credit
₹m    = L_net × V                              value a month
₹y    = 12 × ₹m                                value a year
A     = 1 − (1 − R)^12                         annualised rate
U     = L_net ÷ (C − L_net)                    extra clicks needed to stand still
```

| Input | Symbol | Weight in the output | Default | Where the default comes from |
|---|---|---|---|---|
| Monthly organic clicks | `C` | linear — ₹2.63 of annual value per extra monthly click | 50,000 | Sample input, labelled |
| Value of one click | `V` | linear — ₹1 of click value adds 13,177 to the annual figure at the default inputs | ₹10 | Editable placeholder |
| Recovery credit | `R_rep` | linear, negative — each 1 point of credit removes ₹1,373 a year at the defaults | 4% | Indig's replacement rate, 18 May – 29 Nov 2026; Usermaven's equivalent is 2 per 100 |
| Indig study | `w₁` = 9.67% | contributes 0.232 pp of the 2.288% composite | on | 9 sites, −14.6% over 195 days |
| Enzenhofer study | `w₂` = 14.42% | contributes 1.038 pp | on | 20 sites, −16.2% over 71 days |
| Usermaven study | `w₃` = 75.90% | contributes 1.018 pp | on | 554 sites, −28% over 730 days |

Worked sample, run through the page's own `compute()` on 23 December 2026:
`C` = 50,000, `V` = ₹10, `R_rep` = 4%, all three studies on.
Σ√n = 3 + 4.472136 + 23.537205 = 31.009341.
Rates: 2.3988%, 7.1957%, 1.3409% a month. Composite R = 2.2877% a month, annualised 24.25%.
L = 50,000 × 0.022877 = 1,143.83. L_net = 1,098.08. ₹m = ₹10,980.78. ₹y = **₹1,31,769**. U = +2.25%.

## 6. Copy blocks

- **Headline (H1):** Eight studies measured AI click loss. Not one of them used the same yardstick.
- **Standfirst:** Samples run from 9 sites to 554. Windows run from 71 days to two years. Every one found clicks falling. This page puts all eight on one line, normalises the three that published both a rate and a window, and prices the result against your own monthly clicks.
- **The quotable line:** "Eight measurements, seven of them independent, 20 to 554 sites each: every one found clicks falling, and the best replacement rate anyone found was about 4%."
- **Call to action:** Run the free 10-point AI-visibility check on your own domain → skmtools audit form.
- **Secondary CTA:** Pull your own 28 days from Search Console and put the number in the calculator first.

## 7. SEO

- **Title tag:** `AI search click loss | What eight studies measured, and what it costs you` (67 characters)
- **Meta description:** `Eight studies of AI-search click loss, each with its sample size and date. Normalised to one monthly rate and priced against your own monthly clicks.` (150 characters)
- **URL:** `/ai-search-click-loss/`
- **Compact keywords:** `ai overviews traffic loss` · `google ai mode clicks drop` · `how much traffic did ai overviews take` · `ai search visibility check free` · `search console ai report how to read` · `is my site visible in chatgpt` · `ai traffic benchmark by industry`
- **Demand evidence:** no keyword-volume tool is authorised on this run, so no volume figure is printed. The evidence is eight studies published in 19 days plus Google's own 22 Dec statement — an attention signal, not measured query volume. State that in the card and in the report; do not dress it up as search demand.
- **Internal links:** `/tools/ai-visibility-check/`, `/tools/ai-click-gap/`, `/tools/ai-click-haircut/`, `/tools/ai-mode-baseline/`, `/tools/ai-visibility-price-index/`, `/tools/robots-txt-ai-licence/`, `/tools/aeo-readiness-index/`, `/audit/` (money page).
- **Schema:** `WebApplication` (the calculator), `FAQPage` (the six questions), `BreadcrumbList`, and `Dataset` (the eight-row register, with each study as a `citation`).

## 8. Named outreach list

| Who | Why they would care | What to send |
|---|---|---|
| Search Engine Land (Danny Goodwin, Anu Acheson) | They published two of the eight rows; this is the only page that puts their numbers beside everyone else's | The register table, one line on the √n weighting |
| Search Engine Journal (Shelley Walsh, Roger Montti) | Covered Usermaven on 11 Dec 2026 and the "45% of sites still grew" angle | The normalisation table; ask them to check the 730-day reading |
| Press Gazette (Charlotte Tobitt) | Broke Google's "editorial lapse" line on 22 Dec 2026 | The paragraph that prints the statement and the correction together |
| TechCrunch (Sarah Perez) | Reported the deletion on 21 Dec 2026 | Same paragraph, plus the register |
| The Verge (Emma Roth) | Broke the "far fewer people" quote on 22 Dec 2026 | The pull quote and the eight-row table |
| Business Insider | Covered the AI-CTR counter-claim (50% of sites see higher CTR in AI features) | The "what would make this page wrong" note |
| Kevin Indig (Growth Memo) | His 9-site study carries 9.67% of the weight and Google disputed it | Ask him to correct the 195-day window if it is wrong; print the dispute either way |
| Franz Enzenhofer | 20-site DE/AT/CH study, −16.2% over 71 days | The normalisation to a monthly rate; invite a correction |
| Usermaven research team | 554-site median study, the heaviest row | Confirm 514 measurable sites and the 730-day window |
| Orbit Media (Andy Crestodina) | 101 B2B sites, AI citation CTR by industry | The row that says "not normalised, and here is why" |
| Siege Media (Ross Hudgens) | 143 sites, the only study with a positive AI-click figure | Ask for the window start date so the row can be normalised |
| Barry Schwartz (Search Engine Roundtable) | First to spot the deleted post | The date chain: 15 Dec post, 20 Dec SERoundtable, 21–22 Dec statements |
| Ahrefs / SparkToro blogs | Both publish benchmark posts that would cite a register like this | The table plus the method paragraph |
| Social Samosa, Storyboard18, afaqs | Indian marketing trade press, no version of this table exists for them | The rupee figure on an Indian click value |

## 9. Money layer

- **Click path:** page → hero rupee figure → "run the free 10-point check on your own domain" → skmtools AI-visibility audit form → enquiry.
- **Gating:** free, no email. The calculator is the trust builder; the audit form is the conversion. A gate on the arithmetic kills the link magnet, which is the whole point of the page.
- **Placement:** one inline link to the audit form under the hero figure, one at the end of the FAQ, nothing in between.
- **Follow-ups:** (1) re-run the register every 30 days as a dated snapshot — the eight rows become twelve, and the URL accumulates the refresh history; (2) an annual "what AI search cost the web" page each December; (3) the India cut — the same register priced at an Indian click value, which no publisher has built.
- **Adjacent offers:** a paid quarterly benchmark report for Indian publishers; a sponsored placement in the register for an AI-visibility vendor whose numbers survive the same scrutiny.

## 10. Risk

Low legal, medium reputational. Google disputes Indig's methodology — the dispute is printed on the study's own row, not in a footnote. The 22 Dec statement is never printed without the same-day correction in the same paragraph. No two studies' figures are ever merged and attributed to a study: the composite is labelled as this page's own arithmetic in the section heading, the note under the calculator and the FAQ. Nothing here is investment, legal or medical advice, and the page says so.
