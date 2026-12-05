# HS-code duty lookup - the paid tier the landed-cost calculator hands off to

**Verdict given:** PARK · **Notion score:** 32/45 · **Revival score:** 7/10
**Tier:** T2 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 57 days

## Where it would live

NEW NICHE. No portfolio site holds HTS lines, the Section 232 product list or the USTR Annex, and no near-me, pincode or exam property has any standing in customs classification. It only makes sense as a sub-path of the tariff calculator's domain.

## What it is

A search box: one HTS heading in, out comes the duty line the notice proposes, the exemption status with the Annex sentence that decides it, and the date the notice was published. The value is not the rate (that is public) but the exemption join - which is a PDF appendix today.

## How to build it

Scrape the HTS chapters you need from hts.usitc.gov (the USITC publishes a JSON API, so this is the easy half), then key in the Annex items from the 3 December 2026 Federal Register notice by hand, because the Annex is a PDF and the OCR on a 40-page annex is worse than typing it. Join on HTS heading, QA the top 200 headings by India-US trade value, and put a paywall in front of the CSV export. 30-40 hours.

**Effort:** about 36 hours.

## How it makes money

Rs 499 per query or Rs 2,999 a year for an exporter. Click path: calculator exemption checkbox -> 'check my HTS line' -> lookup -> paywall -> CSV of every duty line for that heading. The free tier shows one line per query so the page still earns links.

## Pros

- It is the only part of the tariff story that cannot be answered by a news article - classification is per-line and per-annex
- The calculator already ends on the exact question this answers, so the hand-off is one click, not a funnel
- A paid tier is defensible: exporters already pay brokers more than this for the same answer

## Cons

- The Annex is a PDF; the build is a scrape plus manual data entry, not a join you can automate in an afternoon
- The rate can move at the 25 January 2027 hearing, which would force a rebuild of every row
- A wrong exemption answer is a real financial loss to a reader and a credibility loss to the site
- No demand evidence on file - the keyword set is inferred, not measured

## The fix - what would make it worth building

Do not build it on today's proposal. Build it in the week the final determination publishes, off the final Annex, so the table is keyed once. Before then, keep the free calculator as the lead magnet and collect the emails that tell you how many people actually ask the exemption question.

## As a reusable asset

**Reusable as:** As a free tool it becomes 'is my product on the exemption list?' - a single-question checker with no paywall, which is the better link magnet; the paid CSV becomes a Rs 499 export, not a gate.

**Revisit after:** 2027-01-26 - the day after the Section 301 Committee hearing, when the Annex is likely to be final

## Revival score: 7/10

Reason: The question it answers is real and the calculator already ends on it, so the hand-off is one click. It scores 7 and not 9 because the Annex is a PDF and the rate can still move: build it the week the determination is final, not before.

## Carried from the Notion card

- **Compact keywords:** hs code duty rate india to us; hts code lookup tariff 2027; section 301 exemption list check; is my product exempt from us tariff; us import duty by hs code india. Demand evidence: none on file. No Search Console property covers this query set; no third-party volume figure is printed.
- **Data needed:** US HTS lines from the USITC HTS API (hts.usitc.gov); the USTR Annex exemption list from the Federal Register notice of 3 December 2026 (2026-24550); the Section 232 product list as named in the same notice. Rate and dates: USTR notice, 25 November 2026; comments close 5 January 2027; hearing 25 January 2027.
- **Risk:** A wrong exemption answer costs a reader money. Every result must quote the notice's own Annex text with its date, carry 'proposed' on screen, and never paraphrase a classification. No advice, no 'you are exempt' without the sentence that says so.
- **Source trend:** https://www.federalregister.gov/documents/2026/12/03/2026-24550/notice-of-determination-and-request-for-comments-concerning-proposed-action-in-the-section-301 (2026-12-03)
- **Notion card:** https://app.notion.com/p/42dd732a925f81c7947eca56210b38b4
