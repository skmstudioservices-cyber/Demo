# Who called 4 December right — the RBI repo-rate forecaster scoreboard

**Slug:** `repo-rate-forecaster-scoreboard`  
**Verdict given:** PARK · **Original score:** 39/45 · **Revival score:** 7/10  
**Tier:** T0 · **Window:** 5 days · **Status in pipeline:** Draft  
**Notion card:** https://app.notion.com/p/429d732a925f81d5bb18fc3c8bb11557

## Where it would live

NEW NICHE — no finance site in the portfolio. The adjacent money page is an EMI calculator, already owned by the RBI EMI Shock card

## What it is

One row per forecaster per meeting: house, published call (hold / +25 / +50 bps), date published, the actual decision, and a hit or miss. Two meetings of history (October and December 2026) is enough for a hit-rate column and a small leaderboard. The hook is that every house publishes a call and none of them publishes a public track record.

## How to build it

A single HTML page: a static table of calls with sources, a hit-rate column, and a countdown to the next MPC. The scoreboard has to be scored by hand once per meeting — the decision is a single number, so there is no scraper to write. Publish 30 minutes after the 10:00 IST announcement with the decision and the calls side by side, then leave it up as a two-meeting record.

**Effort:** 3 hours.

## How it earns

No money page of its own without a finance site. The realistic route is a lead magnet for an EMI or loan-eligibility calculator on skmtools, or the seed page for a new finance niche where the money page is a loan comparison.

## Pros

- Highest link-magnet shape in the pipeline: journalists quote hit rates, and every forecaster has an incentive to link to a page that scores them fairly
- Rebuildable every six weeks — six MPC meetings a year is a recurring publishing slot, not a one-off
- The data is six numbers and six dates; nothing to scrape, nothing to licence

## Cons

- Built before the decision it scores, the page has no verdict column and no story — it would ship empty at 00:31 IST on 4 December
- The window is 5 days and the value is concentrated in the first six hours after the announcement
- No portfolio site has standing to host a markets scoreboard, so the link equity lands on a domain that does not exist yet

## The fix

Build it after 10:00 IST on 4 December 2026, when the decision exists. The asset is the scoreboard, not the prediction — a page of calls with no result is a list of guesses.

## Reuse as

A reusable 'who called it right' scoreboard template for any scheduled binary outcome — MPC meetings, CPI prints, election results, exam cut-offs. The same table shape works for every one.

**Revisit after:** 2026-12-04

## Keywords

rbi repo rate decision 4 december 2026 · repo rate forecaster accuracy · who predicted the rbi decision · rbi mpc hit rate · repo rate prediction december 2026

## Data needed

Each house's published call with date (Kotak Neo 2 Dec 2026, ET 2 Dec 2026, SBI Research, Nomura); the actual decision at 10:00 IST 4 Dec 2026; the October 2026 meeting's calls and outcome for a second row. Going-in repo 5.50%; pre-decision consensus a majority +25 bps to 5.75%, a minority +50 bps to 6.00%.

## Risk

Medium. Every forecast stays attributed to the named house and dated; never present a house's call as fact or as the site's own view. Prediction-market odds are a third-party estimate and must be labelled with a timestamp. Do not editorialise on the RBI's decision.

## Source trend

https://economictimes.indiatimes.com/news/economy/policy/rbi-mpc-begins-repo-rate-review-as-growth-inflation-test-policy-stance/articleshow/136361034.cms

---

*Filed 4 December 2026 by Newsjack Radar. A parked idea is not a discarded one.*
