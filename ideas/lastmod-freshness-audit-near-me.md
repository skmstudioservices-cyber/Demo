# Google's January 2027 update names freshness - the lastmod audit across the 50 near-me sites, before it lands

**Verdict:** PARK · **Original score:** 38/45 · **Revival:** 5/10 · **Tier:** T2 · **Window:** 21 days
**Notion card:** https://app.notion.com/p/43cd732a925f81b0ad99e36529966c3c
**Source trend:** https://status.search.google.com/incidents/fU879N8NogSGvAqh2dqp (2026-12-16)

## Where it would live

The near-me cluster itself - toiletsnearme, restareanearme, cngpumpsnearme, railwaystationnearme. No new page and no new domain: the asset is the refresh list plus the commits it triggers, routed to the 8 sites that carry measurable Search Console impressions. The other 42 sites have no footprint and are not worth the rows.

## What it is

Google marked the December 2026 core update complete at 02:09 PT on 18 December 2026, and on 16 December it preannounced a January 2027 core update that "focuses on improving how our systems evaluate content, including freshness, especially when people ask longer, more complex questions" (Google Search Status Dashboard, 16 and 18 December 2026). The audit is a count, not a query: per site, per top-20 city page, how many pages carry a lastmod older than 90 days. Three columns get joined for the first time - the dateModified in the page's own schema and sitemap, the date the underlying OSM extract was refreshed, and the 90-day click and impression trend for that URL.

## How to build it

1) Pull sitemap.xml for each near-me property and parse lastmod plus schema dateModified. 2) Join the OSM extract refresh date from the global-spatial-vault build log. 3) Pull 90-day clicks and impressions per URL from the Search Console API on identical windows, using the 30 November audit's method correction. 4) Rank by impressions at risk, cut to the 8 sites with a footprint, emit a CSV plus a commit list. 5) Ship nothing public.

**Effort:** 6 hours.

## How it earns

Nothing directly. It protects 33,294 impressions on toiletsnearme and 3,916 on restareanearme; the return is clicks retained on pages that already earn, not revenue booked.

## Pros

The trend is dated and official, and almost nobody has measured their own freshness exposure. The near-me cluster is unusually exposed because the data behind each page changes monthly while the page date does not.

## Cons

Internal-only, so it earns no links and no traffic. It needs two data pulls that have never been joined, and it competes with the owner's own higher-return copy job (the restareanearme template) for the same hours. Google has said nothing about how freshness will be measured, so the audit cannot promise a ranking outcome.

## The fix

Do not build it as a page. Build it as a one-off CSV plus a ranked commit list, only for the 8 sites with measurable impressions, then make it recurring: a monthly stale-page count per site, which is a number the owner can watch rather than a report they must reread.

## Reuse as

A "stale pages" line in the weekly audit, and an internal reference table - pages over 90 days, ranked by impressions at risk - that any later refresh run reads instead of re-deriving.

## Revisit after

2027-01-05 - before the January update lands, or immediately if Google puts a start date on it.

## Keywords

Internal fix - the unit is a count, not a query: pages over 90 days stale among the top-20 city pages of the 8 near-me sites with a Search Console footprint. No volume figure claimed for any query on this record.

## Data needed

Sitemap lastmod and schema dateModified per city page (each site's own sitemap.xml); OSM extract refresh date per city (global-spatial-vault build log); 90-day clicks, impressions and position per URL (Search Console API, identical windows).

## Risk

None material. Claim nothing about the algorithm beyond what Google published, and do not promise a ranking outcome - a freshness audit is hygiene, not a lever. Never rewrite a date on a page whose facts have not changed.
