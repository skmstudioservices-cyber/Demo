# Which Delhi department is slowest — the disposal league table

**Verdict:** WEAK · **Original score:** 22/45 · **Revival:** 4/10
**Tier:** T4 · **Window:** 365 days · **Type:** Portfolio asset
**Notion card:** https://app.notion.com/p/437d732a925f81099e65d2d72d4e9581
**Source trend:** [Delhi government sets 1–82 day deadlines for 99 public services, ₹5,000 penalty — Hindustan Times, 14 Dec 2026](https://www.hindustantimes.com/cities/delhi-news/delhi-government-sets-1-82-day-deadlines-for-99-public-services-5-000-penalty-for-delays-101797243667681.html)

## Where it would live

`bharatlive` as a tracker, or `rationcardofficernearme` as a monthly Delhi page. Not a guide — a running table.

## What it is

A monthly league table across the 11 departments: applications received, decided inside the notified limit, appeals auto-lodged under section 7, appeals decided inside 30 days under section 7(7), penalties levied under section 8. The departments ranked by the share decided inside their own limit.

## How to build it

1. RTI to the Department of Information Technology and to each of the 11 departments, monthly, asking for the five counts above.
2. A Workers + D1 table with one row per department per month, and a page that ranks on the latest month.
3. A stated method block: what counts as "decided", how partial decisions are treated, what happens when a return is missing.

**Effort:** 14 hours for the build; the real cost is the RTI cycle, 30 to 90 days for the first return.

## How it earns

- Links: a monthly league table of government departments is the single most linkable shape in Indian civic data. Every state-level reporter wants it and nobody has it.
- Traffic: "which department is slowest" is a query shape with an obvious answer-shaped result.
- Franchise: once the series runs 12 months it is a citation in academic and policy work.

## Pros

- Enormous link potential if the data is real.
- Recurring (monthly), so it compounds.
- Nobody else is asking for these returns yet.

## Cons

- **No data exists.** The Act was notified on 14 December 2026, so the first month of appeals cannot exist before mid-January 2027.
- Built today it would be a table of zeros or of invented numbers, and the second is a brand-safety failure.
- Naming a department as slowest without a full series is a defamation exposure.
- RTI compliance is unreliable; a table with four of eleven departments is worse than no table.

## The fix

Six months of RTI returns first, build second. File the first RTI now so the clock is running, and do not publish a ranking until at least eight of eleven departments have returned for three consecutive months.

## Reuse as

A tracker (a page holding a running number), not a guide. If the RTI returns never arrive, it becomes a "how to file an RTI for service-delivery data" checklist, which is a smaller but honest asset.

## Keywords

`delhi department service delay data` · `delhi right to service appeals filed` · `delhi government service disposal rate` · `which delhi department is slowest`

## Data needed

Five counts per department per month, from the departments themselves. None published as of 15 December 2026.

## Risk

High. Publishing a ranking on thin or partial data is both a defamation risk and a brand-safety problem under the "unverified allegations" rule. The method block is not optional.

## Revisit after

**30 June 2027**, by which time three months of returns should exist if the RTIs were filed in January.

**Revival reason (4):** the shape is the best link magnet in this whole cluster and the data does not exist yet. Four because the blocker is a third party's RTI compliance, which the portfolio cannot control.
