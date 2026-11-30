# Lohri 2027 — 13 January, gajak and rewri shops near me, and a map with no Punjab depth

**Verdict given:** WEAK · **Notion score:** 29/45 · **Revival score:** 5/10
**Tier:** T3 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 45 days

## Where it would live

sweetsshopnearme — the only near-me property in the portfolio that sells anything a Lohri shopper wants. Secondary: templesnearme, if the page is reframed around the bonfire rather than the sweets.

## What it is

A one-date page for 13 January 2027: which sweets are actually bought for Lohri (gajak, rewri, til and moongphali laddoo), which shops near you stock them, and the order lead time for a same-week festival.

## How to build it

Reuse the existing sweetsshopnearme map and add three things: a `stocked_for_lohri` tag on the OSM pull for Punjab, Haryana, Chandigarh and Delhi-NCR; a countdown to 13 January; and a 400-word explainer on what each sweet is and who buys it. Four hours, most of it in the data pull, not the page.

**Effort:** about 4 hours.

## How it makes money

No product to sell and no affiliate route — a sweets shop does not pay for a click. The only earnings are ads on a two-week traffic spike, and a shop-visit conversion that cannot be measured.

## Pros

- Lohri is the one festival inside the 90-day window with no card anywhere in the pipeline
- 'gajak shop near me' is a genuine purchase query with a hard deadline
- The map, the design tokens and the page template already exist in sweetsshopnearme

## Cons

- sweetsshopnearme is a generic pan-India near-me map with no demonstrated Punjab, Haryana or Delhi-NCR depth
- Without that inventory the page is a stub with a countdown on it
- No money page: the visit ends at a shop, not at a click the site gets paid for
- The window is 45 days and the traffic is over in about ten

## The fix — what would make it worth building

Run the query before the page. Pull OSM sweet shops for Ludhiana, Amritsar, Jalandhar, Chandigarh, Panchkula and west Delhi. If that returns 40 or more verified shops with an address and a phone number, the page is worth four hours and this card becomes BUILD NEXT. If it returns fewer, leave it here and do not build.

## As a reusable asset

A `stocked_for_<festival>` tag on the shop inventory — one field that turns every festival in the year (Lohri, Makar Sankranti, Holi, Raksha Bandhan, Diwali) into a page from the same template, with no new build each time.

## Revisit

2027-01-02 — ten days before the date, with the OSM density check already run. If the check fails, push to 2028-01-02 and record the density figure so the next run does not re-argue it.

## Detail

- **Keywords:** lohri 2027 date | gajak shop near me | rewri and gajak online | lohri sweets shop near me | til laddoo shop near me — no volume figure sourced this run; Reddit and Firecrawl are not authorised, and no Search Console pull was made for sweetsshopnearme
- **Data needed:** the 13 January 2027 date needs one dated citation before publishing (the DoPT 2027 holiday list card already carries the gazetted calendar). Shop inventory from OSM for Punjab, Haryana, Chandigarh and Delhi-NCR. MISSING: density — the near-me map has no proven Punjab coverage.
- **Risk:** Low. Keep it cultural, not religious-political. No claims about which community celebrates how beyond the sourced line.
- **Source trend:** https://www.indiatoday.in/education-today/news/story/rbse-rajasthan-board-2027-class-10-12-february-exams-postponed-census-work-new-dates-awaited-3038765-2026-11-14
- **Notion card:** https://app.notion.com/p/428d732a925f81e29475d6e638b2b793
