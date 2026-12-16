# Maharashtra's 316 drought talukas - the taluka lookup the pincode spine cannot answer

**Verdict given:** PARK - **Original score:** 29/45 - **Revival:** 6/10
**Tier:** T0 - **Window:** 45 days - **Type:** Portfolio asset - **Notion:** https://app.notion.com/p/438d732a925f8168b7fcd36f912d5eed

## Where it would live

digipincode-india. The site already pages every district and taluka in the country through its pincode spine, so a drought declaration - which is a property of a taluka, not a district - has a natural host for the first time.

## What it is

On 15 December 2026 the Maharashtra government declared drought in 316 of the state's 358 talukas and announced a Rs 57,557-crore relief package, with state rainfall 19% below average (The Hindu, via the Belgaum Today briefing of 16 December 2026). The asset is one table: taluka, district, declared or not, declaration date, and the office a farmer takes the claim to.

## How to build it

A JSON file per state, a client-side filter, and an office column joined to the existing pincode data. 6 hours. The transcription of the government resolution is the work; the code is trivial.

## Effort

6 hours.

## How it earns

Almost nothing directly. There is no purchase at the moment of checking, and the portfolio must not touch eligibility advice. It earns as a spine capability: an administrative-status layer keyed to a taluka serves drought, flood, hailstorm, crop-insurance cut-offs and MSP procurement centres, which is a much larger asset than one declaration.

## Pros

- Real, dated government action with a citable count (316 of 358) and a citable package size (Rs 57,557 crore)
- The unit of the question - the taluka - is exactly the unit the site already pages
- The declaration stands for months, so the page is not dead in a week
- Regional Marathi and English papers would cite a complete taluka list, because nobody publishes one in a usable form

## Cons

- Two of nine scoring axes sit at 2: purchase intent and monetisation
- The press report gives the count, not the taluka list; the GR has to be pulled
- Karnataka already has a card of this exact shape, so building Maharashtra alone creates a second one-off instead of a product
- A farmer arriving here wants a claim outcome, and the portfolio cannot give advice

## The fix

Build it once as a national "is my taluka declared drought-hit?" layer with a state switcher, and add Maharashtra as data rather than as a site. Then the same component carries every administrative-status layer the pincode spine will ever need.

## Keywords

maharashtra drought taluka list; drought declared taluka maharashtra 2026; 316 taluka drought maharashtra; maharashtra drought package 57557 crore; taluka drought list marathi. Demand evidence: none obtained this run. No volume figure is printed because no named source with a date was available.

## Data needed

1) The 316 taluka names and their districts - Maharashtra government drought declaration, 15 December 2026 (GR pending). 2) The 358-taluka denominator. 3) The Rs 57,557-crore package detail. 4) Rainfall deficit, 19% below average. 5) The relief/agriculture office per taluka, from the existing pincode dataset. Counts and package size as reported by The Hindu via Belgaum Today, 16 December 2026.

## Risk

Low defamation risk. The real hazard is eligibility advice: never state that a person qualifies for relief, a moratorium or compensation. Attribute the declaration and the package to the Maharashtra government, and stamp every list with its as-of date, because declarations get added and withdrawn.

## Reuse as

the taluka-status lookup: a state switcher over one schema, where the status column is drought today and flood, hailstorm or procurement centre tomorrow

## Revisit after

2027-06-01 - by then the Karnataka card and this one can be built together as one layer, or both can be killed together

## Revival reason

6/10. The shape is right and the unit of the question matches the site, but two axes at 2 out of 5 keep it under the build line. It becomes worth building the moment a second state card exists to share the component with.
