# Gold savings scheme vs buying outright — the 11-month arithmetic

**Verdict given:** PARK · **Notion score:** 31/45 · **Revival score:** 7/10
**Tier:** T4 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 365 days

## Where it would live

NEW NICHE — a gold property, alongside `gold-rate-today`. Nothing in the portfolio compares savings products: `skmtools` audits websites, the near-me cluster answers place questions, and digipincode answers paperwork.

## What it is

A jeweller's gold savings scheme takes eleven monthly instalments and pays the twelfth itself, on condition that the maturity value is spent on jewellery. On the face of it that is a free 9% bonus. In practice the jewellery you must buy carries a making charge, and the making charge is where the bonus goes.

This page prices both paths on the same day's rate: buy a 10 g chain today at a 12% making charge, versus pay eleven instalments and redeem into the same chain. One number falls out — how many months of scheme payments the making charge eats.

## How to build it

Two published inputs and one computed output. Input one: the scheme terms of four named chains (instalment count, who pays the twelfth, whether making is waived, redemption restrictions). Input two: the round-trip baseline already computed in `builds/tools/gold-rate-today` — 19.71% of a bill does not come back at 12% making, 5% wastage and a 3% buyback deduction. Output: the break-even month, and the maturity value at today's rate versus the outright purchase.

**Effort:** about 8 hours — 6 of it capturing and dating four chains' scheme terms, which change every festive season.

## How it makes money

Jeweller lead-gen on a high-intent query, and a rate-alert subscription. No portfolio site hosts it, so the revenue depends on the gold property shipping first.

## Pros

- It answers a question families actually argue about in December, and the answer is arithmetic rather than opinion
- The competitor set is jewellers' own marketing pages, which have an obvious reason not to run the comparison
- The round-trip baseline is already built and dated, so half the data exists
- It refreshes every year with the festive calendar — a natural T3 recurrence

## Cons

- It needs four chains' scheme terms captured and dated, and those terms are marketing copy rather than a rule book
- Comparing a savings product with a purchase invites a recommendation, which is the one thing the page must not give
- Scheme terms differ by city and by store within a chain, so a national answer will be wrong somewhere
- A wrong "the scheme is worse" conclusion is a legal risk as well as a trust risk

## The fix — what would make it worth building

Capture four chains' scheme terms in one afternoon with screenshots and dates, and publish only the arithmetic with both paths shown side by side and no verdict. If the terms cannot be captured and dated, the page is a guess and should not ship.

## As a reusable asset

What this becomes instead of a page: an instalment-plan versus outright-purchase comparator — the same shape works for a phone EMI, a car down-payment plan or a furniture scheme. The mechanic is "who pays the last instalment, and what does the redemption cost".

**Reusable as:** A generic instalment-scheme vs cash comparator component.

**Revisit after:** 2027-01-15 — or the first week of October 2027, ahead of the Dhanteras scheme season, which is when the query peaks.

## Revival score

**7/10** — high because the underlying arithmetic is already built and the audience is the same one the winner serves; held at 7 rather than 9 because the scheme terms are marketing copy that must be captured, dated and re-captured every season, and because the advice line is harder to hold here than anywhere else in the gold cluster.

## Carried from the Notion card

- **Compact keywords:** gold saving scheme vs buying gold; jewellery savings scheme worth it; 11 month gold scheme calculator; gold scheme maturity benefit; tanishq gold scheme returns. Demand evidence: no volume claimed — the cluster is inferred from the No.1 "Gold rate today" rank (Google Year in Search 2026, India, 9 December 2026), not measured.
- **Money page:** New niche. Jeweller lead-gen and a rate-alert subscription.
- **Data needed:** four chains' published scheme terms with capture dates; the 19.71% round-trip baseline from `gold-rate-today`; making-charge waiver terms by chain.
- **Risk:** financial-advice adjacency. Show both paths, pick neither, and state plainly that scheme terms change.
- **Notion:** https://app.notion.com/p/432d732a925f81018effcd742868f0d1
- **Source trend:** https://blog.google/intl/en-in/products/indias-year-in-search-2026-moments-looks-and-memes-that-trended-this-year/ (9 December 2026)
