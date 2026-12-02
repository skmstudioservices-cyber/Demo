# Build spec — December 2026 bank holiday checker

**Slug:** `bank-holiday-checker` · **Type:** `tools` (a checker) · **Target site:** banksnearme
**Target path:** `/bank-holidays/december-2026/` (with `/bank-holidays/` as the hub and `/bank-holidays/<month>-<year>/` as the recurring template)
**Concept (Notion):** *December 2026 bank holiday calendar — the state-wise board (banksnearme)*
**Tier:** T3 recurring · **Score:** 39/45 · **Verdict:** BUILD NEXT → built this run
**Window:** 29 days from 3 Dec 2026 · **Publish by:** 5 December 2026 · **Hard stop:** 31 December 2026 (the page is dead the moment the month ends; roll it to January 2027 on 28 Dec)
**Source trend:** Mint, 1 Dec 2026 — [Bank holiday today: branches closed in these two states](https://www.livemint.com/money/personal-finance/bank-holiday-today-tuesday-1st-december-2026-branches-closed-in-these-two-states-know-reason-why-they-are-not-open-11796097301735.html)

## The one-line pitch

Every December the same story runs ("banks shut 13 days", "banks shut 17 days") and every version mixes two different counts. This page answers the only question the reader has — *is my branch open on this date* — and shows the count they were reading about as a computed number.

## Why this page, and not another calendar list

Search results for this query are undifferentiated: a state list, a date list, and a number that changes depending on who is counting. The asset wins on three things a news list cannot do:

1. **It resolves a date, not a month.** The reader arrives with a specific date in hand (a salary credit, a loan EMI, a document submission). A checker answers that; a list makes them scan.
2. **It disambiguates the two counts.** 13 RBI holiday dates, 17 dates on which at least one office is shut, 7 dates on which all 34 are shut. No outlet states all three. This is the quotable line.
3. **It is the template for 12 pages.** Swap the month and the matrix; the same code serves January 2027, March 2027 (the fiscal-year-end rush) and every month after. One build, twelve pages a year, forever.

## Page structure, section by section

| # | Section | Content | Why it is there |
|---|---|---|---|
| 1 | Header | Kicker (RBI Holiday Matrix · December 2026), H1 carrying the date the reader is searching for, subhead with the 17 / 7 / 13 distinction | The H1 answers the query in the reader's own words; the subhead earns the scroll |
| 2 | Branch checker | Office select (34 RBI offices, state in the label) + date input, then a stamp (CLOSED / OPEN), a one-sentence reason, and three KPIs: national closure share, closed days this month at this office, next closure from this date | The interactive core. Every control changes a number on screen — no dead buttons |
| 3 | December ledger | 31-day calendar grid, Monday-first, closed days in oxblood with the reason printed under the date; today's date ringed | The visual proof of the KPI; a screenshot people share |
| 4 | The 17 dates | Table: date, weekday, reason, offices shut, closure share. All-34 rows tinted and rule-marked | The quotable table a journalist lifts |
| 5 | Method | The formula, the weight (1 per office), the sample run with arithmetic | The E-E-A-T block; also what makes it citable in an AI answer |
| 6 | Sources | RBI Holiday Matrix, RBI 2015 Saturday press release, Mint 30 Nov and 2 Dec, Indian Express 1 Dec, each dated | Every number traceable |
| 7 | Footer | Site line + build date | — |

## The data table

| Column | Values | Source | Date |
|---|---|---|---|
| RBI office | 34 offices (Agartala … Vijayawada) | RBI Holiday Matrix | read 3 Dec 2026 |
| Office → state | one state per office, shown in the select label | RBI office list | 3 Dec 2026 |
| Holiday date | 13 dates: 1, 3, 9, 10, 11, 12, 18, 19, 24, 25, 26, 30, 31 | RBI Holiday Matrix | read 3 Dec 2026 |
| Holiday name | Indigenous Faith Day / State Inauguration Day; Feast of St. Francis Xavier; Losoong / Namsoong (×3); Death Anniversary of Pa Togan Nengminja Sangma; Death Anniversary of U SoSo Tham; Goa Liberation Day; Christmas Eve; Christmas (×2); Death Anniversary of U Kiang Nangbah; New Year's Eve | RBI Holiday Matrix, description table | read 3 Dec 2026 |
| Offices per date | 25 → all 34; 1 → Itanagar, Kohima; 3 → Panaji; 9, 10, 11 → Gangtok; 12 → Shillong; 18 → Shillong; 19 → Panaji; 24 → Aizawl, Kohima, Shillong; 26 → Kohima, Shillong; 30 → Shillong; 31 → Aizawl | RBI Holiday Matrix | read 3 Dec 2026 |
| Weekend rule | closed every Sunday and on the 2nd (12 Dec) and 4th (26 Dec) Saturday | RBI press release, 28 Aug 2015, effective 1 Sep 2015 | 2015; re-read 3 Dec 2026 |
| Derived: 17 dates with any closure | 1, 3, 6, 9, 10, 11, 12, 13, 18, 19, 20, 24, 25, 26, 27, 30, 31 | computed from the above | 3 Dec 2026 |
| Derived: 7 dates with every office shut | 6, 12, 13, 20, 25, 26, 27 | computed | 3 Dec 2026 |
| Derived: closed days per office | 7 for 27 offices; 8 Itanagar; 9 Aizawl, Kohima, Panaji; 10 Gangtok, Shillong | computed | 3 Dec 2026 |

**Disputed fact, stated as disputed.** Some bank-side lists (IndusInd's published holiday page, Moneycontrol, 23 Nov 2026) also close Mizoram's Aizawl office on 26 December. The RBI matrix does not. The page follows the RBI matrix and says so; it does not average the two.

## Copy blocks

**SEO title** (formula: *Target Keyword | Benefit or Searcher's Outcome*):
`Bank Holiday December 2026: Is My Branch Open on 3 December? | banksnearme`

**Meta description** (154 chars):
`Pick your RBI office and any December 2026 date. The checker says if the branch is shut, why, and how many of the 34 offices are shut with it.`

**H1:** `Is the branch open on 3 December?`

**Subhead:** `Thirteen dates in the RBI's December calendar, but only one shuts every office in the country. On 17 dates at least one office is closed; on 7 dates all 34 are.`

**The quotable line** (for the outreach email and the AI answer):
> December 2026 has 13 RBI holiday dates, 17 dates on which at least one office is shut, and 7 dates on which all 34 are — Christmas is the only festival closure that applies nationwide.

**Primary CTA:** `Find your branch's IFSC and holiday notice` → banksnearme branch page.
**Secondary CTA:** `Set a reminder for January 2027` → email capture.

## Schema markup

`WebApplication` for the checker, `FAQPage` for the block below it, `BreadcrumbList`, and `Dataset` pointing at the holiday table.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "December 2026 bank holiday checker",
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "Any",
      "offers": {"@type": "Offer", "price": "0", "priceCurrency": "INR"},
      "about": "RBI bank holidays in December 2026",
      "datePublished": "2026-12-03",
      "dateModified": "2026-12-03"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type":"Question","name":"Are banks closed on 3 December 2026?","acceptedAnswer":{"@type":"Answer","text":"Only in Goa. The Panaji office of the RBI is closed for the Feast of St. Francis Xavier, so branches under it are shut. The other 33 offices are open, so 1 of 34 offices is closed that day."}},
        {"@type":"Question","name":"How many days are banks closed in December 2026?","acceptedAnswer":{"@type":"Answer","text":"Three different counts answer three different questions. The RBI calendar lists 13 holiday dates. At least one office is shut on 17 dates. All 34 offices are shut on 7 dates: 6, 12, 13, 20, 25, 26 and 27 December."}},
        {"@type":"Question","name":"Is 25 December a bank holiday across India?","acceptedAnswer":{"@type":"Answer","text":"Yes. Christmas on 25 December 2026 is the only festival closure in the December calendar that applies to all 34 RBI offices."}},
        {"@type":"Question","name":"Do UPI and ATMs work on a bank holiday?","acceptedAnswer":{"@type":"Answer","text":"Yes. The holidays are under the Negotiable Instruments Act and close the branch counter. UPI, net banking, ATMs and card payments are not affected."}}
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {"@type":"ListItem","position":1,"name":"banksnearme","item":"https://banksnearme.in/"},
        {"@type":"ListItem","position":2,"name":"Bank holidays","item":"https://banksnearme.in/bank-holidays/"},
        {"@type":"ListItem","position":3,"name":"December 2026","item":"https://banksnearme.in/bank-holidays/december-2026/"}
      ]
    }
  ]
}
```

## Internal links (money path)

| Link | Anchor | Where on the page |
|---|---|---|
| `/bank-holidays/` | "the full 2027 bank holiday calendar" | Under the checker |
| `/bank-holidays/january-2027/` | "January 2027 — the fiscal-year-end month" | Footer of the table |
| `/<state>/<city>/` branch index | "branches in {city} and their IFSC codes" | Under the ledger |
| `/<branch-slug>/` | "this branch's own notice" | In the open-state sentence |
| `/ifsc/` | "IFSC code lookup" | Footer |
| Sponsored listing page | "list your branch or CSP" | Sidebar, desktop only |

**Click path:** holiday checker → state/city branch index (contextual link, above the fold on mobile) → branch detail page (IFSC, address, timings) → sponsored listing slot / CSP lead form. Branch detail is the money page; the checker is the top of that funnel, not the product.

## Named outreach list

| Outlet / person | Why they care | What to send |
|---|---|---|
| Mint money desk (personal finance) | Runs the same story every month and has published both the 13 and the 17 count | The 13 / 17 / 7 disambiguation, with the RBI matrix screenshot |
| The Indian Express explainer desk | Published "13 days" on 1 Dec 2026 | The table, plus the Goa-only 3 December row |
| Moneycontrol banking desk | Published the 23 Nov state-wise list | The Aizawl 26 December discrepancy — RBI matrix vs bank lists |
| Economic Times wealth desk | Published the state-wise list 27 Nov 2026 | The 7 all-office dates as a box-out |
| Zee Business / Aaj Tak money verticals | High-volume Hindi coverage of "bank holiday tomorrow" | The Hindi FAQ answers, ready to quote |
| BankBazaar / Paisabazaar content teams | Their holiday pages rank but carry stale state lists | A free data feed for the December table |
| Small personal-finance bloggers (10–20k monthly readers) | Need a citable table every month | The embeddable table + attribution link |
| r/IndiaInvestments, r/personalfinanceindia | Recurring "is the bank open" threads | The checker link in the monthly thread only, no spam |
| Bank branch and CSP associations (state-level) | Print the notice for the counter | A one-page PDF of their state's dates |

## Build notes

- Single file, zero external requests, opens offline, no tracking.
- All numbers computed in the page from the embedded matrix; nothing hard-coded in the prose except the dated source claims.
- `noindex, nofollow` while it lives on the staging hub. Remove on promotion.

## Promotion path

1. Copy the checker into banksnearme's Astro stack as `/bank-holidays/december-2026/`, keeping the design.
2. Generate `/bank-holidays/` hub plus January 2027 from the same matrix file (change month → regenerate dates; weekend rule is computed, not typed).
3. Add the FAQ schema and the `Dataset` block; submit to Search Console.
4. Link from every state branch index ("closed on these dates in December").
5. On 28 December, roll the page to January 2027 and 301 the old slug only if the URL carries the month; otherwise rewrite in place and keep the URL.
