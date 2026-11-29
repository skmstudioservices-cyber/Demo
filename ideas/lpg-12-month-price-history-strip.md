# The 12-month strip — a per-city LPG price history the card asked for and no free archive supports

**Verdict given:** PARK (data blocker, not an idea problem) · **Original score:** not separately scored — this is the history panel from the 38/45 LPG board card · **Revival:** 6/10
**Tier:** T3 · **Window:** 365 days · **Type:** New niche · **Notion:** https://app.notion.com/p/427d732a925f81a7b548ee65d86ef6c2 (no separate card — recorded here because the built page ships without it)

## Where it would live

Inside `/lpg-cylinder-cost-calculator/` on the gas-agency property, as a fourth panel under the city board: a 12-point sparkline per city, one line for domestic and one for commercial.

## What it is

Twelve monthly dots per city, so a reader can see that the domestic price is flat while the commercial price climbs. The built page shows the *fact* of the freeze (176 days, last moved 7 June 2026) but not the *shape* of it. The strip is the shape.

## How to build it

1. Build a monthly archive table first: `city, month, domestic_rate, commercial_rate, source_url, source_date`. One row per city per month.
2. Only then draw anything. An SVG polyline per city, no library, 120×40px, in the navy token.
3. Every point links to the article that reported it. A history chart without per-point citations is a rumour.

## Effort

10 hours, of which 8 is archive building and 2 is the chart. The chart is the easy part and the archive is the whole job.

## How it earns

It is the retention mechanism, not a separate money page. A reader who can see twelve months of history comes back on the 1st. That habit is what makes the monthly refresh worth doing, and the monthly refresh is what keeps the page ranking.

## Pros

- Turns a price page into a habit page, which is the difference between one spike and twelve.
- Twelve points is enough to see a trend and few enough to keep honest.
- The domestic-flat vs commercial-rising shape is genuinely striking once drawn.

## Cons

- No free archive of monthly city-wise LPG prices exists. Every outlet overwrites its own page each month.
- Reconstructing it means either a paid data source or scraping from now forward.
- A history chart built from memory or interpolation would be a fabrication, and this page's entire value is that it does not fabricate.

## The fix

Start capturing now, publish nothing until there are six real points. Add one row per city per month to a JSON file on the 1st — a 15-minute cron — and ship the strip in June 2027 with six sourced points and a note saying the archive began in December 2026. A six-point chart with a stated start date beats a twelve-point chart that was reconstructed.

## Keywords

lpg price history · lpg cylinder price last 6 months · gas cylinder price increase history · lpg price trend 2026. Demand evidence: none from a named source — no volume figure available, so none is printed.

## Data needed

One row per city per month: domestic rate, commercial rate, source URL, source date. Seedable points currently verified: 7 June 2026 (last domestic revision, Moneycontrol Hindi 29 Nov 2026); 1 Nov 2026 (19 kg +₹10 to ₹2,820 Delhi, Emitrawala 1 Nov 2026); 29 Nov 2026 (full 11-city table, Jagran Josh). That is three points, not twelve. MISSING: nine months of city-wise history.

## Risk

Low legal risk, high integrity risk. Never interpolate a missing month. A gap in the line, labelled "no source", is more credible than a smooth curve.

## Reuse as

A monthly price-archive pattern for any recurring published rate — MSP, bank charges, exam fees, metro fares. The `city, month, rate, source_url, source_date` schema is the reusable part.

## Revisit after

2027-06-01 — once six months of capture exist, ship the strip. If capture was never started, kill it and say so.
