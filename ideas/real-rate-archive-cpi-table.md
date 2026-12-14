# The real-rate archive — every CPI print since January 2026 against the repo (skmtools)

**Verdict:** PARK · **Original score:** 32/45 · **Revival:** 7/10 · **Tier:** T3 · **Window:** 180 days
**Notion card:** https://app.notion.com/p/436d732a925f81e88a45df6ee2f92ec5
**Source trend:** https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/dec/doc_10748_20261214_15531201.pdf

## Where it would live

skmtools, at `/real-rate-board/archive/`, one level under the board shipped today. Not a separate domain, not a separate brand.

## What it is

The board published on 15 December 2026 answers "what is my real return today". It cannot answer "has a deposit beaten inflation over the last two years", because that needs the print history in one table: month, CPI, food inflation, repo rate, and the break-even nominal rate for a 30% slab. Twelve rows turn a calculator into a record, and a record is what gets cited after the news cycle ends.

## How to build it

1) Pull the monthly CPI series from the NSO release archive (base 2024=100 from January 2026, so no spliced series and no 2012-base rows). 2) Pull the repo decisions from the RBI's own statements, six per year. 3) Join on month. 4) Compute the 30%-slab break-even per row. 5) Publish as a dated table with a "last updated" stamp, linked from the board.

**Effort:** 6 hours, most of it checking that the January 2026 base reset is handled explicitly rather than silently.

## How it earns

It feeds the board's authority and gives every future CPI print a place to land. It does not convert; it makes the board quotable months after the print, which is the only way a monthly calculator earns links.

## Pros

Twelve rows of official data, free; the base-year reset makes an honest methodology note necessary, and that note is the differentiator; it compounds — every print adds a row at near-zero cost; it is the natural home for the "has my deposit beaten inflation over 2 years" query that the single-month board cannot answer.

## Cons

Nothing here is new information — it is a re-presentation of two published series, so it earns links rather than news; the 2024=100 base reset in January 2026 means any chart must start there or explain the break; six hours of work for a page whose value only appears after six more prints.

## The fix

Ship it as an append-only table with a visible methodology note, not as an article. The note about the base reset is the part that will be quoted, and it costs one paragraph.

## Reuse as

A reference table any rate or savings page can link to: month, CPI, food, repo, break-even at 30%. Reusable for an "is my FD beating inflation over 3 years" calculator later.

## Revisit after

2027-07-01 (six more prints, then the table is worth publishing)

## Keywords

cpi history india 2026 · inflation vs fd rate history · real return on fd last 2 years · repo rate history 2026 · break even fd rate history. Demand evidence: none obtained; no Search Console property covers this query set.

## Data needed

Monthly CPI (general, food) from the NSO release archive, January 2026 onwards, base 2024=100; repo rate and effective dates from RBI monetary policy statements; computed break-even per month at the 30% slab. Every row needs its release date.

## Risk

Low. Two official series, arithmetic on top. The only trap is the January 2026 base reset — mixing the 2012 and 2024 series in one table would make the whole page wrong.
