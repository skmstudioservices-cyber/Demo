# The G20 Miami signature — what the India–US trade deal would change on a ₹ shipment

**Verdict given:** PARK · **Notion score:** 31/45 · **Revival score:** 5/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 6 days to the summit, then however long the text takes to publish

## Where it would live

The existing `us-tariff-landed-cost` build, as a fourth panel — "what the deal changes" — not as a new page. That build already holds the duty arithmetic and the HS-code input; the deal delta is one more column, not a second tool.

## What it is

The Samyukt Kisan Morcha urged the Prime Minister on 8 December 2026 not to sign the India–United States Bilateral Trade Agreement at the G20 leaders' meeting in Miami, scheduled for 14–15 December 2026 (The Hindu, 9 December 2026). The Foreign Secretary said the same week that trade negotiations were running round the clock and most of the talks were done (The Indian Express, 9 December 2026). If a signature happens, the first question an Indian exporter or importer asks is not political: it is what the landed cost of one consignment becomes.

## How to build it

Add a fourth panel to `us-tariff-landed-cost`: the same HS code and CIF value, run through the pre-deal duty line and the post-deal duty line, with the difference printed in rupees per container and per ₹10 lakh of CIF. About 3 hours once the rate schedule exists.

**Effort:** about 3 hours of build, plus an unknown wait for the text.

## How it makes money

The parent build already routes to the tariff-arithmetic audience; the delta panel raises its usefulness without adding a money page. The commercial value sits in the mapsnearme exporter/importer service listings, not in the tool.

## Pros

- A dated event with a real, published date and a named venue
- The arithmetic is mechanical once the schedules are public
- The parent build exists, so the marginal build cost is small

## Cons

- **The deal text does not exist yet.** Every duty line is unknowable until it is published, and a page built on a guess is a page that has to be corrected in public
- The story's loudest voice is a farm-union protest, which is political; the page must stay strictly on the tariff arithmetic and never on the politics
- A signature may not happen at all, and a page premised on one ages badly within a week
- Two other builds already cover landed cost (US tariffs, EU FTA), so a third risks looking like a template

## The fix — what would make it worth building

Wait for the published text. The moment the schedules are out, the delta panel is a four-hour job on an existing build and it becomes the only Indian page that prices the deal on a real consignment rather than a percentage. If no text appears by 31 January 2027, kill it and let the two existing builds carry the topic.

## As a reusable asset

A "what a trade deal changes on one container" worksheet — CIF, duty pre, duty post, IGST, landed cost, difference — that works for any future FTA, including the EU one already built.

**Revisit after:** 2026-12-16 — the day after the summit, to check whether a text or a joint statement exists. Then 2027-01-31 as the kill date.

## Revival score: 5/10

Reason: The event is dated and the arithmetic is cheap, but the asset cannot be built before the text exists, and the loudest coverage is political rather than commercial. It becomes an 8 the day a rate schedule is published; it becomes a 1 if no text appears by the end of January.

## Carried from the Notion card

- **Compact keywords:** india us trade deal tariff impact; bilateral trade agreement landed cost; us tariff on indian goods 2027; import duty calculator india usa. Demand evidence: none pulled this run — the portfolio has no trade or export property in its Search Console set, so these are intent phrases, not sized demand.
- **Data needed:** the BTA rate schedule by HS chapter (not yet published); the existing MFN and Section 301-style rates already in `us-tariff-landed-cost`; IGST and cess rates; a CIF-to-landed-cost worked example.
- **Risk:** 3/5. The surrounding story is a farm-union protest against a trade agreement. The page must price consignments and never take a position on the deal.
- **Source trend:** https://www.thehindu.com/news/the-hindu-morning-digest-december-9-2026/article71793286.ece (9 December 2026); https://indianexpress.com/article/india/india-news-today-live-updates-9-december-2026-cyclone-kaani-indian-ocean-maldives-mumbai-ward-funds-congress-rjd-sabarimala-10997771/ (9 December 2026)
- **Notion card:** not reachable this run — the Notion connector returned MCP_UNREACHABLE on 9 December 2026, so this record was filed from the source sweep alone.

*Filed on 9 December 2026 from the 12:38 IST run. Status Draft, Assignee Big Boss, never Approved.*
