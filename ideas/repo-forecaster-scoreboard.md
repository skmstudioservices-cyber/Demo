# Who called 4 December right — the repo-rate forecaster scoreboard

**Verdict given:** PARK · **Notion score:** 28/45 · **Revival score:** 6/10
**Tier:** T2 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 3 days

## Where it would live

No portfolio site can host it. The network has no markets property, and the nearest money page — an EMI calculator — is already owned by the RBI EMI Shock card.

## What it is

Four MPC decisions a year, six forecasters tracked (SBI Research, Nomura, and four more that publish a dated call), one table that records what each house said before the decision and what the RBI actually did. For 4 December 2026 the split is already live: SBI Research moved to a 50 bps hike from 25 (Moneycontrol, 29 Nov 2026); Nomura put 60% probability on 50 bps (Economic Times, 1 Dec 2026); Polymarket priced 25 bps at 78% and 50+ bps at 21% as at 03:34 UTC on 1 December 2026, on $51.7K of volume. The asset is the running accuracy record, not the next prediction.

## How to build it

Six hours for the first version: a static table, one row per house per meeting, and a scored accuracy column. The recurring cost is the real work — someone has to log each call before the decision, four times a year, and that is a calendar job, not a build job.

**Effort:** about 6 hours.

## How it makes money

A finance audience with a forecast-reading habit is a good affiliate audience for a brokerage account and a deposit product. Neither offer exists in the network today, so the first money page would have to be built alongside the site.

## Pros

- Every forecaster publishes a dated, citable number, so the table needs no scraping and no estimate
- Accuracy records compound: the page gets more valuable with every meeting, unlike a one-decision explainer
- Nobody in the Indian personal-finance press keeps a public scoreboard, so the link magnet is real
- It is a T3 recurring asset — four refreshes a year, forever

## Cons

- There is no finance site in the portfolio, so this is a new domain, not a page
- The 4 December window is three days — far too short to launch a domain and earn a citation
- Forecasters publish at different cadences, so the 'call' you log is sometimes a range, not a number
- Calling out a named house's misses invites a correction request; the tone has to stay flat

## The fix — what would make it worth building

Build it as the recurring quarterly asset, not the one-off. Launch after the 4 December decision with four backfilled meetings, then log each call before the February, April and June meetings. The three-day window stops mattering once the table has history.

## As a reusable asset

A single 'forecast accuracy' widget that any finance page can embed — the smallest version is a four-row table of the last four meetings showing each house's call and the outcome.

## Revisit

5 February 2027 — the next MPC decision, when the scoreboard would have a fifth meeting to log.

## Detail

- **Keywords:** rbi repo rate prediction december 2026 | will rbi hike 50 bps | rbi policy 4 december expectation | sbi research repo rate | nomura rbi forecast — no volume figure sourced this run
- **Data needed:** Each house's published call with its date (SBI Research 50 bps, Moneycontrol 29 Nov 2026; Nomura 50 bps at 60%, ET 1 Dec 2026); market-implied odds from Polymarket with a timestamp, labelled a third-party estimate; the RBI's own decision record for the four prior meetings (5 Jun 2025, 5 Dec 2025, 7 Oct 2026 and 4 Dec 2026).
- **Risk:** Attribute every call to the named house and date it. Never present a house's forecast as fact or as the site's view. Prediction-market odds are a third-party estimate and must carry the timestamp and the source, or they become a fabricated probability.
- **Source trend:** https://www.moneycontrol.com/banking/rbi-may-go-for-50-bps-rate-hike-in-december-says-sbi-research-article-14091259.html
- **Notion card:** https://app.notion.com/p/429d732a925f81d5bb18fc3c8bb11557

## Revisit after

2027-02-05 — Revival 6. The idea is strong and recurring, and the only thing stopping it is that the network has no finance domain. If the owner ever launches one, this is the first page it should carry, because the table compounds while an EMI calculator does not.
