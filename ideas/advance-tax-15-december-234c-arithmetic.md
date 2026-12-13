# Section 234C — what missing the 15 December instalment costs in interest (companion to the 75% board, skmtools)

**Verdict given:** PARK · **Notion score:** 28/45 · **Revival score:** 5/10
**Tier:** T3 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 20 days

## Where it would live

**Companion, not a duplicate.** The existing card *The 15 December board — advance tax is 75% cumulative, not 30%* (35/45, SHIP NOW, [card](https://app.notion.com/p/42ed732a925f810aac70ea9e67e9b068)) covers the instalment percentage. This record covers only the 234C interest on a missed instalment. Build them as one page with two sections.

skmtools is the only host that fits, because the asset is pure arithmetic and skmtools is the portfolio's calculator surface. It fits badly: skmtools sells a business-visibility audit, not tax help, so the page would earn trust it cannot convert.

## What it is

Advance tax is paid in four instalments — 15 June, 15 September, 15 December and 15 March — and the third instalment, due 15 December 2026, is the one most small businesses miss because it lands in the middle of a quarter. Section 234C charges 1% per month on the shortfall against cumulative thresholds of 12%, 36% and 100%. The asset is a calculator that takes the user's own four inputs — estimated annual tax, paid so far, instalment date, date of payment — and prints the interest owed with the formula visible. Every input belongs to the user; nothing is pre-filled.

## How to build it

One page: four inputs, a formula block that prints the arithmetic, a worked example at three tax levels, and the statutory threshold table with the section reference. The whole thing is arithmetic in the browser — no server, no data leaving the page. 5 hours, of which 2 are checking the 234C thresholds against the Act text rather than against a blog.

**Effort:** about 5 hours.

## How it makes money

None directly. skmtools has no tax money page and the site's brand is business visibility. The realistic route is a soft cross-sell to the visibility audit, which is a weak fit for a person worried about tax interest — that mismatch is the whole reason this is parked.

## Pros

- The query is dated and repeats four times a year, so one page works every quarter without maintenance
- The arithmetic is verifiable from the statute, so the risk of being wrong is low and the risk of being quoted is decent
- Nobody builds it well — the pages that rank are coaching-site listicles with no calculator
- It ships as a free browser tool, which is exactly the shape skmtools already runs

## Cons

- No tax money page anywhere in the portfolio, so the traffic has nowhere to go
- Tax content edges into advice, and the brand-safety list flags money advice as a sensitive niche
- The audience is a person with a problem, not a person buying a service — conversion is close to zero
- The 15 December date is 9 days out from this run; the first useful window is 15 March 2027

## The fix — what would make it worth building

Ship it as a small free tool inside a broader 'Indian small business paperwork' toolkit rather than as a tax page, and only once that toolkit has a host. Until then the honest version is a reference table of the four dates and the three thresholds, which is a one-hour build and needs no money page to be worth having.

## As a reusable asset

**Reusable as:** A four-row reference table — the four instalment dates, the cumulative percentage at each, and the section that applies — embedded in any page about December deadlines. As a tool it is a 234C interest calculator that prints its own arithmetic.

**Revisit after:** 2027-03-15

## Carried from the Notion card

- **Compact keywords:** advance tax 15 December; section 234C interest calculator; advance tax calculator India; missed advance tax instalment penalty; third instalment advance tax. Demand evidence: no first-party rows and no third-party volume figure obtained — none printed.
- **Data needed:** 1) The four instalment dates and the cumulative thresholds (12%, 36%, 100%) from the Income-tax Act text as published. 2) The 1% per month interest basis under section 234C. 3) Three worked examples at different annual tax levels, each computed and shown. MISSING: any measured search volume for the phrase — none obtained this run.
- **Risk line:** Tax arithmetic edges into advice. Publish the formula and the statutory threshold only, never 'you should pay X'. Every input is the user's own; no pre-filled income figures. Label output as an estimate and point to a chartered accountant for anything personal.
- **Source trend:** https://www.incometax.gov.in/ (2026-12-06)
- **Notion card:** https://app.notion.com/p/42ed732a925f81408986d0a4e3e95a7a


## Re-score — 13 December 2026

The 15 December instalment is two days out. Card refreshed to 26/45 and moved to PARK: the window closes on 15 December, so the next honest build slot is the 15 March 2027 instalment, and the existing 75% board card already carries the arithmetic. Revival held at 5, revisit 10 March 2027.


---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
