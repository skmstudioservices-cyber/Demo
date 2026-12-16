# The zero-tariff, higher-cost shipment — a CBAM surcharge board for steel and aluminium (WEAK)

**Verdict given:** WEAK · **Notion score:** 28/45 · **Revival score:** 4/10
**Tier:** T2 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 120 days
**Notion card:** https://app.notion.com/p/430d732a925f817381c8d0851b5433ed (parent: India–EU FTA landed-cost calculator)
**Source trend:** https://www.hindustantimes.com/ht-explainers/indiaeu-fta-to-be-signed-today-what-exporters-gain-and-what-stays-out-101797398892077.html (2026-12-16)

## Where it would live

NEW NICHE (exporter tools). Not a near-me or live-data fit; CBAM is a trade-compliance question with no place to stand in the portfolio.

## What it is

The one story the coverage keeps missing: the FTA cuts the tariff on steel and aluminium but CBAM still applies, so a zero-tariff shipment can land dearer than last year's. The asset would be a board of CBAM cost per tonne by product and destination, set against the duty saving, to show which shipments win and which lose. The arithmetic is easy; the inputs are not.

## How to build it

6 hours for the board, if the inputs existed. Embedded-emissions factors by product and the certificate price at the time of import are the two numbers it needs.

## How it earns

Weak. The audience is a handful of large steel and aluminium exporters who already employ consultants for exactly this, and none of them is buying an audit from skmtools.

## Pros

- The most under-covered angle in the deal, and the one an exporter is most likely to be surprised by
- A clean, quotable paradox: zero tariff, higher landed cost

## Cons

- The two inputs are not publicly reliable — embedded emissions per product line are firm-specific, and the certificate price moves
- Audience is small and already advised
- A board with invented emission factors is a fabricated number, which is the one thing this library will not ship

## The fix

Do not build a board. Keep the CBAM warning inside the landed-cost calculator as an input field, which is where it already lives, and revisit only if a public per-product emission-factor dataset appears.

## Reuse

**As a small free tool or reference table:** As a static explainer block, not a tool: three paragraphs inside the calculator's warning band. That is already shipped and it is the right size for the evidence available.

**Revisit after:** 2027-06-30

**Revival score 4/10** — 4/10 — the story is right and the data is not. It revives only if a public per-product emission-factor dataset appears; until then the warning paragraph inside the calculator does the job at the right level of confidence.

## Keywords

cbam steel india exporter cost | india eu fta cbam still applies | cbam certificate price 2027 | cbam aluminium india duty. Unmeasured this run.

## Data needed

Embedded emissions per tonne by product line (firm-specific, not public); CBAM certificate price at import (moves weekly); the EU's default values where the exporter has no verified data. None of these is sourceable to the standard this library requires.

## Risk

Medium. No brand-safety issue, but a fabricated emission factor would be a false commercial claim, and CBAM exposure is a number a business might act on.
