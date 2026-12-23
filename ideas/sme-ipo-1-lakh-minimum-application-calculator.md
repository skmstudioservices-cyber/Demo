# The ₹1 lakh SME IPO floor — the minimum-application calculator, and the lot arithmetic nobody prints on the application form

**Verdict:** PARK · **Notion score:** 38/45 · **Revival:** 5/10 · **Tier:** T1 · **Window:** 30 days
**Notion card:** https://app.notion.com/p/43cd732a925f810c8008d709ab865461
**Source trend:** the pipeline card (id `43cd732a-925f-810c-8008-d709ab865461`). **The card did not resolve on fetch on 24 December 2026, so the primary news link was not re-read this run and must be pulled from the card before any build.**

## Why it was parked

A good calculator with no host and an unverified floor.

The sibling record `sebi-sme-ipo-eligibility-checker-2027` (revival 6) covers *who may apply*. This one covers *how much the smallest application costs once the lot size is applied*. They should ship together or not at all — which is the reason this is parked rather than built alone. The blocker is identical in both cases: no markets surface in the portfolio, and the ₹1 lakh figure has to be verified against the current SEBI SME circular before either page prints it.

## Where it would live

`skmtools`. There is no markets surface, and skmtools is the only place a money calculator could live without inventing a finance brand.

## What it is

Two inputs — the issue's price band top and its lot size. Outputs: the minimum application amount, the number of lots for a target spend, the all-in cost with the SEBI turnover-based fee and the exchange transaction charge, and a one-line verdict on whether the minimum application clears the ₹1 lakh floor. Plus a table of recent SME issues with their actual lot sizes so the reader can sanity-check the input.

## How to build it

1. Hand-collect the last twenty SME issues (price band, lot size, issue size) from the NSE Emerge and BSE SME listing pages.
2. Verify the ₹1 lakh minimum against the current SEBI circular.
3. Render a two-input calculator and a twenty-row reference table.

The table is the hard part. The calculator is an afternoon.

**Effort: 9 hours.**

## How it earns

Nothing directly — there is no affiliate path on an SME IPO calculator that does not damage trust. The value is the email list and the skmtools audit enquiry, plus a possible sponsor slot for a broker comparison, which needs a disclosure line.

## Pros

- Purchase intent is unusually high for a free tool: someone asking "how much do I need to apply for an SME IPO" is minutes from a decision.
- The lot arithmetic is genuinely opaque on the application form.
- A twenty-row reference table is a linkable asset on its own.

## Cons

- No markets surface, so the page has no home.
- The ₹1 lakh floor has to be verified against a circular that changes, and a stale figure on a money page is worse than no page.
- SME lot sizes change per issue, so the table needs refreshing every few weeks — a maintenance cost the portfolio has no process for.
- Overlaps the existing eligibility record.

## The fix

Ship it as **one page with the eligibility checker**, not two: "can you apply, and what will it cost" is one question. Verify the floor against the live SEBI circular and print the verification date next to it. Only build if a markets surface is acquired, or if skmtools commits to a dated refresh cadence.

## Reuse as

A twenty-row reference table of recent SME issues — price band, lot size, minimum application — which gets linked from a forum answer even when nobody uses the calculator. The calculator is the hook; the table is the asset.

## Revisit after

**2027-06-30.**

## Keywords

`sme ipo minimum application amount` · `sme ipo lot size calculator` · `how much to invest in sme ipo` · `sme ipo 1 lakh minimum` · `sme ipo allotment lot calculation`

No third-party volume estimate was obtained for this record. Do not quote one.

## Data needed

Current SEBI circular fixing the SME IPO minimum application; NSE Emerge and BSE SME listing pages for the last twenty issues (price band, lot size, issue size, listing date); exchange transaction charge schedule. Every figure needs a fetch date.

## Risk

Money content. Never present the output as investment advice, never imply an allotment probability, and print the circular's date beside the floor. A stale minimum-application figure on a money page is a real harm, not a cosmetic one.
