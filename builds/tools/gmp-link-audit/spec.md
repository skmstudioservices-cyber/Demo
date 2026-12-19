# Build spec — The GMP link audit

**Slug** `gmp-link-audit` · **Type** tools (a checker) · **Tier** T0 · **Score** 38/45 · **Verdict** BUILD NEXT, built now
**Target site** skmtools · **Target path** `/gmp-link-audit/` · **Publish by** 24 December 2026 · **Hard stop** 6 January 2027 (window 20 days from 17 December)
**Source trend** SEBI advisory on the publication and dissemination of grey market premium information, 16 December 2026 — https://www.sebi.gov.in/legal/advisory-guidance/dec-2026/advisory-on-publication-and-dissemination-of-information-relating-to-grey-market-premium_106308.html
**Prototype** `index.html` (self-contained, no network call, opens from `file://`)

---

## 1. The one-sentence pitch

A publisher can now check, in about ninety seconds and without an account, how much of the conduct SEBI's 16 December advisory describes its own page carries — and which three edits remove the most of it.

## 2. Why this page and not an article

The story is a rule change addressed to a specific set of firms, published on a Friday-adjacent date, with a 20-day window before it stops being news. An explainer article competes with every business desk in the country. A checker does not: nobody else has one, it answers "am I affected" rather than "what happened", and it prints its own arithmetic so a journalist can quote a number from it in one sentence.

The reader is not the retail investor searching "IPO GMP today". That reader is traffic, not money. The reader this page is built for is the person who runs the page the investor lands on: an IPO blog owner, a finfluencer with a broker affiliate, a distributor's content team, a broker's marketing manager. They have a decision to make this week and a compliance question they cannot answer from a news report.

## 3. Page structure, section by section

| # | Section | Job | Notes |
|---|---|---|---|
| 0 | Masthead | Establish staging status, the date, the audience in one line | Kicker carries "Staging · not indexed" until promotion; drop it on promote |
| 1 | What changed, and what did not | Three dated fact cards: 16 Dec advisory, 17 Dec count-from date, and what the advisory does **not** say | The third card is the brand-safety spine of the page: the advisory does not ban independent media |
| 2 | The audit | 8 weighted signals, a page count, an as-of date, and a live result panel | Result panel sits beside the form on desktop, below it on mobile |
| 3 | The weights | Full table: signal, what it looks like, weight, why that size | Weights sum to 100 — say so, because it makes the score a percentage, not an index |
| 4 | Who it reaches / who it leaves alone | Two columns, in-scope and out-of-scope | Named entities only from the advisory's own categories; no firm named as in breach |
| 5 | FAQ | Five questions, first one open | Answers the "is GMP illegal now" query without a legal conclusion |
| 6 | Sources | Three dated sources with the SEBI link | Every figure on the page traces to one of these or to a printed weight |
| 7 | Disclaimer | Arithmetic only, not legal or investment advice | Repeated in the footer of every promoted page |

Deliberately absent: any GMP figure, any listing-gain estimate, any named broker or platform, any prediction. The page about GMP publishing must not itself publish GMP.

## 4. The data table — every number, its source, its date

### 4a. Facts the page states

| Fact | Value used on the page | Source | Date | How it is used |
|---|---|---|---|---|
| Advisory on GMP publication issued | Extends the 23 Nov 2026 warning to agents, distributors, employees and representatives of regulated entities; bars regulated entities from associating with platforms that publish GMP | SEBI, advisory on publication and dissemination of information relating to grey market premium | 2026-12-16 | Section 1 card 1; the conduct the audit scores |
| Earlier warning | GMP publication warning to regulated entities | SEBI | 2026-11-23 | Section 1 card 1, as the thing being extended |
| Independent media not banned | The advisory does not ban independent media | SEBI advisory as reported by Economic Times | 2026-12-16 | Section 1 card 3; the scope split in section 4 |
| Who is bound | Market infrastructure institutions, SEBI-registered intermediaries and other regulated entities, plus their agents, distributors, employees and representatives | Economic Times report on the advisory | 2026-12-16 | Section 1 card 1 and the in-scope panel |
| What "association" covers | Links, feeds, widgets and content-sharing — one outbound link to a GMP-publishing platform is enough | Economic Times report on clause 5(b) | 2026-12-16 | Section 1 card 1; the S5 signal |
| Effective count-from date | 17 December 2026 | Derived: the day after the advisory | — | Days-live and page-days arithmetic |
| Weights S1–S8 | 18, 14, 12, 12, 10, 10, 12, 12 | This build's own scoring model | 2026-12-19 | Sum = 100; the score is a percentage of conduct |
| Bands | 0–19 clear · 20–44 watch · 45–69 high · 70–100 highest | This build's own model | 2026-12-19 | Band label and bar colour |

No search-volume figure is printed on the page or in this spec. None was obtained this run. The card's compact keywords carry demand evidence only where a source is named; the rest say "no volume source".

### 4b. What the weights are and why

| Signal | Weight | Rationale |
|---|---|---|
| S1 A GMP figure appears | 18 | The conduct itself. Nothing else scores without it. |
| S2 GMP becomes a listing-gain estimate | 14 | The step that converts an unofficial quote into an expectation of price. |
| S3 No "unofficial / not a forecast" label | 12 | The label is the only thing between a rumour and a claim on the reader. |
| S4 Premium/discount % against issue price, refreshed | 12 | A percentage reads as a return; a raw premium reads as trivia. |
| S5 Regulated advertiser or affiliate on the site | 10 | The association runs from them to the page — the direction the advisory bars. |
| S6 Reader is in scope themselves | 10 | Scored lightly, applied as a gate in the verdict, so the number stays a measure of conduct. |
| S7 Content funnels to an application or trade | 12 | GMP beside "apply now" is a solicitation. |
| S8 No dated source line, no as-of time | 12 | An unattributable number cannot be corrected. |

## 5. Copy blocks

**Headline (H1)** Does your page carry the conduct SEBI named on 16 December?

**Subhead** Eight signals, one hundred points. Tick what your page actually does, and the audit tells you how much of the conduct the advisory describes it carries, which fixes remove the most points, and how long the page has been live under the advisory.

**The quotable line** (the sentence a journalist can lift with attribution)
> A page that publishes a grey market premium and turns it into a listing-gain estimate carries 32 of the 100 points in this audit before a single label, source line or advertiser is counted.

**Second quotable line** (for the compliance audience)
> The advisory does not ban independent media. It makes the broker advertising on an independent page the party in the wrong.

**Primary call to action** Run the audit on your own page — free, no account, nothing leaves your browser.
**Secondary call to action** Get the audit read by a person → skmtools visibility audit enquiry.

**Closing block**
> The number is not the point. The point is that 42 pages carrying an unchecked figure for 30 days is 1,260 page-days of a claim nobody can trace. Run the audit, fix the top three, and put the date on the number.

## 6. SEO

**SEO title** `SEBI GMP Advisory 2026 | Audit Your IPO Page in 8 Checks` (57 characters)

**Meta description** `SEBI's 16 December advisory bars regulated firms from GMP-publishing platforms. Audit your own page in 8 weighted checks — free, offline, no account.` (149 characters)

**H1** as above. **Canonical** `https://skmtools.pages.dev/gmp-link-audit/`

**Keyword set** (intent first; no volume figure printed where none was sourced)

| Phrase | Intent | Demand evidence |
|---|---|---|
| sebi gmp advisory | informational, near a decision to publish | No volume source obtained this run |
| is gmp allowed | decision | No volume source obtained this run |
| gmp publication rules | decision | No volume source obtained this run |
| can I publish ipo gmp | decision, publisher-side | No volume source obtained this run |
| gmp disclaimer | purchase-adjacent (wants the fix, not the story) | No volume source obtained this run |
| ipo gmp today | traffic only — not the target | Google Trends mirror via trendoday.com, 17 Dec 2026: 5,000+ searches in India — third-party estimate, not a measured figure |
| is gmp reliable | traffic, investor-side | No volume source obtained this run |

## 7. Schema markup

Three blocks, all JSON-LD, all in the promoted page's `<head>`.

1. `WebApplication` — name, applicationCategory `BusinessApplication`, operatingSystem `Any`, `offers` price 0 INR, `isAccessibleForFree` true, `datePublished` 2026-12-19.
2. `FAQPage` — the five questions in section 5, verbatim answers.
3. `HowTo` — three steps: tick the eight signals, read the score and the three ranked fixes, re-run after the edits. Each step gets a short `text` and no images.

No `Article` schema: this is a tool, and marking it up as an article invites the wrong rich result.

## 8. Internal links and the money path

| Link | Where it sits | Why |
|---|---|---|
| `/audit/` (skmtools visibility audit) | Secondary CTA, end of section 2 and in the footer | The paid path: free checker → scored audit → enquiry |
| `/ai-visibility-check/` | "Also on skmtools" strip | Same reader, adjacent question, keeps the session on the domain |
| `https://bharatlive.pages.dev/what-changes-1-january-2027/` | Section 1, "the rest of the dated changes" | Cross-property authority; that page already exists and is dated |
| `/gmp-link-audit/` self-canonical | head | — |
| Ideas library record `ipo-gmp-accuracy-scoreboard` | Not linked from the live page; noted in the build record | The parked sibling concept, so the next run does not re-propose it blind |

**Click path** search → free 8-signal audit → score and ranked fixes → "get this read by a person" → skmtools audit enquiry form → paid audit.

## 9. Named outreach list

| Target | Type | Why they would cite or link it | One-line pitch |
|---|---|---|---|
| Economic Times — markets desk | National daily | Reported the 16 Dec advisory; a free audit is the follow-up their readers will search for | "We built the checker your 16 December story implies — 8 signals, a score, no GMP figure on the page" |
| Mint — markets | National daily | Runs IPO coverage daily and needs a practical angle past the news cycle | "The advisory's practical question is who is covered. We made it a two-sentence verdict" |
| Moneycontrol — IPO section | Finance portal | Highest-volume IPO audience in India; a tool adds a page they cannot copy from a wire | "A reader-facing audit that says whether a page is in the advisory's path" |
| Business Standard — markets | National daily | Policy-plus-markets framing fits the advisory's regulatory register | "The weights are published, so the score can be argued with — which is what a policy desk wants" |
| Medianama | Policy/tech publication | Covers platform regulation and adtech; the association clause is the interesting part | "The clause that matters is association: the broker advertising on a GMP page is the party in the wrong" |
| Storyboard18 | Advertising/marketing | Angle is the ad inventory: which publishers lose broker spend | "Broker ad spend on GMP pages just became a compliance question — here is the audit" |
| The Ken | Subscription business journalism | Wants a business-model angle, not a how-to | "The audit shows how much of a publisher's GMP page is conduct and how much is labelling" |
| r/IndianStreetBets and r/IndiaInvestments | Communities | The "is GMP reliable" question recurs weekly; a dated, sourced answer travels | Post the FAQ answer, link the tool, never the pitch |
| SEBI-registered analyst and distributor communities on X | Practitioner networks | They are the people the advisory extends to and need a checklist today | "Eight signals, ninety seconds, and the three fixes that matter" |

## 10. Promotion

Copy `index.html` to skmtools at `/gmp-link-audit/`; drop the `noindex` meta and the "Staging · not indexed" kicker; add the three JSON-LD blocks; add the URL to `sitemap.xml` and `llms.txt`; point the secondary CTA at the live audit page; keep the sources block and the disclaimer verbatim; re-stamp the built date whenever the advisory, the label or the advertiser mix changes.

## 11. Risk line

Live regulatory subject. The page quotes the advisory's categories and attributes every claim to SEBI with a date; it names no broker, distributor or platform as in breach; it publishes no GMP figure and no listing estimate; it states three times that it is arithmetic and not legal advice. If SEBI issues a clarification, the page is corrected the same day or taken down — the advisory text wins over this page's reading of it.
