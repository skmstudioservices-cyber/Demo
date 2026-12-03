# Is that 'breaking' trend actually old? — the India trend date-checker

**Verdict given:** PARK · **Original score:** 27/45 · **Revival:** 7/10
**Tier:** T0 · **Window:** 365 days · **Type:** Internal fix · **Notion:** https://app.notion.com/p/42bd732a925f816c9f14d939ddcc8b51

## Where it would live

No portfolio site. It is a tool for the radar itself — belongs in the Demo repo under scripts/, never on a public domain.

## What it is

Google Trends India surfaces a topic with a headline and a '3 hours ago' stamp. That stamp is when the feed picked the article up, not when it was published. The tool resolves every linked article, reads its own og:published_time or datePublished, and prints feed-age next to article-age. Anything over 90 days old is flagged RESURFACED, not breaking. On 3 December 2026 the India realtime list ranked 'Bajaj Auto · Compressed natural gas' second, pointing at an NDTV story shown as three hours old. The article is from 5 July 2024 — the day the Bajaj Freedom 125 actually launched. Nothing launched on 3 December 2026.

## How to build it

8 hours. Fetch the realtime list for geo=IN, resolve each outbound link, parse the article's published date from meta tags or JSON-LD, and print a three-column table: feed age, article age, flag. No database, no UI — a script that writes a table.

## Effort

8 hours.

## How it earns

None directly. It protects build days: a false T0 read at face value justifies a six-hour asset build on the wrong site, which is the exact cost this tool prevents.

## Pros

- The failure mode is proven, not hypothetical — it happened in this run and was caught only by checking the article's own date
- Cheap and self-contained: no data licensing, no site, no design
- Every future sweep gets more trustworthy, which compounds across eight runs a day

## Cons

- Earns nothing and ranks for nothing
- Google Trends does not expose the article URL reliably in every entry, so some rows will need manual resolution
- A script nobody runs is worth zero — it has to be wired into the sweep, not left in the repo

## The fix

Do not build it as a page or a product. Build it as a ten-line step at the top of the sweep: for every Google Trends entry, print the article's publication date beside the feed age, and refuse to score anything T0 whose article is over 90 days old.

## Keywords

No purchase intent — internal radar tool. Would-be queries if ever published: google trends india topic date · is this news old · when was this article published.

## Data needed

Google Trends India realtime list (geo=IN), plus the publication date from each linked article's own meta tags or JSON-LD.

## Risk

None to brand. The risk it removes is a wasted build day, not a reputational one.

## Reuse as

A one-command pre-flight check in the radar's sweep — `python scripts/trend_dates.py` — that outputs a dated table the run pastes into the Trend Ranking page.

## Revisit after

2027-01-15

## Source trend

https://trends.google.com/trends/trendingsearches/realtime?category=all&geo=IN&hl=en-US
