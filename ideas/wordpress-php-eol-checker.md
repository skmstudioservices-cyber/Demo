# PHP end-of-life checker — is your business site running a version that dies in January

**Verdict given:** WEAK · **Notion score:** 30/45 · **Revival score:** 6/10
**Tier:** T1 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 60 days

## Where it would live

skmtools — <https://skmtools.pages.dev> — as a free lead magnet inside the paid visibility audit. No other site in the portfolio has standing: the near-me network has no software audience and the trackers have no business owner.

## What it is

One field, one answer. The visitor pastes a URL; the tool reads the public generator meta tag and the X-Powered-By header, matches the version against the published PHP support table, and returns **supported / security-only / end of life** with the exact date support ends and the one-line fix — ask your host to switch PHP version.

The hook is the news line: more than half of WordPress sites run a PHP version that reaches end of life in January 2027 (Hacker News front page, 267 points, 29 November 2026, via <https://thecontext.dev/en/briefing/2026-11-30/>).

## How to build it

Static page plus a small Cloudflare Worker that fetches the submitted URL server-side, because a browser fetch is blocked by CORS on most hosts. Parse the generator meta tag and the X-Powered-By header. Ship the PHP support table as a JSON file with a read date stamped on it, because php.net/eol.php moves. Three states only — do not invent a score. Email capture on the result, then hand off to the existing skmtools audit flow.

**Effort:** about 5 hours.

## How it makes money

The skmtools paid visibility audit. Click path: checker result → "your site also scores X on mobile speed and local-listing completeness" → paid audit. The checker is free and gated only by an email on the result.

## Pros

- The news hook has a hard January date, so there is a real deadline to publish against
- The answer is binary, which is the shape that wins a snippet
- Cheap to keep alive — the support table is the only thing that changes
- It sits directly above an existing paid product rather than beside it

## Cons

- **Angle fit is the problem.** skmtools audits local visibility for small businesses, not software stacks, and the person who cares about a PHP version is a developer — an audience the portfolio does not have
- Two of the three inputs are self-reported headers and are frequently stripped, so a large share of submissions will return "unknown"
- "Your site is insecure" is a claim a small business may act on badly

## The fix — what would make it worth building

Stop calling it a security check. Call it a **speed and support check**: run the PHP state as one line inside the existing visibility audit result, next to page speed and listing completeness, where the audience already is. The standalone page only earns its own URL if Search Console starts showing PHP-version queries on skmtools, which today it does not.

## As a reusable asset

**Reusable as:** a one-line "software support" panel inside the existing skmtools visibility audit result, plus a printable PHP support-date reference table for the blog.

**Revisit after:** 2027-03-01 — after the January 2027 cutover, when the answer stops being news and starts being a recurring query. Build it then only if Search Console shows the queries on skmtools.

## Carried from the Notion card

- **Compact keywords:** is my wordpress site out of date · wordpress php version check · php 8.1 end of life date · wordpress site security check india · why is my wordpress site slow (demand evidence: no named-source volume figure obtained; the only signal is a 267-point Hacker News front page thread on 29 November 2026)
- **Data needed:** PHP branch support and end-of-life dates from php.net/eol.php, read on build day; WordPress minimum PHP per version from wordpress.org/about/requirements; the submitted site's own generator meta tag and X-Powered-By header. Nothing scraped from a third party.
- **Risk line:** Low brand-safety risk. Never tell an owner their site "is hacked" or "is insecure" — report the version string and the published support date only, and say plainly that the header is self-reported and may be wrong.
- **Source trend:** <https://thecontext.dev/en/briefing/2026-11-30/>
- **Notion card:** <https://app.notion.com/p/428d732a925f81898524cea49fa781e1>

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
