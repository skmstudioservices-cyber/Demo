# Send me tomorrow's band — the daily gold-rate alert

**Verdict given:** PARK · **Original score:** 33/45 · **Revival:** 7/10
**Tier:** T4 · **Window:** 365 days · **Type:** New niche · **Notion:** https://app.notion.com/p/431d732a925f8193a850f01b1336a9ee
**Parked on:** 2026-12-09, in the run that built the gold quote band checker.

## Where it would live

NEW NICHE — the same gold-rate property as the band checker, as its second page and its only owned list. Name candidates for the property: band.gold (register first, check availability at a registrar), rateband.in, sonaband.in — none verified, confirm before committing.

## What it is

A daily 08:30 IST email or WhatsApp digest: today's band (low, median, high), the spread in rupees and percent, the move against yesterday, and which publisher moved first. Not a price alert — a *disagreement* alert, which no rate site publishes because no rate site will name its peers.

## How to build it

A Cloudflare Worker cron fetching the seven publisher pages, extracting 24K and 22K per city plus the timestamp string each page prints; a `rates` D1 table (date, publisher, city, purity, rate, stamp_text, url); a digest template; a transactional email provider. **Effort: 10 hours** after the scraper, which is 8 hours on its own and is the real blocker.

## How it earns

Email list ownership on the highest-volume query in India; jeweller lead-gen; a labelled sponsored slot; the list becomes the paid tier later. Every signup is a reader who wants the same number tomorrow.

## Pros

- The only daily product in the portfolio that can own an email list on a 2M-a-day query
- Zero content cost once the cron runs — the number is the content
- Turns a one-visit page into a returning audience, which is the difference between a build and a property

## Cons

- Needs a daily scraper with a named owner; one missed morning breaks trust permanently
- Publisher markup changes without notice — every source needs a fallback selector
- Email deliverability and unsubscribe handling are disciplines the portfolio does not have yet

## The fix

Ship the scraper first as a public "yesterday vs today" table on the band page — no email, no list, just history. After 14 consecutive clean days, add the alert. The table proves the pipeline; the alert monetises it.

**reuse_as:** an embeddable "today's band" widget for jeweller sites, carrying an attribution link back — the embed is the link engine.

**revisit_after:** 2027-01-15, or the day the cron has 14 clean days behind it.

## Keywords

gold rate alert | gold rate today delhi sms | gold price alert app india | gold rate notification daily | gold rate today whatsapp. No keyword tool is connected; the alert-intent variants are unverified and should be checked in Search Console after launch.

## Data needed

One row per publisher per city per day: publisher, city, purity, rate per 10 g, stamp text, URL. Seven publishers × four cities × three purities, captured daily. The seven-publisher set was validated on 9 December 2026 for the band checker spec.

## Risk

Money-advice adjacency. Every alert carries a source and a timestamp and never says buy, sell or "best price". No forecast language, no "today is the day" framing.

## Source trend

https://www.moneycontrol.com/technology/google-year-in-search-2026-gold-rate-ipl-and-claude-among-india-s-top-trending-searches-article-14099839.html

## Revival score

6/10. The right second page and the only route to an owned list, but it cannot exist before a scraper with an owner does. The fix (publish the history first) is a week of work and makes the alert a formality afterwards. **Re-scored 1 Jan 2027: a gold build now exists in the hub (builds/tools/gold-true-cost, gold-rate-today, gold-chain-true-cost, all Dec 2026) and the NEW NICHE argument is live — the fix has moved from impossible to a domain decision.**
