# Which Delhi pumps have the number-plate camera — the map that must not be built (petrolpumpsnearme)

**Verdict given:** WEAK · **Notion score:** 22/45 · **Revival score:** 0/10 — **kill**
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 180 days
**Notion card:** https://app.notion.com/p/430d732a925f816e88d2c7ec1058a7ee — Draft, assigned to Big Boss, created 8 December 2026

## Where it would live

petrolpumpsnearme, as a layer on the Delhi pump map. It is the only site in the network with the pump coordinates, which is exactly why the idea gets proposed — and exactly why it is dangerous.

## What it is

The proposal: mark the 500 ANPR-equipped pumps on the Delhi map, so a driver knows before the queue which forecourts will check the number plate. The Delhi government announced that fuel would be sold only to PUCC-valid vehicles year-round, with enforcement from 1 October 2026 across 500 pumps using Automatic Number Plate Recognition (The Indian Express, 28 September 2026).

The government published **the count, not the list**.

## How to build it

Not buildable as described. There is no published list of the 500 pumps. The only routes to one are calling 500 forecourts and taking their word, or inferring from user reports — and both produce a map of guesses presented as facts about named businesses.

## How it makes money

It does not, and the downside is not measured in traffic. A defamation complaint from a named pump is a real cost against a page that would earn nothing.

## Pros

- The search intent is real: drivers genuinely want to know before they queue
- The pump coordinates already exist in the repo, so the build looks almost free
- The dated rule gives it a clean hook

## Cons

- The 500-pump list is not public; every marker would be an inference
- Marking a named business as an enforcement point, or as having refused fuel, is an unverified allegation about that business — the brand-safety list forbids it outright
- A wrong marker is not a typo; it is a false claim about someone's livelihood
- The card's own risk line already said: never state that a named pump refused fuel
- Enforcement practice changes without notice, so the map would be stale and wrong rather than merely old

## The fix — what would make it worth building

None that keeps the per-pump claim. The only safe version is the aggregate: one sentence on the Delhi city page — "500 pumps in Delhi read the number plate" — carrying its date and its source. That sentence is already shipped inside the PUCC validity clock build and needs nothing further.

## reuse_as

One line in the Delhi pump page header, beside the map: the 500-pump ANPR fact with its date and source. Covered. Do not rebuild it as a page, a layer or a filter.

## revisit_after

**never.** Reason: the claim cannot be sourced without alleging misconduct by named businesses, and no passage of time makes an unsourced allegation safe. If an official list of ANPR-equipped pumps is ever published, this becomes a data question rather than a defamation question — but even then the honest build is a neutral "camera present" marker, not a refusal map, and that is a different card.

## Keywords

- anpr petrol pump delhi — no volume data obtained
- which petrol pumps check pucc — no volume data obtained
- pump refused fuel no pucc delhi — no volume data obtained, and this is precisely the intent that cannot be served safely

## Data needed

| Number | Source | Date |
|---|---|---|
| 500 ANPR-equipped pumps, enforcement from 1 Oct 2026 | Indian Express, Delhi winter pollution plan | 28 Sep 2026 |
| Fuel sold only to PUCC-valid vehicles, year-round | Indian Express, same report | 28 Sep 2026 |
| List of which 500 pumps | **not published** as of 8 Dec 2026 | — |

## Risk

**High and disqualifying.** Defamation exposure on every marker. The brand-safety list bans unverified allegations against named companies, and a pump-level enforcement map is that allegation in map form. Kill.

## Source trend

The Indian Express, 28 September 2026 (updated 29 September 2026) — Delhi's winter pollution plan, including the year-round PUCC requirement and the 500-pump ANPR drive. https://indianexpress.com/article/cities/delhi/delhi-winter-pollution-plan-construction-ban-wfh-parking-fee-10897500/
