# The maturity board — six FD rates side by side, parked because the ladder already answers the question

**Verdict:** PARK · **Original score:** 36/45 · **Revival:** 5/10 · **Tier:** T1 · **Type:** Portfolio asset · **Effort:** 3h · **Window when live:** 21 days

**Where it would live:** skmtools — the tools hub that answers one question and prints its arithmetic. The FD maturity calculator would sit beside the business-visibility audit, feeding the audit enquiry form as a secondary conversion.

## What it is

A board of six banks' FD rates — general and senior citizen — each with the effective date, plus a maturity calculator that returns the value of a deposit at each bank's published rate. South Indian Bank 18-month callable 7.20% general / 7.70% senior from 8 December 2026 (The Hindu BusinessLine, 8 December 2026); Federal Bank 18 months 7.05% in the Paisabazaar file, up to 7.15% general and 7.75% senior in other reports (Business Today, 8 December 2026); CSB Bank 24 months 7.50% general / 7.75% senior, effective 3 December 2026 (ETBFSI, 9 December 2026); SBM Bank India 7.75% highest listed; Canara Bank 6.95%; Tamilnad Mercantile 7.30% (Paisabazaar comparison via Financial Express, 9 December 2026).

## How to build it

The same quarterly-compounding function the FD rate ladder uses — M = P(1 + r/400)^(months/3) — with a six-row rate table instead of a two-rate delta. Three hours, most of it checking each bank's own card against the platform listing.

## How it earns

skmtools audit enquiry form. The visitor arrives with a deposit and leaves through a free tool, which is the hub's existing conversion shape. No affiliate path: no bank pays for a deposit referral in India at a scale worth chasing.

## Pros

- The arithmetic is already written and verified in `builds/tools/fd-rate-ladder/`
- A maturity board is a durable page — it survives the news cycle that produced it
- skmtools is on-brand for a free calculator that prints its own working

## Cons

- It is the same story as the ladder, on a second site, in the same week — two pages competing for one query set, which is the washroomsnearme/toiletsnearme mistake repeated
- skmtools returned 1 impression in 30 days for its own brand query (Search Console, 4 November – 2 December 2026), so it is a create-demand surface, not a harvest one
- "Best FD rates" is owned by BankBazaar, Paisabazaar, Policybazaar and every bank's own comparison page; a six-bank board does not displace them
- Two FD pages in one pipeline dilutes the link outreach list, which is short enough already

## The fix

Do not build it as a second page. When the ladder has impressions, add the maturity column to it as a tab on banksnearme — the reader's next question after "what is the move worth" is "what would I get at each bank", and that is one table on the page that already ranks. Keep skmtools for business-visibility tools where it has a money path.

## Reuse as

A single maturity table — six banks, tenure, general rate, senior rate, effective date, maturity on ₹5 lakh — appended to `builds/tools/fd-rate-ladder/` as a second tab. That is a reference table, not a new page.

## Why it is parked

The winner this run covers the same trend on the site with the better money path. Building both in the same week splits the outreach and creates the exact duplicate-property problem the 30 November audit flagged between washroomsnearme and toiletsnearme.

## Revival

**5/10** — The data is good and dated, and the arithmetic exists. It revives when the ladder has measurable impressions and the maturity column is worth adding to it, or at the next MPC (February 2027) if a second FD page is still wanted for the skmtools hub.

**Revisit after:** 2027-02-10

## Keywords

`fd interest rates december 2026` · `best fd rates 2026` · `federal bank fd rates` · `south indian bank fd rates senior citizen` · `fd rates after repo rate hike`. Demand evidence: "banks increase fd interest rates" sat in Google Trends India's 2,000+ band on 9 December 2026 (third-party estimate, GlyphSignal mirror).

## Data needed

Six banks' own rate cards with effective dates — general, senior and super-senior columns; tenure slabs; the minimum deposit for each slab. Platform listings are a starting point, not the card.

## Risk

Arithmetic only, never advice. Show the rate each bank publishes with its effective date and compute the maturity value. No ranking language, no "best FD" claim. Where two sources disagree on the same tenure, show both.

## Source trend

https://upstox.com/news/personal-finance/investing/fixed-deposit-interest-rates-december-2026-6-banks-hike-fd-rates-after-rbi-s-repo-rate-increase-full-list/article-204694/ (published 2026-12-09)

## Notion

https://app.notion.com/p/431d732a925f81e183c2d4ba43f14f37

---

*Filed by Newsjack Radar on 10 December 2026. A parked idea is not a discarded idea; the record is the asset.*
