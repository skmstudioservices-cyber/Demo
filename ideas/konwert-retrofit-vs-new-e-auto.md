# Retrofit or replace — the CNG auto conversion calculator

- **Verdict:** PARK · **Original score:** 34/45 · **Revival:** 7/10
- **Tier:** T1 · **Window:** 60 days · **Revisit:** 2027-01-15
- **Site:** EVchargersnearme — /delhi/retrofit-vs-new/ as a sibling to the 2027 cut-off build
- **Notion:** https://app.notion.com/p/42bd732a925f819dbf6ad1131e34d246
- **Source trend:** https://www.thehindubusinessline.com/companies/petrol-diesel-cng-autos-can-now-be-converted-into-evs-with-180-km-range/article71765605.ece

## What it is

A three-way comparison for a driver who already owns a CNG auto: keep running it, retrofit it to electric, or buy a new e-auto. Konwert India launched the XJET180 retrofit on 1 December 2026 — 180 km claimed range, about an hour to charge, 90 minutes to fit, an estimated 70 paise a kilometre against Rs 2.70-4.50 for conventional fuels, and roughly half the price of a new e-auto (PTI via The Hindu BusinessLine). The calculator reuses the exact shell of builds/tools/delhi-cng-auto-cutoff and adds a third column.

## Where it would live

EVchargersnearme — /delhi/retrofit-vs-new/ as a sibling to the 2027 cut-off build

## How to build it

5 hours on the existing shell. The blocker is not code: it is that Konwert has not published a retrofit price, only 'about 50% less than a new electric auto with comparable range'. Until a rupee figure exists, the third column has to be derived and labelled as derived, which weakens the page.

## How it earns

Feeds the same Delhi charger page and dealer enquiry as the cut-off build, and it is the only path for the driver who cannot finance a new vehicle — the largest segment of the fleet.

## Pros

- Retrofit is the genuinely new option as of 1 December 2026 and no calculator covers it yet
- Reuses an already-built shell, so the marginal cost is a third column and a paragraph
- Answers the objection that kills the e-auto sale: 'I cannot afford a new vehicle'

## Cons

- No published retrofit price, so the headline comparison rests on a vendor's percentage rather than a rupee figure
- RTO approval status for retrofitted L5 autos is not established in the reporting — a calculator that ignores that is misleading
- Single vendor: the page would effectively be an advert for Konwert

## The fix

Wait for a published retrofit price or a second vendor, then build it as a three-column version of the cut-off calculator with an explicit 'RTO approval not confirmed' flag on the retrofit column.

## Reuse as

A three-way ownership comparison template — keep, convert, replace — for any vehicle or appliance with a retrofit market

## Keywords

cng auto to electric conversion cost · auto rickshaw retrofit kit price india · konwert xjet180 price · convert auto to electric delhi

## Data needed

Retrofit price per vehicle (Konwert or any competitor, published); RTO and homologation status for retrofitted L5 autos; battery warranty terms; the PTI figures of 1 Dec 2026 (180 km, 70 paise/km, ~50% of a new e-auto)

## Risk

Medium. All retrofit performance claims are the vendor's and must be attributed as such. Never imply RTO approval that has not been granted.
