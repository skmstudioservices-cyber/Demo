# Silver rate today — the round-trip board

**Verdict given:** WEAK · **Notion score:** 27/45 · **Revival score:** 5/10
**Tier:** T1 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 30 days

## Where it would live

NEW NICHE — the gold property that `gold-rate-today` argues for, as a second tab rather than a second site. No portfolio site owns a commodity price surface, and a silver-only property would split the audience that the gold page already has.

## What it is

The same two-sided pricing that works for gold — metal, making, GST, and what the buyback pays — applied to 999 silver, priced per kilogram. Silver has a published demand rank ("Silver rate today" was No.6 in Google's overall India list for 2026) and a genuinely different buyer: coins and small bars, not bridal sets.

## How to build it

Daily per-kg captures from three publishers, then the same calculator shape as the gold build with a per-gram rate derived from the per-kg figure. The arithmetic is not the problem; the inputs are.

**Effort:** about 6 hours — 2 for the capture, 4 for the page.

## How it makes money

Display revenue on a rate page, and coin/bar affiliate at the low end. Weaker than gold: silver's ticket size is a tenth of a chain's, so affiliate payouts are correspondingly thin.

## Pros

- Demand is proven by a published No.6 rank, not inferred
- The calculator and the design already exist — this is a second data column, not a second build
- Silver coins and bars are a genuinely different buyer, so the page does not cannibalise the gold page
- Per-kg to per-gram conversion is one line of arithmetic and cannot go stale

## Cons

- **The blocker is the fee schedule.** Gold has a BIS fee fixed by regulation and a common making-charge convention. Silver has neither: making is quoted per gram, flat, or not at all, and most jewellers publish no silver buyback terms. Any percentage this page used would be an assumption wearing a citation's clothes.
- Silver's per-gram price is small enough that the round-trip loss in rupees looks trivial, which undercuts the whole "the money does not come back" argument that makes the gold page work
- Publisher captures for silver are less consistent than for gold, and the per-kg figures move in steps
- A 30-day window on a rate tool is wrong; the trend is 30 days but the tool is permanent, and the two should not be confused in the due date

## The fix — what would make it worth building

Do not build it as a page. Ship silver as a **second column on `gold-rate-today`** once three publishers' daily per-kg captures are flowing into the same table, and publish a silver round-trip figure only when a named jeweller's silver buyback policy can be quoted with a date. Until then, silver is a number to display, not a loss to compute.

## As a reusable asset

What this becomes instead of a page: a per-kg to per-gram rate converter strip for any precious metal quoted in bulk — silver, platinum, palladium — that sits under a gold rate board.

**Reusable as:** A bulk-unit-to-gram converter strip for precious-metal rate boards.

**Revisit after:** 2027-03-01, and only if a citable silver buyback policy has been published by then.

## Revival score

**5/10** — the demand is real and the build is cheap, but the arithmetic that gives the gold page its point does not survive the move to silver: no regulated fee, no common making-charge convention, no published buyback terms. The honest version of this idea is a column, not a page, and a column does not need its own record to ship.

## Carried from the Notion card

- **Compact keywords:** silver rate today; silver rate today in [city]; silver price per kg; silver coin price today; chandi ka bhav. Demand evidence: "Silver rate today" is No.6 in Google's overall India list for 2026 (Year in Search 2026, published 9 December 2026) — a published rank, not a volume.
- **Money page:** New niche. AdSense only; silver affiliate is weaker than gold.
- **Data needed:** daily 999 silver per kg by city from three publishers with timestamps; silver making-charge and buyback practice, which is thin and inconsistent and is the reason this is WEAK.
- **Risk:** commodity price sensitivity with a thinner source base than gold. Never present an assumed silver buyback percentage as a published term.
- **Notion:** https://app.notion.com/p/432d732a925f817dbba8d6278c35a44c
- **Source trend:** https://blog.google/intl/en-in/products/indias-year-in-search-2026-moments-looks-and-memes-that-trended-this-year/ (9 December 2026)
