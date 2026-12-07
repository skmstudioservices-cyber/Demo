# IPL 2027 auction squad-gap analyser — 1,220 names, 66 slots, and no cricket site to hold it

**Verdict:** PARK (scored BUILD NEXT at 38/45 on the card; parked this run)
**Revival score:** 5/10 — the data is excellent and the date is fixed, but the forced-connection test fails: the portfolio has no cricket surface, and Cricinfo will own the query whatever we build.
**Tier:** T2 (auction 16 December 2026, 11:00 IST, ITC Grand Goa)
**Type:** New niche
**Window:** 9 days from 7 December; dies when the auction gavel falls.

## Where it would live

Nowhere in the portfolio. There is no cricket, sports or fantasy property: the near-me cluster answers place questions, digipincode answers paperwork, examstatus answers exam status, skmtools answers website visibility, the live-data cluster answers AQI and earthquakes. The cheapest entry the card proposed — a standalone page on the asiangamesmedaltally2026 stack — is a dead property (the Asian Games finished 4 October 2026), so it has no audience to inherit.

## What it is

A squad-gap analyser: for each of the ten franchises, how many slots remain, how much purse is left per slot, how many overseas slots are unfilled, and which role the retained XI is short of — set against the 1,220-name auction register and the 29 players at a ₹2 crore base price. The output is one table: *franchise · slots · purse per slot · overseas left · the role gap · the names that fit it.*

## How to build it

1. Auction Register (25 November 2026): 1,220 names, 939 Indian, 281 overseas from 17 countries; 184 capped, 994 uncapped, 42 Associate.
2. Retention table: 184 players retained across 10 franchises, leaving 66 slots, 25 of them overseas.
3. Purse table: ₹1,002.05 crore spent, ₹297.95 crore available — LSG highest at ₹47.45 crore (18 retained), GT lowest at ₹8.75 crore (22 retained, 3 slots).
4. Base-price list: 29 names at ₹2 crore.
5. Compute purse-per-slot and a role-gap score per franchise; join to the register by role and nationality.
6. One page, one table, sortable. 6–8 hours including verification.

## How it earns

Display only, plus fantasy-platform affiliate. No product, no lead form, no service. On a domain with no cricket authority the realistic outcome is page four behind Cricinfo, the IPL's own site, and every newspaper's live blog.

## Pros

- The numbers are public, granular and unusually clean: purses, slot counts, base prices, nationality splits.
- The date is fixed and sourced (IPL media advisory, 18 November 2026; Auction List confirmed for 4 December).
- Purse-per-slot is a genuinely new cut — no outlet leads with it.

## Cons

- Angle fit 1/5: no cricket site, and no plausible one this week.
- The auction is nine days away; a new domain cannot rank in nine days even with a perfect page.
- Cricket is the most competitive Indian search vertical there is.
- The card's own risk line says "expect to lose to Cricinfo".

## The fix

Not a page — a **paid data table for a cricket-adjacent buyer**: sell or licence the squad-gap table to a fantasy platform, a cricket newsletter or a sports desk as a one-off dataset. The table has value; the traffic does not. Alternatively, hold the component and attach it to a cricket property if one is ever acquired — the analyser is reusable for every auction, every year.

## reuse_as

A "purse per slot" reference table generator: give it a retention list and a purse, and it returns slots, purse per slot, overseas left and a role gap. Reusable for IPL, WPL, SA20, ILT20 and the next mega auction, and small enough to be a free tool rather than a page.

## Revisit after

**2027-11-15** — the next IPL auction cycle, by which time either a cricket property exists or the idea should be killed outright.

## Keywords

`ipl 2027 auction date` · `ipl auction purse remaining` · `ipl 2027 retained players list` · `which players will be auctioned ipl 2027` · `ipl auction live update`
Demand evidence: none measured. No Search Console property in the portfolio serves cricket queries, and no keyword tool was run this session. No volume figure is claimed.

## Data needed

Auction Register (iplt20.com, 25 November 2026) · retention lists per franchise (iplt20.com) · purse and spend per franchise (iplt20.com, 25 November 2026) · base-price tiers (iplt20.com) · the final Auction List and player sets (iplt20.com, 4 December 2026). Columns: franchise, retained count, slots left, overseas slots left, purse left, purse per slot, role gap, candidate names.

## Risk

Medium. No named-person allegation, so brand safety is clean. The real risks are (a) publishing a purse figure without attributing it to IPL/BCCI or the named outlet, and (b) any betting or odds framing, which is off-limits.

## Source trend

<https://www.iplt20.com/news/article/tata-ipl-2027-player-auction-list-announced> — 18 November 2026 advisory; register published 25 November 2026.

## Notion

<https://app.notion.com/p/423d732a925f812e9810ebe229bc7036>
