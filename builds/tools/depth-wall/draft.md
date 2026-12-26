# Google stops showing results past 30 unless you sign in. Here is what that does to your rank data.

On 16 December 2026, signed-out searchers on desktop started hitting a page headed "Sign in to continue" when they asked Google for results past the thirtieth. Pages one to three still load. Page four does not. Google confirmed the change to Android Authority on 17 December 2026 and described it as a measure against spam and abuse, including automated scraping. [Source: androidauthority.com/google-search-require-login-3747502/, 17 December 2026]

For anyone who owns a website, the interesting question is not why Google did it. It is what broke. The answer, in one line: **the rank numbers below position 30 are no longer measured — they are remembered.**

## What the vendors actually saw

The rank-tracking industry noticed within hours, because it is the part of SEO that reads Google programmatically.

AccuRanker, quoted by Search Engine Roundtable on 16 December 2026, said it fetches the top 30 every day and the full top 100 on a schedule; while the wall stands, ranks 31 to 100 are copied in from the last full pull and "get older each day". DataForSEO told the same publication that requests for the first three pages were unaffected and asked integrations that rely on deeper results to review how they process SERP data. Semrush said its Position Tracking was working normally on paid plans, with top-100 positions still collected, but that Organic Research and Domain Analytics updates were paused and showing 15 December data. [Source: seroundtable.com/google-search-login-30-results-42783.html, 16 December 2026]

Keyword.com, quoted by Search Engine Journal a day later, said it still checks the top 30 as usual, that keywords ranked below 30 keep their last rank until 28 December, and that it has no fix yet. [Source: searchenginejournal.com/google-rank-trackers-hit-a-sign-in-wall-after-30-results/601921/, 17 December 2026]

By 21 December 2026 the picture had split three ways. AccuRanker said on 17 December that it fetches results pages 4 to 10 again; DataForSEO said its endpoints have returned results beyond 30 since 23:00 UTC on 17 December; Keyword.com still stops at 30, has stopped selling Top 100 tracking and shows "> 30" below the line from 29 December; Semrush says paid plans still collect the top 100. None reports that Google has lifted the page. [Source: redditmarketingjournal.com/articles/google-sign-in-wall-rank-trackers.html, updated 21 December 2026]

The cleanest measurement so far is from Nightwatch, which collects Google results for millions of keywords a day. From the 00:30 UTC bucket on 16 December, the share of successful desktop captures returning 40 or more results fell from 76% to about 0%, and the average number of results per capture fell from 42 to 27. A request for `start=30` was refused 179 times out of 179, including as the very first request of a fresh session. [Source: nightwatch.io/blog/google-search-sign-in-wall/, December 2026]

That last detail matters more than it looks. You cannot cache pages one to three and fetch page four later from another IP. There is no state in which a signed-out request for result 31 is allowed.

## The part nobody has quantified: your own split

Every article so far describes the wall. None answers the question a site owner actually has, which is *how much of my data is behind it*.

So here is the arithmetic, and it is deliberately small. Take your Search Console Queries tab for the last 28 days. Split the rows at position 30. Count the rows above the line and the rows below it, then do the same for impressions.

Two things follow, and they usually surprise people.

**First, the impression share is tiny.** Impressions pile up at the top of page one. On a long-tail site, the queries sitting past 30 are the ones that each earn one or two impressions a month. In a ten-row sample drawn from real Search Console values across the owner's own near-me sites for 18 November to 17 December 2026, three of the ten queries sat past position 30 — 30% of the queries — and those three carried six impressions out of 25,784, which is 0.02%. [Sample data, Search Console, 18 November – 17 December 2026]

**Second, the query share is not tiny at all.** A third of the query list went dark. For a site built on thousands of near-identical long-tail pages, that is the layer where you learn whether a template change worked. Traffic you can still see. Template effect you cannot.

## What to do this week

**Stop paying for depth.** If a tool plan is priced on top-100 tracking, the part below 30 is now reconstructed from a pull that gets older every day. Ask the vendor for the date of its last real ten-page pull. That single question separates a measured number from a remembered one.

**Move the measurement you control.** Search Console is first-party and untouched by the wall. Its generative AI performance report, which Google had rolled out to all properties worldwide by 31 August 2026, is now the cleanest read on whether AI surfaces show your pages at all — a separate line from the regular Web data. [Source: aergos.ai/blog/google-sign-in-wall-top-30-rank-tracking-seo-geo-aeo, 17 December 2026, describing Google's rollout]

**Watch the long tail by impressions, not rank.** For a query at position 45, the impressions line still moves when your page improves. The position number is the part that stopped being reliable.

**Re-baseline once, today.** Export your query list with positions as they stand. From here on, that export is the reference for what was already past 30 before the freeze — and there is no second chance to take it.

## The tool

Paste your Search Console export into the depth-wall calculator and it prints the split: how many queries are behind the wall, how many impressions are frozen, what share of each, and the arithmetic in full. It runs in the page, keeps nothing, and assumes no click-through curve. [Link: /depth-wall/]

## FAQ

**Does the wall affect mobile search?** The sources disagree. The Verge and Android Authority found mobile browsers unaffected on 17 December 2026; Keyword.com reported 8 of 8 mobile attempts to open page 4 by its URL hit the sign-in page on 16 December 2026. [Source: theverge.com/tech/1057988, 17 December 2026; keyword.com/blog/google-sign-in-wall-search-results/, updated 21 December 2026]

**Do rank trackers still work?** For positions 1 to 30, yes. Below 30 it depends on the vendor: AccuRanker and DataForSEO restored deeper fetching on 17 December 2026, Keyword.com still stops at 30, Semrush says paid plans still collect the top 100. Ask which state yours is in. [Source: redditmarketingjournal.com, updated 21 December 2026]

**Is this happening in India?** The wall has been reported in US, UK and German tests and covered by Indian outlets on 17 December 2026. It is not documented as a global rollout, so treat the exact behaviour as something to verify on your own connection. [Source: indiatoday.in/technology/news/story/…-3063282-2026-12-17, 17 December 2026]

**Does this change what I should publish?** No. It changes what you can measure after publishing, which is a smaller and more fixable problem.

---

*Every figure above carries its source and date. The ten-row sample is labelled as sample data throughout. Built by SKM Studio, 18 December 2026; vendor status refreshed 26 December 2026.*
