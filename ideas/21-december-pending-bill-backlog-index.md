# Twenty-nine Bills and counting — the pending-Bill backlog index (bharatlive)

**Verdict:** WEAK · **Original score:** 27/45 · **Revival:** 2/10 · **Tier:** T4 · **Window:** 30 days
**Notion card:** https://app.notion.com/p/43dd732a925f81339e34e39f2d66092f
**Source trend:** https://prsindia.org/sessiontrack/winter-session-2026/session-alert (2026-12-17)

## Where it would live

bharatlive, and only as a table inside the session board - not as a page of its own.

## What it is

One row per pending Bill: short title, House, date introduced, last action, days pending. Sorted by days pending. The count at the top is the running number.

## How to build it

1) Scrape PRS's pending-Bill tracker and both Houses' status pages. 2) Normalise Bill names, which differ across the three sources. 3) Compute days pending from the introduction date. 4) Re-run weekly. 3 hours to build, an hour a week forever.

**Effort:** 3 hours.

## How it earns

None. No purchase intent, no affiliate path, no lead-gen fit.

## Pros

A running number that changes, which is the definition of a tracker. Cheap to build and the source is reliable.

## Cons

A derivative of the single most-cited source in Indian legislative data. Being second to PRS on PRS's own content is the worst position available, and the weekly refresh is a permanent cost for no revenue.

## The fix

Do not build it as a page. Put the 'oldest pending' column inside the session board, where it explains why 29 Bills were waiting before this session opened, and credit PRS in the same line.

## If it ships as a tool

A four-line strip inside the winter session board: 29 pending, oldest pending since [date], 1 listed for passage, 6 listed for introduction. That is the whole value of the idea, and it takes ten minutes.

## Revisit

2027-06-01

## Keywords

pending bills parliament 2026 | oldest pending bill india | bills pending rajya sabha list. Demand evidence: none measured; PRS already ranks on all three.

## Data needed

PRS pending-Bill tracker; Lok Sabha and Rajya Sabha status pages, one row per Bill with introduction date and last action.

## Risk

Low. The failure mode is staleness, not a wrong claim.

## Revival score

**2/10** — 2 - PRS already publishes this list, better and updated daily, and a journalist will cite PRS rather than a derivative of PRS. There is no purchase intent in the query set and no portfolio site earns from it. It stays above zero only because the ranking PRS does not publish (oldest pending, by days waited) is a chart worth having inside a session board, not a page.
