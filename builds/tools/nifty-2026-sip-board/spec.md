# Build spec — the Nifty 2026 SIP board

**Slug:** `nifty-2026-sip-board`
**Build type:** `tools` (a calculator)
**Target site:** skmtools → `https://skmtools.pages.dev/nifty-2026-sip-board/`
**Tier:** T3 (recurring — the year-in-review SIP board returns every 31 December)
**Score:** 38/45 · SHIP NOW · window 5 days · publish by 2026-12-29 · hard stop 2027-01-05
**Source trend:** The Hindu BusinessLine, 25 December 2026 — "Nifty likely to end 2026 in the red, for the first time since 2015" — https://www.thehindubusinessline.com/data-stories/data-focus/nifty-likely-to-end-2026-in-the-red-for-the-first-time-since-2015/article71856404.ece
**Notion card:** https://app.notion.com/p/43dd732a925f81b896aec761220ad8a4
**Prototype:** `index.html` (self-contained, opens offline, noindex while staging)

---

## 1. What the page is

A one-screen calculator that answers the question a year-end Nifty story leaves a reader with: **"what would a monthly SIP have been worth?"** The Nifty 50 closed 24 December 2026 at 25,280.40, down 3.25% from 26,129.60 on 31 December 2025 — the first annual loss since 2015. The page buys units at each of the twelve 2026 month-end closes and prints the SIP's own result, which is positive (₹1,25,883.65 on ₹1,20,000 invested, +4.90% for a ₹10,000 SIP started in January) — a result a reader cannot get by dividing two index levels.

The hook, quotable in one sentence: **the index fell 3.25% and a ₹10,000-a-month SIP in it ended the year up 4.90%.**

---

## 2. Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 0 | Masthead | Kicker (site · "Nifty 2026 close watch · as of 24 Dec 2026"), H1, standfirst, one mono stamp row: close 25,280.40 · YTD −3.25% · 4 sessions left 28–31 Dec · 2025 close 26,129.60 · last down year 2015 −4.06% | The news hook without a news lede; every number dated on the first screen |
| 1 | Stat strip (4 cells, welded with rules) | −3.25% YTD · +3.36% to finish flat · 2026 high/low 26,328 / 22,232 · ₹1,25,884 SIP value | The quotable number is above the fold on a phone |
| 2 | **The SIP board** (the calculator) | Inputs: monthly SIP (default ₹10,000, presets ₹5,000 / ₹10,000 / ₹25,000) and start month (Jan–Dec 2026). Receipt: instalments, invested, units, average cost per unit, value on 24 Dec 2026, gain/loss ₹ and %. Verdict sentence. Comparison box: lump sum on 2 Jan (record 26,328.55), the same SIP at the 10-year CAGR 12.32%, the same SIP through 2015 (−4.06%) | The page's job. Inputs left, receipt right, verdict in words |
| 3 | The 2026 path table | 12 rows: month, month-end close, monthly move, units bought, units held, value at month end. Rows from the chosen start month highlighted, earlier rows dimmed | Shows the mechanism — the red months bought more units — and gives the page a real HTML table for AI answers and citations |
| 4 | The finish line | Three reference levels computed from 25,280.40: flat = 26,129.60 (+3.36%, +849.20 pts); 2015 match = 25,068.74 (−0.84%, −211.66 pts); back to the 2 Jan record = 26,328.55 (+4.15%) | The forward-looking half of the story, arithmetic only, no forecast |
| 5 | The formula + weights | The formula block re-prints with the reader's numbers substituted; a weights table stating every input enters at weight 1.00 | Makes the page citable: a journalist can quote the method in three lines |
| 6 | Self-check | Twelve fixed cases recomputed in the browser on load; PASS/FAIL per line, "12 / 12 cases pass" | The page proves its own arithmetic; a drift turns red |
| 7 | FAQ | Six `<details>` questions | FAQPage schema, AI-answer extraction |
| 8 | Sources | Seven dated source lines with full URLs | Every number checkable |
| 9 | Footer | Staging note, "arithmetic, not investment advice" | Risk line |

Order rule: trend (masthead) → number (strip) → tool (board) → mechanism (path) → finish line → method → proof → FAQ → sources. Product second, never first: the skmtools CTA is one line at the foot of section 2.

---

## 3. The data table (columns and sources)

### 3.1 Nifty 50 month-end closes, 2026 (price index)

| Month | Close | Month move | Source |
|---|---|---|---|
| 31 Dec 2025 (base) | 26,129.60 | — | The Hindu BusinessLine, 25 Dec 2026 |
| Jan 2026 | 25,320.65 | −3.10% | NSE closes via arthneeti.com, 26 Dec 2026; VerityRank, 26 Dec 2026 |
| Feb 2026 | 25,178.65 | −0.56% | same |
| Mar 2026 | 22,331.40 | −11.31% | same |
| Apr 2026 | 23,997.55 | +7.46% | same |
| May 2026 | 23,547.75 | −1.87% | same |
| Jun 2026 | 23,865.75 | +1.35% | same |
| Jul 2026 | 24,383.60 | +2.17% | same |
| Aug 2026 | 24,080.40 | −1.24% | same |
| Sep 2026 | 22,620.45 | −6.06% | same |
| Oct 2026 | 23,053.10 | +1.91% | same |
| Nov 2026 | 26,150.55 | +13.44% | same |
| Dec 2026 (24 Dec close) | 25,280.40 | −3.33% | same; BusinessLine, 25 Dec 2026 (25,280.40, −3.25% YTD) |

### 3.2 Reference figures

| Figure | Value | Source + date |
|---|---|---|
| 2025 close | 26,129.60 | BusinessLine, 25 Dec 2026 |
| 2026 YTD (price) | −3.25% | BusinessLine, 25 Dec 2026 (as of 24 Dec) |
| 2026 YTD (total return) | −1.85% | BusinessLine, 25 Dec 2026 |
| 2015, the last down year | −4.06% | BusinessLine, 25 Dec 2026 |
| 2026 high / low | 26,328.55 (2 Jan) / 22,231.80 (8 Oct) | ProfitGuruOnline, 24 Dec 2026 close page |
| 10-year CAGR (price) | 12.32% p.a. | ProfitGuruOnline, as of 24 Dec 2026 |
| 2025 calendar return | +10.51% | ProfitGuruOnline, as of 24 Dec 2026 |
| Sessions left | 28, 29, 30, 31 Dec 2026 (exchange shut 25–26 Dec) | NSE 2026 holiday list, via BusinessLine 25 Dec 2026 |
| Closes above the 2025 level | 6 of 240 sessions to 21 Dec 2026; last on 30 Nov 2026 | BusinessLine, 26 Dec 2026 |

### 3.3 Derived (computed by the page, not sourced)

| Output | Formula |
|---|---|
| units | Σ (P ÷ close) over the chosen months |
| invested | P × n |
| value | units × 25,280.40 |
| gain, gain % | value − invested; gain ÷ invested × 100 |
| average cost per unit | invested ÷ units |
| lump sum value | invested × 25,280.40 ÷ 26,328.55 |
| constant-rate FV | P × ((1+r)^n − 1) ÷ r × (1+r), r = (1+R)^(1/12) − 1 |
| finish-flat gap | 26,129.60 ÷ 25,280.40 − 1 = +3.36% (+849.20 pts) |
| 2015-match level | 26,129.60 × 0.9594 = 25,068.74 |

---

## 4. Copy blocks

**H1:** The Nifty fell 3.25% in 2026. A ₹10,000-a-month SIP still ended the year up 4.90%.

**Subhead:** The Nifty 50 closed at 25,280.40 on 24 December 2026 — down 3.25% from 26,129.60 on 31 December 2025, its first annual loss since 2015. Enter a monthly SIP and the month it started: this page buys units at each month-end close of 2026 and prints what the SIP is worth.

**Quotable line (for a journalist to lift):** A ₹10,000-a-month SIP into the Nifty 50 through 2026 bought 4.979496 units at an average of ₹24,098.83 and was worth ₹1,25,883.65 on the 24 December close — up 4.90% on ₹1,20,000 invested, while the index itself fell 3.25%.

**Second quotable line:** The Nifty needs +3.36% — 849.20 points — across the four sessions of 28–31 December to finish 2026 flat.

**Verdict line (dynamic, SIP board):** "The index lost 3.25% in 2026. This SIP is up 4.90% — because the red months bought more units."

**Call to action (one line, under the receipt):** *Check what your own site looks like to the searcher who is asking this — free visibility audit at skmtools.*

**Risk line (footer, verbatim):** This page is arithmetic on published closing levels, not investment advice and not a forecast.

---

## 5. SEO

- **Title (formula: Target Keyword | Benefit or Searcher's Outcome):** `Nifty 50 2026 return — what a ₹10,000-a-month SIP was worth` (58 chars)
- **Meta description (152 chars):** `The Nifty 50 closed 24 December 2026 at 25,280.40, down 3.25% — its first losing year since 2015. Enter your monthly SIP: the page prints what it was worth.`
- **Slug / URL:** `/nifty-2026-sip-board/` (evergreen slug; the 2026 dates live in the H1 and the data, so the 2027 refresh is a data change, not a new URL)
- **H1:** as above (one H1, keyword in the first sentence)
- **Compact keywords this page targets** (from the Notion card; no search-volume figure is claimed — none was obtained):
  `nifty 50 2026 return` · `nifty annual return 2026` · `nifty first down year since 2015` · `nifty 31 december 2026 close` · `nifty sip return 2026` · `nifty year to date 2026`
- **Secondary (evergreen) shapes:** `sip calculator nifty 50`, `what is my sip worth`, `nifty sip return calculator`

## 6. Schema

Three JSON-LD blocks in one `@graph` (already in the prototype):
- `WebApplication` — name, url, applicationCategory FinanceApplication, offers price 0 INR, datePublished 2026-12-27, isAccessibleForFree true
- `FAQPage` — five question/answer pairs matching the FAQ block
- `BreadcrumbList` — SKM Studio → Tools → Nifty 2026 SIP board

No `Article`, no `Dataset` (the table is derived from a sourced monthly series, and a Dataset block would claim ownership of NSE data).

## 7. Internal links and the money path

| From | Anchor | To |
|---|---|---|
| SIP board receipt | "Check what your own site looks like to the searcher asking this" | skmtools visibility audit enquiry form |
| Section 5 (method) | "more free tools" | SKM-Studio tools page |
| Section 3 | "the Nifty's month-by-month path" | same page anchor `#path` |
| Footer | "All builds" | hub `/builds/` |

Click path: search → SIP board → receipt → audit CTA → skmtools enquiry form. No email gate on the calculator; the result is the link magnet, the audit enquiry is the money. One contextual link only — no sidebar, no pop-up.

## 8. Outreach list (named)

| Who | Why they would care | What to send |
|---|---|---|
| The Hindu BusinessLine — data desk (author of the 25 Dec piece, Sourashis Banerjee) | They published the −3.25% figure; the SIP counter-fact is the follow-up | One line: "₹10,000 a month, Jan–Dec 2026 → ₹1,25,883.65, +4.90%, on 4.979496 units at ₹24,098.83 average" + link |
| Moneycontrol — markets desk | Year-end Nifty wrap, runs calculators | The finish-line numbers: +3.36% / 849.20 points in 4 sessions |
| Business Standard — markets desk | Covered the −3.31% YTD on 25 Dec | The 2015 comparison: 25,068.74 is the level that matches 2015's −4.06% |
| CNBC-TV18 — markets team | TV-friendly single number | "The index fell; the SIP didn't" |
| ET Wealth / Economic Times — personal finance desk | SIP columns at year end | The month-by-month table: March bought 0.4478 units, November 0.3824 |
| Mint — markets/long reads | Year-in-review explainers | The method paragraph + self-check |
| Freefincal (P.V. Subramanyam) | Publishes SIP return arithmetic every year | The formula and the self-check; invite a check |
| r/IndiaInvestments | The exact argument this settles | A plain post with the table; no link spam, answer the comments |
| r/personalfinanceindia | Same | Same |
| Value Research / Morningstar India newsletters | Index-fund year review | The TRI gap: −1.85% vs −3.25% |

Rule: no mass mail. Each note carries the one number the recipient has not published, the method line, and the link.

## 9. AI visibility plan

- **One quotable statistic:** "A ₹10,000-a-month SIP into the Nifty 50 through 2026 was worth ₹1,25,883.65 on 24 December 2026, +4.90% on ₹1,20,000, while the index fell 3.25%."
- **Method paragraph:** the formula block, printed on the page with the reader's numbers substituted (three lines, no jargon).
- **Table:** the 12-row month-end close table, real HTML, no image.
- **Schema:** WebApplication + FAQPage + BreadcrumbList; FAQ answers are complete sentences that stand alone when quoted.
- **Crawlable structure:** semantic sections, one H1, dated sources list with plain URLs, no client-side rendering of the key numbers (the table is built in the page's own script from a literal array — the closes also appear in the sources list as text).
- **llms.txt:** not needed for one page; add the row to skmtools' `llms.txt` when the tool page goes live.

## 10. Risk line

Arithmetic, not advice. State that the figures use the price index (dividends excluded) and that the total-return index was −1.85% YTD. Quote NSE closes with dates. No forecast of the 31 December close, no "should you invest" line, no fund or broker named. The 24 December close is provisional — four sessions remain; the page says so twice.

## 11. Refresh plan (T3)

- **31 Dec 2026 (after the close):** replace the December row with the final close and re-run the page; the H1 moves from "ended the year up 4.90%" to the final figure.
- **Every 31 December:** same URL, same layout, new closes. Keep the 2026 numbers as a "last year" row in the comparison box.
- **If the year turns out positive (needs +3.36% in 4 sessions):** the H1 flips to the flat-year case — "a SIP in a flat year" — the calculator is unchanged.
