# Is your car inside the quota? — the eligibility checker that cannot be built yet

**Verdict:** PARK · **Original score:** 36/45 · **Revival:** 7/10 · **Tier:** T0 · **Window:** 30 days
**Notion card:** https://app.notion.com/p/439d732a925f81839b92eb2720f1167b (spin-off from the price-clock card; no separate card created)
**Source trend:** https://www.autocarindia.com/industry/india-eu-fta-signed-car-import-duties-to-come-down-441604 (2026-12-16)

## Where it would live

`skmtools` — `/eu-fta-quota-checker/`, or as a second mode inside the price clock if the data ever arrives.

## What it is

The price clock answers "what does the duty cut do to the price". It does not answer the question that decides whether you get the cut at all: **is this model inside the annual quota, in this band, in this year?** Year one allows 1,00,000 cars split 34,000 / 33,000 / 33,000 across the three CIF bands. A checker would take a model, place it in a band and a year, and say how much of that band's allocation is plausibly left.

## How to build it

1) Get the per-model CIF value — the blocker, see below. 2) Get the in-quota allocations by band by year from Annex 2-A (published: 34,000 / 33,000 / 33,000 in year 1, rising to 59,300 / 57,700 / 43,000 by year 10). 3) Get any published import volumes by brand for the previous year. 4) Compute band utilisation = imported units / band quota, and print it as a bar. 5) State plainly that allocation is administrative and not first-come-first-served, because nobody outside the DGFT knows how it will be run.

**Effort:** 14 hours, of which 10 is data collection.

## How it earns

It is the highest-intent page of the family — somebody checking whether their car qualifies is about to spend money. That routes to the skmtools audit for dealers and to a future dealer-facing report. But it earns nothing until the numbers exist.

## Pros

- Highest purchase intent in the whole EU-FTA cluster: "will the GLC be inside the quota" is a buying question, not a reading question.
- The band allocations are published and clean, so half the table already exists.
- It compounds: the same checker works every year of the ten-year phase-in.

## Cons

- Per-model CIF values are not public. Nothing in the schedule or the press coverage gives a model's cost, insurance and freight value, and guessing one would put a fabricated number at the centre of the tool.
- Quota administration is not settled — allocation method, licence process and carry-forward rules are not in the published text.
- Data availability 1/5 today, which is the whole reason this is parked rather than built.

## The fix

Build it in two stages. Stage one, now: a static band-allocation table inside the price clock, no per-model claim. Stage two, when the DGFT notification on TRQ administration is published (watch for it before entry into force): add the band-utilisation bar and a model lookup seeded only with CIF values the owner can source.

## Reuse

**reuse_as:** A reference table rather than a tool — "how the 1,00,000-car quota is split, by band and by year" — which is linkable on its own and needs no per-model data.

**revisit_after:** 2027-04-15

## Keywords

eu fta car quota india | how many cars can india import from eu | eu fta car quota 1 lakh | will my car be in the eu fta quota. No volume figure obtained this run; no keyword tool returned data. Demand evidence is a rank, not a count (Google Trends India, 16–17 Dec 2026).

## Data needed

Band allocations by year: 34,000 / 33,000 / 33,000 in year 1, rising to 59,300 / 57,700 / 43,000 by year 10, total 1,00,000 → 1,60,000 (Annex 2-A TRQ Cars, 11 Sep 2026; Autocar India, 16 Dec 2026). Out-of-quota rates 102.5% → 35% by year 10 (Annex 2-A). **Missing:** per-model CIF values; TRQ administration rules; any published import volumes by brand. The EU Council's 2,50,000 figure (9 Dec 2026) conflicts with the schedule and must be attributed, not resolved.

## Risk

The highest-risk number in the family: telling a reader their car is "inside the quota" is close to advice on a purchase. Any per-model figure must be sourced or labelled an estimate. The quota figure itself is contested — print both and say which is which.

## Revival score

**7/10** — the best buying question in the cluster, blocked on a number rather than on a decision. It revives the moment a per-model CIF source or the TRQ administration notification appears, and it becomes a reference table in the meantime.
