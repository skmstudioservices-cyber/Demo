# The 50 basis points that only apply after 60 — a senior-only deposit table

**Verdict:** PARK · **Original score:** 34/45 · **Revival:** 6/10 · **Tier:** T3 · **Type:** Portfolio asset · **Effort:** 4h · **Window when live:** 365 days

**Where it would live:** skmtools, first as a tab inside the SBI 777-day calculator, later as its own page if the query set proves out. The audience is real and underserved; the timing is wrong by one build.

## What it is

A deposit table that is senior-first rather than senior-as-a-footnote: general, senior (60+) and super-senior (80+) rates side by side across ten banks, each with the effective date and the maturity on ₹5 lakh in every column.

The reason it is worth a page: the add-on is not one number. SBI pays a flat 50 bps to senior citizens and a further 10 bps to super seniors under SBI Patrons, which takes Sapta Nidhi-777 from 6.75% to 7.25% to 7.35% (Economic Times, 15 December 2026). But SBI's headline 7.05% on five to ten years is not a card rate at all — it is 6.55% plus a 50 bps SBI We-care premium (CNBC-TV18, 15 December 2026). City Union Bank's add-on is 25 bps on some tenures and 50 on others, taking 444 days from 7.25% to 7.50% and 555 days from 7.35% to 7.60% (Economic Times, 15 December 2026). Ujjivan's is 50 bps flat, 8.20% to 8.70% (same source). A saver who reads one outlet's table will get one of those three answers and no way to tell which applies to them.

## How to build it

Four hours, most of it sourcing. The same compounding function as the calculator — M = P × (1 + r/400)^q × (1 + (r/100) × rem/365) — with three rate columns instead of one and a per-bank add-on column that shows the bps rather than assuming 50.

## How it earns

Weakly through the skmtools audit, which is a business service and not a natural next step for a retired saver. The better money paths are a printable one-page PDF (gated) or a placement in a retirement-finance newsletter.

## Pros

- Senior citizens hold a large share of Indian retail deposits, and the query set ("senior citizen FD rates") is served mostly by comparison portals that bury the rate in a dropdown
- The add-on arithmetic differs per bank and per tenure, which is a genuine information gap, not a rehash
- The calculator that shipped on 16 December already contains every rate, so the data cost is near zero

## Cons

- Building it in the same week as the calculator splits one query set across two pages — the exact duplicate-property problem the 30 November audit flagged between washroomsnearme and toiletsnearme
- skmtools returned 1 impression in 30 days for its own brand query (Search Console, 4 November – 2 December 2026), so it cannot carry a second deposit page yet
- The We-care premium makes SBI's senior table easy to overstate by 50 bps, which is a credibility risk on a page aimed at people who will act on it
- No affiliate path: no Indian bank pays a deposit referral at a scale worth chasing

## The fix

Do not build it as a separate page. Add a senior tab to the calculator that already exists, print the add-on per bank per tenure as its own column, and mark the We-care premium with the same dagger the calculator uses. If that tab earns impressions by the February 2027 MPC, it has earned a page.

## Reuse as

A printable one-page PDF — "what your bank pays you after 60, dated" — that a son or daughter can hand to a parent. That is the format this audience actually uses, and it is a lead magnet rather than a page.

## Why it is parked

The winner this run covers the same trend on the site with the better money path, and a second deposit page in the same week splits the outreach list and repeats a duplicate-property mistake the portfolio has already made once.

## Revival

**6/10** — the data is good, dated, and already in the shipped calculator. It revives when the calculator has measurable impressions and the senior tab is worth promoting to a page, or at the February 2027 MPC refresh if the senior query set is still unserved.

**Revisit after:** 2027-02-15

## Keywords

`senior citizen fd interest rates 2026` · `sbi senior citizen fd rate 7.25` · `super senior citizen fd extra 10 bps` · `best fd rate for senior citizens india` · `sbi we-care deposit scheme rate`. Demand evidence: no volume figure obtained this run. The demand argument is structural — the audience is the largest holder of retail deposits — not measured.

## Data needed

Ten banks' card pages with the senior and super-senior columns stated separately, per tenure slab, with effective dates. SBI: 6.75 / 7.25 / 7.35 on Sapta Nidhi-777, and 5–10 years at 6.05 / 7.05 (including We-care) / 7.15 (Economic Times and CNBC-TV18, 15 December 2026). City Union: 555 days 7.35 / 7.60 / 7.80 (Economic Times, 15 December 2026). Ujjivan: 3 years 1 day to 3 years 6 months, 8.20 / 8.70 (same source).

## Risk

Never imply a senior product is safe or best. Arithmetic and published rates only. The We-care premium must be labelled a scheme premium, not a card rate, or the table overstates SBI's senior rate by 50 bps — a factual error aimed at the audience least able to check it.

## Source trend

https://www.cnbctv18.com/personal-finance/sbi-hikes-fixed-deposit-interest-rates-dec-15-new-senior-citizens-general-public-20054700.htm (published 2026-12-15)

## Notion

https://app.notion.com/p/438d732a925f81b89270d9a0d3cfaef8

---

*Filed by Newsjack Radar on 16 December 2026. A parked idea is not a discarded idea; the record is the asset.*
