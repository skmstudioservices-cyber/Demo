# Build spec — AI Mode opt-out click calculator

- **Slug:** `ai-mode-opt-out-click-calculator`
- **Type:** tools (a calculator)
- **Card:** Google pays $1B and lets schools turn AI Mode off — the opt-out list, and what it does to an Indian shop's clicks (skmtools) · Notion score 38/45 · SHIP NOW · T0 · window 45 days
- **Source trend:** Reuters, 16 Dec 2026 — https://www.reuters.com/business/google-pay-1-billion-let-schools-opt-out-ai-mode-ftc-settlement-2026-12-16/
- **Primary document:** Google blog, "Providing schools and parents controls for AI products", Chris Phillips, VP & GM Education, 16 Dec 2026 — https://blog.google/products-and-platforms/products/education/ai-products-controls/
- **Target site:** skmtools / SKM-Studio free tools — `/ai-mode-opt-out-click-calculator/`
- **Built:** 2026-12-28 · **Publish by:** 2026-12-29 · **Hard stop:** 2027-02-11 (the window closes; after that it is a standing reference page)
- **Money page:** skmtools AI-visibility audit enquiry. Click path: calculator result → "get the full AI-visibility audit" → audit enquiry form → paid audit.

---

## 1. Page structure, section by section

| # | Section | What it does | Must contain |
|---|---|---|---|
| — | Masthead band | States the news in one line and the date it happened | H1, standfirst, four stamps: settlement date, "K-12 administrators, worldwide", "in the coming months — not live yet", "no opt-out for a business" |
| — | Fact strip (4 cells) | Four numbers a journalist can lift | $1bn · 18.8pp · 36% · 24.72 crore students |
| 01 | **The opt-out list** | The table the whole page is named for | 6 rows: who / what they can switch off / where the switch is / when / source + date. Ends with a row for businesses: *no opt-out*. One attributed note on what the FTC alleged and that Google admitted no wrongdoing. |
| 02 | **What the opt-out returns to your clicks** | The calculator | 5 inputs with defaults and source of each default; output panel: returned clicks (big), workline, 3-cell ledger (exposed · lost · still lost), rupee line, share-lost line |
| 03 | **The arithmetic** | Formula, weights, derivation of the two defaults, sample run | Printed formula block + a 22-assertion self-check that runs on load |
| 04 | **If the opt-out pool were bigger** | Scenario table at the reader's own click count | p = 1 / 2 / 5 / 10 / 25 / 50% → clicks returned, ₹/month, share recovered. Closes with the honest reading: the opt-out is not a fix. |
| 05 | **Questions** | 7 `<details>` FAQs | Matches the FAQPage JSON-LD exactly |
| 06 | **Sources** | 8 dated, linked sources | Every figure on the page |
| — | Footer | Staging note + links back to /builds/ and /designs/ | — |

**The honest line the page must keep:** at a 2% opt-out pool a 2,000-click shop gets back about 6 of the 302 clicks an AI answer takes. The page's job is to kill the fantasy that the opt-out fixes an Indian shop's traffic, and then sell the measurement that does.

---

## 2. Data table — every number on the page, with its source

| Figure | Value | Source | Date | Note |
|---|---|---|---|---|
| FTC penalty | $1,000,000,000 | Reuters, https://www.reuters.com/business/google-pay-1-billion-let-schools-opt-out-ai-mode-ftc-settlement-2026-12-16/ | 2026-12-16 | Reuters exclusive, an FTC official |
| Largest penalty under the child-privacy rule | yes | NBC News, https://www.nbcnews.com/tech/tech-news/google-ai-search-student-devices-schools-can-disable-features-1b-ftc-s-rcna614970 | 2026-12-16 | "according to the FTC" |
| Who can opt out | K-12 school administrators, globally; parents via Family Link | Google blog, https://blog.google/products-and-platforms/products/education/ai-products-controls/ | 2026-12-16 | The word "globally" is Google's |
| What is switched off | AI Overviews, AI Mode, Lens | Google blog | 2026-12-16 | — |
| What is kept | Web, Images, Videos, News, Books tabs | Google blog | 2026-12-16 | — |
| Where the switch is | Admin settings; Family Link | Google blog | 2026-12-16 | — |
| Timing | "in the coming months" | Google blog | 2026-12-16 | No date published — do not invent one |
| Group-level control | Per student group, e.g. grade level | Google blog | 2026-12-16 | — |
| Gemini | Off by default for schools (previously announced) | Google blog | 2026-12-16 | — |
| Complaint venue | Federal court, California | AP, https://apnews.com/article/google-artificial-intelligence-education-students-39f1e77e7fe235b8b00e10af06ef8b27 | 2026-12-16 | Allegation only |
| Admission of wrongdoing | None | Los Angeles Times, https://www.latimes.com/california/story/2026-12-16/google-ai-search-ftc-settlement | 2026-12-16 | Google called it a voluntary settlement |
| Click-through change, AI Mode | −18.8pp, 95% CI −22.2 to −15.3pp, N=714, ITT, p<0.001 | arXiv 2608.18352, Table S1, https://arxiv.org/abs/2608.18352 | 2026-08-18 | Preregistered field experiment |
| Click-through change, AI Overviews hidden | +8.8pp, 95% CI 2.3 to 15.3pp, N=615, LATE, p=0.008 | arXiv 2608.18352, Table S1 | 2026-08-18 | Same paper |
| Searches showing an AI Overview at baseline | 36% | arXiv 2608.18352, Figure S3 | 2026-08-18 | The default `s` |
| AI Mode usage at baseline | 0.6% of searches | arXiv 2608.18352, Figure S7 | 2026-08-18 | Context |
| Baseline searches / clicks per day | 9.2 searches (sd 14.3); 4.1 clicks (sd 7.0) | arXiv 2608.18352 | 2026-08-18 | — |
| Baseline click-through | 4.1 ÷ 9.2 = 44.57 clicks per 100 searches | our arithmetic on the paper's averages | 2026-12-28 | Label as ours |
| Relative drop | 18.8 ÷ 44.57 = 42.19% → default 42% | our arithmetic on the paper's averages | 2026-12-28 | Label as ours; the paper reports points, not percent |
| Study sample | 1,444 enrolled, 1,100 eligible, 956 completed the post-survey | arXiv 2608.18352 | 2026-08-18 | US participants, Prolific + Northeastern |
| Small-publisher search referrals | −60% over two years (medium −47%, large −22%) | Chartbeat via Axios, https://www.axios.com/2026/03/17/chartbeat-search-traffic-ai-chatbots | 2026-03-17 | Third-party vendor data |
| Google Search pageviews | −34% Dec 2024 → Dec 2025; Discover −15% | same | 2026-03-17 | — |
| Chatbot referrals | +200% but under 1% of publisher referrals | same | 2026-03-17 | — |
| India: schools | 14.67 lakh | UDISE+ 2025–26 via ETEducation, https://education.economictimes.indiatimes.com/news/school-education/one-lakh-single-teacher-schools-ai-enabled-classrooms-indias-contrasting-education-realities-in-2026/137040136 | 2026-12-26 | — |
| India: students | 24.72 crore | same | 2026-12-26 | — |
| India: teachers | about 1.03 crore | same | 2026-12-26 | — |

**Search volume:** none obtained. No keyword tool was queried on 28 Dec 2026, so no volume figure is printed anywhere on the page. Do not add one without a named source and date.

---

## 3. Copy blocks

**Headline (H1)**
> Google will let schools switch AI Mode off. What does that return to your clicks?

**Subhead / standfirst**
> On 16 December 2026 Google agreed to pay the US Federal Trade Commission $1 billion and to let K-12 school administrators and parents choose a version of Search with no AI Overviews, no AI Mode and no Lens. It is the first time a slice of search traffic can be switched back to plain links. This page lists exactly who can flip the switch, then computes what the opt-out returns to a site at your own monthly click count.

**The quotable line (for a journalist)**
> At a 2% opt-out pool, a shop with 2,000 monthly Google clicks gets back 6 of the 302 clicks an AI answer takes.

**The method line (for AI answers)**
> The calculator multiplies your monthly Google clicks by the share of searches showing an AI answer (default 36%, the baseline in arXiv 2608.18352), by the share of those clicks an AI answer takes (default 42%, derived from the same paper's 18.8-point click-through drop against its 44.6% baseline), and by the share of your audience inside an opt-out pool.

**CTA (primary)**
> See what an AI answer is already taking from your site → run the free AI-visibility audit

**CTA (secondary, inline)**
> Enter your Search Console click count above. Nothing leaves your browser.

---

## 4. SEO

**Title (formula: Target Keyword | Benefit or Searcher's Outcome)**
> Google AI Mode opt-out | Who can switch AI off, and what it returns to your clicks

**Meta description (157 characters)**
> Google will let K-12 administrators and parents switch AI Overviews and AI Mode off. Enter your monthly clicks: see what the opt-out returns, with the arithmetic.

**H1:** Google will let schools switch AI Mode off. What does that return to your clicks?

**URL:** `/ai-mode-opt-out-click-calculator/`

**Schema (already in index.html):** `WebApplication` (applicationCategory BusinessApplication, offer price 0 INR) + `FAQPage` (7 questions) + `BreadcrumbList` (SKM Lab → Builds → build). On promotion add `datePublished: 2026-12-28`, and wrap the opt-out list in a `Dataset` with `temporalCoverage: 2026-12-16` and `license` set to the site's own terms.

**Compact keywords (purchase-intent, in the searcher's own words)**
- `google ai mode opt out`
- `turn off ai overviews`
- `google ai mode off for schools`
- `disable ai overviews for my child`
- `ai visibility checker india`
- `how much traffic do ai overviews take`
- `ai citation audit`

Demand evidence: none measured. No keyword tool was queried; no Search Console row exists for these phrases on any portfolio site. Say so; do not print a volume.

**Internal links (promotion page)**
- → skmtools AI-visibility audit enquiry (money page, primary CTA)
- → /builds/tools/ai-click-haircut/ (what an AI answer takes off your clicks, by position)
- → /builds/tools/ai-search-click-loss/ (eight studies, one monthly rate)
- → /builds/tools/ai-mode-baseline/ (the Search Console AI click-share baseline board)
- → /builds/tools/aeo-readiness-index/ (will an AI answer name your shop)
- → /designs/layouts/ai-mode-opt-out-click-calculator/ (the look, if reused)

---

## 5. Named outreach list

| Who | Why they would care | Ask |
|---|---|---|
| Search Engine Land — Kevin Indig's column (published the HubSpot AI Search Sensor analysis, 23 Dec 2026) | Same beat: what AI answers do to citations and clicks. He writes about page-type share, not opt-outs — this is the counterweight: a switch that exists and a pool that is tiny | Link from the next citation-churn column; quote the 6-of-302 line |
| Search Engine Roundtable — Barry Schwartz | Covers every Google Search interface change; the admin-settings switch is a product change | The opt-out list table as the reference |
| Search Engine Journal (covered the Chartbeat data, 17 Mar 2026) | Ran the small-publisher traffic decline story; this quantifies the one remedy Google just offered | Data cite + a link to the calculator |
| ppc.land (covered arXiv 2608.18352, 17 Nov 2026) | Already reported the −18.8pp figure; this converts it to a percentage and a click count | Link to the derived 42% |
| TechCrunch India — Jagmeet Singh (India education AI, 29 Jan 2026) | Wrote on India as Google's education proving ground; the opt-out is global | Indian school count + the opt-out list |
| ETEducation (published the UDISE+ 2025–26 school count, 26 Dec 2026) | Owns the India school number the page uses | The 24.72 crore student framing |
| Axios — Sara Fischer (Chartbeat data, 17 Mar 2026) | The publisher-traffic beat | The opt-out's effect on a small site's referrals |
| Kevin Indig, Growth Memo newsletter | Newsletter version of the same argument | Short note + link |
| Hacker News (Show HN) | Free tool, no signup, prints its own arithmetic | Show HN post |
| r/SEO, r/bigseo, r/India | SEO practitioners; Indian SMB owners | One answer each, with the arithmetic in the comment — no link-drop |
| Product Hunt | Free tool launch | Listing |
| Small blogs that covered the same arXiv paper: llmsearchnews.com, SeekingSapiens, DijitalPi, SERP Journal, WiseSEO | They link to primary sources; a calculator is a natural next link | Email with the sample run |
| skmtools / SKM-Studio newsletter and the site's existing AI-visibility checker page | Owned audience, highest intent | In-page CTA |

---

## 6. Money layer

- **Money page:** skmtools AI-visibility audit enquiry. Click path: calculator result → "get the full AI-visibility audit" → enquiry form → paid audit.
- **Gating:** free, no email. The calculator is the lead magnet; the audit is the product. An email capture at the result ("send me the 2027 opt-out date when Google announces it") is the one optional gate — the tool itself stays free.
- **Adjacent business ideas:** (1) a paid monthly AI-visibility report for Indian SMBs, sold as a subscription; (2) a ₹-priced school-facing explainer pack — what the opt-out does and does not do, sold to school groups (low priority, low intent).
- **Follow-ups that keep the page alive:** (a) a dated tracker row for the day Google actually ships the admin toggle; (b) an annual refresh when the settlement order is finalised; (c) a comparison page — "what the opt-out returns vs what an AI answer takes", using the portfolio's own Search Console numbers.
- **Sponsor/affiliate:** none on this page. An SEO-tool affiliate would undercut the "prints its own arithmetic" promise.

---

## 7. AI visibility plan

- **Quotable statistic:** "At a 2% opt-out pool, a shop with 2,000 monthly Google clicks gets back 6 of the 302 clicks an AI answer takes."
- **Method paragraph:** the block labelled "The arithmetic" — formula, weights and the derivation of both defaults, in plain text, above the fold.
- **Table:** the opt-out list (6 rows) and the scenario table (6 rows) — both crawlable `<table>` elements, not images.
- **Schema:** WebApplication + FAQPage + BreadcrumbList; add Dataset on promotion.
- **Crawlable structure:** single self-contained HTML, no JS-rendered text for the answer; the default sample is in the HTML source, not only computed by script.

---

## 8. Risk line

Third-party vendor data (Chartbeat via Axios) is labelled as such and attributed every time. The settlement is a US regulatory matter: report the FTC's allegation as an allegation, note Google admitted no wrongdoing, and make no claim about Indian law or Indian enforcement. The underlying complaint concerns children's privacy — the page stays on the search-product change and never discusses the complaint's content allegations. No health, legal or financial advice. No search-volume figure is printed because none was obtained.

---

## 9. Self-check

The page runs 22 assertions on load (see the open "Self-check" block in `index.html`): 6 sample-run assertions, 6 boundary cases (p=0, p=1, p=5%, s=0, d=0, C=0), 7 elasticity assertions, and 3 assertions on the two defaults (baseline CTR 44.57%, derived 42.19%, AI Overview share 36%). Pass state: **22/22**.
