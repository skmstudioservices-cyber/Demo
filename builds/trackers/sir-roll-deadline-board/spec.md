# Build spec — Electoral roll deadline board

**Slug** `sir-roll-deadline-board` · **Type** tracker · **Tier** T0 · **Score** 38/45 · **Verdict** SHIP NOW
**Target site** digipincode-india → `/electoral-roll-deadline/`
**Built** 2026-12-16 · **Publish by** 2026-12-17 · **Hard stop** 2027-02-08 (West Bengal's final roll)
**Source trend** https://ceodelhi.gov.in/PDFFolders/2026/Press_Note_SIR_02_12_2026.pdf (CEO Delhi press note, 2 Dec 2026)

## The one-line pitch

Uttar Pradesh's claims window closes on 16 December 2026, six groups of states publish final rolls between 22 December and 8 February 2027, and no single page holds all the dates with a live day-count.

## What the page IS

A tracker: it holds a running number (days left in your state's claims window) and recomputes it on every visit from published dates. It is not a guide and not a dashboard — one number per state, four dates, one table.

## Page structure, section by section

| # | Section | What it holds | Why it earns the click |
|---|---|---|---|
| 1 | Header | H1, standfirst, board date, group count, next milestone | Answers "is my date still open" above the fold |
| 2 | Hero | Big day-count to the nearest published milestone + ticker of the next six | The number a searcher came for, in 5.6rem mono |
| 3 | Calculator | State/UT picker → four dates, days to each, claims-window used %, act-now index with weights printed | Makes the page a tool, not a table |
| 4 | The board | Seven dated groups + three unpublished groups, click-to-load into the calculator | The citable artefact: a journalist quotes one row |
| 5 | Method | Day-count rule, window-used ratio, act-now index formula and weights, one worked sample | The AI-visibility and trust layer; the quotable statistic |
| 6 | The three actions | Check the name, file a claim, keep the receipt and e-EPIC | Purchase-intent path to the money pages |
| 7 | Correction notice | State dates move; CEO notice beats ECI letter; no roll data, no party | Brand-safety fence, in the page itself |
| 8 | FAQ | Six questions, `<details>` | FAQPage schema, featured-snippet targets |
| 9 | Sources | Six sources, each with its date and a link where one exists | Every figure checkable |

## The data table

| Column | Content | Source | Source date |
|---|---|---|---|
| Who | Group of states/UTs | ECI letter 23/2026-ERS | 15 Oct 2026 |
| Draft roll | 12 Nov 2026 (group A), 17 Nov (UP), 30 Nov (group B), 1 Dec (group C), 15 Dec (WB), 17 Aug (Telangana) | ECI letters + CEO notices | Oct–Dec 2026 |
| Claims close | 11 Dec (A), 16 Dec (UP), 30 Dec (B), 31 Dec (C), 14 Jan 2027 (WB), 25 Nov (Delhi), 7 Oct (Telangana) | ECI letters; Indian Express 30 Oct 2026 for the extension | as listed |
| Disposed by | 28 Dec (A, UP), 16 Jan 2027 (B), 14 Jan (C), 1 Feb (WB), 15 Dec (Telangana) | ECI letters | Oct–Nov 2026 |
| Final roll | 4 Jan 2027 (A, UP), 21 Jan (B), 20 Jan (C), 8 Feb (WB), 22 Dec (Delhi, Telangana) | ECI letters; CEO Delhi press note 2 Dec 2026 | as listed |
| CEO link | State CEO site | per state | — |

Unpublished rows (no dates, and the page says so): Andhra Pradesh, Haryana, Jharkhand, Maharashtra, Nagaland (SIR ongoing, schedule to be announced); Tripura (SIR from 26 Dec 2026); Himachal Pradesh, Jammu and Kashmir, Ladakh (schedule set with the weather).

**Rule for the Data Collector:** a row may only be added when a primary letter or a CEO notice carries the date. A news report can date a row only if it names the letter; otherwise the row stays blank and the page says "not published".

## Copy blocks

- **H1** — The electoral roll deadline board: which states still accept a claim, and when the final roll is published
- **Subhead** — Every published date for the roll revision with 1 January 2027 as the qualifying date, in one table, with a live count of the days left in each state's claims-and-objections window.
- **The quotable line** — "Seven published schedules, four dates each, and one number that changes daily: how many days your state still accepts a claim against the draft roll."
- **CTA, primary** — Check the date for your state
- **CTA, secondary** — Read the four dates for your district's pincode hub
- **Correction line** — A state can move its own schedule. Where the CEO's notice and the Commission's letter disagree, the CEO's notice wins.

## SEO

- **Title (58 chars)** — Electoral Roll Final Date 2027 by State | Claims Deadline
- **Meta description (152 chars)** — Every published electoral roll date for 2027: draft roll, claims and objections close, disposal and final publication, by state, with the days left in your window.
- **Primary keyword** — electoral roll final date 2027
- **Compact keyword set** — voter list 2027 date by state · final voter list 4 january 2027 · claims and objections last date voter list · voter list check by name · ASDD list check · EPIC card download. Demand evidence: all six phrases sat in India's Google Trends top 50 on 15 Dec 2026 (Trend Calendar India, third-party estimate, 15 Dec 2026). No volume figure is claimed — none was obtained.
- **URL** — /electoral-roll-deadline/
- **Schema** — `Dataset` (the board, with `temporalCoverage` 2026-10-15/2027-02-08 and the six sources as `citation`), `FAQPage` (the six questions), `BreadcrumbList`, `WebPage` with `dateModified` refreshed daily by the build. No `HowTo`: filing is not a procedure this page owns.

## Internal links

1. Board → digipincode-india state hub (`/state/<state>/`) — the money page for every row.
2. Board → digipincode-india district pincode page (`/pincode/<code>/`) — where the local post office and Aadhaar centre live.
3. Calculator → `postofficenearme` and `aadhaarcenternearme` for the errand that follows the form.
4. Board → `examstatus` for readers who arrived on a document deadline and need the exam one.
5. Footer → skmtools audit, as the brand surface.

## Named outreach list

| Who | Why they would cite it | Angle |
|---|---|---|
| The Indian Express, Explained desk | Broke the 29 Oct extension; needs a running table | "One table, seven schedules, updated daily" |
| NetaKaun (netakaun.com) | Already publishes a static state table; this one counts down | Offer the row-level data as a reciprocal link |
| Factly | Fact-checks roll claims; needs dated primary sources | The source list, not the prose |
| Boom Live | Same beat, Hindi and English | Hindi version of the table |
| The News Minute (south desks) | Karnataka, Telangana, AP rows are theirs | State-level cut of the board |
| Scroll.in | Policy explainers with a data spine | Method box as the citation |
| Dataful.in newsletter | Data-journalism audience | The board as a dataset |
| r/india, r/indiaspeaks wiki editors | Persistent "when is the voter list out" threads | The board as a stable link |
| Local CEO press desks (Delhi, UP, WB) | They publish the dates the board carries | Correction channel |

## Risk line

No political framing and no party named. The page never says whether a named person is on or off the roll; it links to electoralsearch.eci.gov.in and voters.eci.gov.in rather than reproducing roll data. It states plainly that a state can move its own date, and that UP and West Bengal already have.

## Promotion path

Publish as `/electoral-roll-deadline/` on digipincode-india (Astro), with a cron that re-runs the date table weekly until 8 February 2027, then freeze the page and add a "this revision closed" banner with a link to the next revision. Schema and sitemap entry via the site's existing Astro integration.
