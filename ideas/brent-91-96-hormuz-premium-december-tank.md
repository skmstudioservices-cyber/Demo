# Brent at $91.96 on Hormuz shipping risk - what the premium adds to a December tank

**Verdict given:** WEAK · **Notion score:** 26/45 · **Revival score:** 4/10
**Tier:** T0 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 7 days

## Where it would live

petrolpumpsnearme and cngpumpsnearme. Both own the 'fuel near me' query, and neither has a price series to answer the follow-up.

## What it is

Brent rose $1.52, or 1.7%, to $91.96 a barrel on shipping disruption in the Strait of Hormuz (Indian Express, 2 Dec 2026). The honest Indian page says something uncomfortable: pump prices are administered and have not moved, so the story is the gap, not the rise. That gap is already tracked on the existing 'Petrol frozen for 27 days while Brent ran to $96' card — this concept is a duplicate of it.

## How to build it

A city price strip with one line per revision, dated, plus the Brent overlay on the same axis. Two public sources: the daily crude settlement and the OMC revision notices.

**Effort:** about 4 hours.

## How it makes money

petrolpumpsnearme and cngpumpsnearme pump pages, then the mapsnearme listing upsell. Weak: a searcher checking a pump is not buying anything the page sells.

## Pros

- Both pump sites already rank for the query family
- Crude is a free daily feed
- The 'why has nothing changed' angle is contrarian and quotable

## Cons

- Duplicate of the existing flat-price pump tracker card
- Indian pump prices revise rarely, so the page has no news to report
- Oil stories attract politically loaded comment

## The fix — what would make it worth building

Merge into the existing pump tracker rather than shipping a second page. If it ships at all, it is a chart on that page, not a page.

## As a reusable asset

If this never becomes a page, it can still ship as a small free tool or reference table — the kind of thing someone uses once, then browses the rest of the library from. That is worth more than a dead card: a free tool earns the visit, the visit earns the signup, the signup earns the conversion later.

**Reusable as:** The crude-versus-pump gap chart — one image, embeddable, refreshed daily. That is the reusable part.

**Revisit after:** 2027-01-10

## Carried from the Notion card

- **Compact keywords:** petrol price hike december 2026; brent crude today india; why petrol price not falling; fuel price near me today; cng price hike. Demand evidence: no first-party rows checked this run and no third-party volume figure obtained — none printed.
- **Data needed:** 1) Brent and WTI settlement, daily, from a named feed. 2) The OMC price revision history, city level. 3) The excise and VAT split, from the Union Budget and state notifications.
- **Risk line:** Medium. Do not predict pump prices. Do not attribute a price rise to a government decision without a source. Keep it arithmetic.
- **Source trend:** https://indianexpress.com/article/education/today-news-headlines-for-school-assembly-december-2-2026-dimple-yadav-slams-centre-over-the-women-reservation-bill-10986104/
- **Notion card:** https://app.notion.com/p/42ad732a925f818f8747c4150b77b354

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*

## Refresh — 2 December 2026 (radar run, same card updated, no duplicate)

Brent traded **$95.04** and WTI **$86.71** at 09:34 IST on 2 December 2026, with WTI up 4.9% to $86.41 after Iran threatened Gulf oil infrastructure and Brent at its highest since 13 November (Investing.com, 2 Dec 2026; Zee Business, 2 Dec 2026). The premium the page was built to price has grown, but the card stays **WEAK** for the same reason: petrolpumpsnearme answers "where is a pump", not "what does a barrel cost". Score moved 26 → 28, window cut to 3 days. Notion card updated in place.
