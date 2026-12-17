# The wine duty clock — €20 a bottle, €30 of duty today, €4 after year seven

**Verdict:** PARK · **Original score:** 33/45 · **Revival:** 6/10 · **Tier:** T0 · **Window:** 30 days
**Notion card:** https://app.notion.com/p/439d732a925f81839b92eb2720f1167b (spin-off from the price-clock card; no separate card created)
**Source trend:** https://www.consilium.europa.eu/en/press/press-releases/2026/12/09/eu-india-council-greenlights-signature-of-historic-free-trade-agreement/ (2026-12-09)

## Where it would live

`skmtools` — `/eu-fta-wine-duty/`. The same host as the car clock, the same audience of people who want a number rather than an explainer. Not a near-me site: a bottle has no address.

## What it is

A one-screen clock for imported wine: enter a bottle's CIF price in euros, get the duty today (150%), the duty after the seven-year phase-in (30% for €2.50–€10, 20% above €10, nothing at all below €2.50), and the headroom in euros per bottle. On a €20 bottle the duty falls from €30 to €4 — a headroom of €26, more than the wine itself costs.

## How to build it

1) One number input, one output pair, one band label that changes at €2.50 and €10. 2) A three-row reference table for €2 / €6 / €20 so the page has an answer before any input. 3) A dated sources block: 150% today (Council of the EU, 9 Dec 2026), 30%/20% after seven years (Economic Times and News18, both 16 Dec 2026). 4) A hard caveat line: state excise, licence fees and importer margin decide shelf price, not duty.

**Effort:** 3 hours.

## How it earns

Nothing directly. Wine affiliate is thin in India and the buyer is a restaurant or an importer, not a household. It earns as a second surface for the same story, and as a link target from food-and-drink writers who will not link a car calculator.

## Pros

- A cleaner single number than the car ladder: €26 on a €20 bottle is quotable in one line.
- Costs three hours because the calculator pattern already exists in the car clock.
- The €2.50 exclusion is a genuinely surprising fact and the kind of detail a columnist lifts.

## Cons

- Purchase intent 2/5 — nobody buys a car after reading about wine duty, and nobody buys wine online in India at scale.
- No money page in the portfolio fits it; the audit enquiry is a stretch from a wine bottle.
- State excise varies so widely that the duty headroom barely predicts a shelf price, which weakens the tool's usefulness.

## The fix

Ship it as a section of the car clock, not a page — which is what happened on 17 December 2026. Promote it to its own URL only if the wine section earns impressions on its own; the section-level query is `wine price after india eu fta`, already on the card.

## Reuse

**reuse_as:** A free "what is duty costing this bottle" widget for any food-and-drink importer page — the same three-line calculation works for spirits (150% → 40%) and beer (110% → 50%).

**revisit_after:** 2027-04-15

## Keywords

wine price after india eu fta | imported wine price india 2027 | india eu fta wine duty 150 to 20 | wine duty india per bottle. No volume figure obtained: no keyword tool returned data this run. Demand evidence is a rank, not a count — "european union trade deal" sat in Google Trends India's 500+ band on 16–17 Dec 2026 (Trend Calendar India, 17 Dec 2026).

## Data needed

Duty today 150% (Council of the EU, 9 Dec 2026). After seven years: 30% for €2.50–€10, 20% above €10, no concession below €2.50 (Economic Times, 16 Dec 2026; News18, 16 Dec 2026). Spirits 40%, beer 50%, olive oil 0% (Council of the EU, 9 Dec 2026). Entry into force expected April–June 2027 (NDTV Profit, 16 Dec 2026).

## Risk

No price promise: duty is not shelf price and state excise is the bigger number in most states. Alcohol content is a sensitive advertising category in several states — keep it to arithmetic, no brand names, no "cheapest place to buy".

## Revival score

**6/10** — a three-hour build with a quotable number and no buyer. It revives when the car clock is live and earning, because then the marginal cost of a second page on the same story is near zero, or when an importer or wine retailer asks for the widget.
