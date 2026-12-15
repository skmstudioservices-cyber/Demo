# A national property-transaction-cost site — stamp duty, circle rate and registry fee, state by state

**Verdict:** PARK · **Original score:** 34/45 · **Revival:** 6/10 · **Tier:** T4 · **Window:** 365 days
**Notion card:** https://app.notion.com/p/437d732a925f8155aa8fc9c646f96c21
**Source trend:** https://www.cnbctv18.com/real-estate/delhi-circle-rate-changed-residential-agricultural-land-rates-rekha-gupta-20055008.htm (2026-12-15)

## Where it would live

No site in the portfolio. skmtools can host one Delhi calculator, but nothing in the portfolio is a property surface — this needs a domain of its own.

## What it is

Every Indian state publishes stamp duty slabs by buyer gender and jurisdiction, a registration fee, and a circle rate table that changes without notice — and no site owns 'what will registering this property cost me' as a computed answer for all of them. Delhi's 12-year gap between revisions (2014 to 2026) shows how badly the tables rot. The asset is a calculator per state, backed by a dated rate table, with the notification date shown on every page. Name candidates: registrycost.in (first choice — it names the outcome, not the concept), stampdutyindia.in (query-matching, weakest for expansion), circrate.in (shortest, but ambiguous to a first-time buyer). Check availability at a registrar; none is claimed available.

## How to build it

8 days for the cheapest first version — Delhi, Maharashtra and Karnataka calculators from published government rate tables only. 25-40 days for ten states done properly, plus a standing maintenance routine for rate notifications.

**Effort:** 64 hours.

## How it earns

Per-state lead generation to property lawyers and loan agents (the highest-value buyer on this query set), a paid rate-table API for builders and brokers, and display on the long tail of district pages. Click path: calculator → what this costs → get a title-check quote in this city → lead form.

## Pros

- Purchase intent at the exact moment of a large transaction — the best intent in the whole sweep
- Government rate tables are public and free; the moat is maintenance and coverage, not data purchase
- Delhi's revision gives a dated launch story, and every state revision re-supplies it
- Lead values in property are an order of magnitude above near-me categories

## Cons

- A new domain, a new maintenance routine, and nobody currently owns either
- A wrong rate is a wrong bill — the liability is real and the review burden is permanent
- State tables are published as PDFs and images, so extraction is manual and slow
- skmtools can carry the Delhi page for a fraction of the cost, which weakens the case for the domain

## The fix

Start with the Delhi calculator on skmtools and see whether it earns a single link. If it does, buy the domain and add Maharashtra and Karnataka. Do not buy a domain before the first page has proved the query.

## Reuse

**reuse_as:** A single free tool — 'what will registration cost me' — with a state selector. That is the whole site's first version, and it can live on skmtools while it is one page.

**revisit_after:** 2027-04-01

**Revival reason:** 6 because the intent and the money are the best in the sweep, but it is a domain, a maintenance routine and a liability, not a page. The Delhi card on skmtools is the cheap test of the same demand.

## Keywords

stamp duty calculator india; circle rate by state 2026; property registration charges calculator; female buyer stamp duty concession delhi; gift deed stamp duty maharashtra

## Data needed

Per state: stamp duty slabs by buyer gender and jurisdiction, registration fee, transfer duty, cess and surcharge, and the current circle rate table with its notification date. Seed from the Delhi Revenue Department property registration page (updated 15 Oct 2026); use ClauseAudit's state comparison (18 Oct 2026) as a cross-check only. Every rate re-read from the state's own page and dated.

## Risk

Money advice territory at scale. Never value a specific property, never place a colony in a category without the state's own list, never carry a rate over from memory.
