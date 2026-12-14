# The monthly price ledger — re-reading eleven AI-visibility pricing pages as a tracker (skmtools)

**Verdict:** PARK · **Original score:** 36/45 · **Revival:** 8/10 · **Tier:** T4 · **Window:** 365 days
**Notion card:** https://app.notion.com/p/436d732a925f81b78384d565f49fd5cf
**Source trend:** https://www.producthunt.com/leaderboard/daily/2026/12/14

## Where it would live

skmtools, at `/ai-visibility-price-index/` — the same URL as the calculator built on 14 December 2026, as its second half. Not a second page: a dated change log appended under the ledger, one row per vendor per month, plus a "what moved this month" line at the top. A separate URL would split the authority the calculator earns and would rank against it.

## What it is

The calculator built on 14 December 2026 prices eleven published plans once, at one exchange rate, and says so in its eyebrow. A tracker is the same table re-read on the first working day of every month, with the delta shown: price moved, capacity moved, plan retired, plan added. The reason it is worth its own record is that this category demonstrably changes inside a single month — Profound retired its $99 and $399 self-serve plans in September 2026 and was quoting Enterprise only by 16 November 2026 (its own pricing page FAQ, read 14 December 2026); Ahrefs split Brand Radar into a separate prompt-tracking product at $50 a month for 2,500 checks (ahrefs.com/brand-radar, read 14 December 2026). Two structural moves in eight weeks, on four pages.

## How to build it

1) Freeze the 14 December 2026 snapshot as the baseline, in JSON, in the repo. 2) On the first working day of the month, re-read peec.ai/pricing, otterly.ai/pricing, rankscale.ai/pricing, athenahq.ai/pricing, scrunch.com/pricing, semrush.com/pricing/ai/ and ahrefs.com/brand-radar, and record price, capacity, unit and the read date. 3) Diff against the previous snapshot; write the changed rows to a `changes` array. 4) Render the log under the ledger with the changed cells highlighted and the delta in rupees. 5) Email the twelve-line digest to the list. Two hours a month after the first pass, and the first pass is the calculator's own dataset.

**Effort:** 4 hours to build the diff view and the email, then 2 hours a month, permanently.

## How it earns

The tracker is the email-capture layer the free calculator cannot be. Click path: ledger → "get the price re-read monthly" → email → the digest → back to the calculator → skmtools audit enquiry. It also earns links in a way a static table cannot: a price-change post is a news item, so the same URL gets re-cited each time a vendor moves.

## Pros

- The data is already collected once, and re-reading seven pages is a two-hour job with a hard end.
- A dated price change is a citation magnet: "Peec moved Starter from $95 to $X in March" is a sentence a journalist can use and nobody else has logged.
- It fixes the calculator's one weakness — that it is only true on its read date — without building a second page.
- The email list it produces is the audience for every other skmtools tool.

## Cons

- It is a permanent maintenance debt: miss two months and the page is worse than a static snapshot, because it implies currency it does not have.
- Vendors change page structure without notice, so the re-read is not automatable without a scraper the owner has ruled out for this cluster.
- The audience that pays for AI-visibility tools is small in India; the list may be thin for a year.
- No revenue of its own — it is a capture mechanism, not a money page.

## The fix

Do not build the tracker until the calculator has one month of traffic. If the page cannot earn 200 sessions in its first month, a monthly re-read is 24 hours a year spent on an audience that is not there. Set the trigger explicitly: build the diff view on 2027-01-15 if the page clears 200 sessions in December–January, otherwise fold the re-read into the annual refresh and drop the email idea.

## Reuse as

A free "price change alert" list — one email a month, eleven rows, the delta in rupees — which is a lead magnet with a job rather than a newsletter. If it ever outgrows skmtools, the same mechanism works for any vendor category the portfolio prices (EV charging tariffs, gold loan rates), which is why it is worth keeping in the library rather than killing.

## Revisit after

2027-01-15

## Keywords

ai visibility tool pricing (no Search Console footprint on skmtools, checked 14 Dec 2026) | peec ai price increase (none obtained) | profound pricing change (none obtained) | ai visibility tool price comparison 2027 (none obtained) | is semrush ai toolkit worth it india (none obtained). No third-party volume figure obtained this run; do not quote a search volume.

## Data needed

The 14 December 2026 baseline dataset from builds/tools/ai-visibility-price-index/ (eleven plans, price, capacity, unit, engines, source URL, read date); a monthly re-read of the seven pricing pages; the USD/INR quote on each read date from fxfeed.io; a `changes` array per month with vendor, field, old value, new value, read date.

## Risk

Low. Naming competitors with a link to their own published price and the read date is fine; a claim that a vendor "quietly raised prices" is not. Report the number and the date, never the motive. No disparagement, and no claim about accuracy.
