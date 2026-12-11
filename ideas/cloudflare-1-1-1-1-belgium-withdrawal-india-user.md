# Cloudflare pulls 1.1.1.1 out of Belgium on 2 January - a resolver-choice table with no site to host it (WEAK)

**Verdict given:** PARK · **Notion score:** 28/45 · **Revival score:** 4/10
**Tier:** T2 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 22 days

## Where it would live

NO FIT. skmtools is a business-visibility audit tool. The near-me cluster answers 'where is the nearest X'. A DNS resolver choice is a developer-infrastructure question and the portfolio has no dev-infrastructure surface.

## What it is

A Brussels court ordered DNS blocking of alleged piracy sites under penalties reported at EUR 100,000 per day; Cloudflare says it will stop serving 1.1.1.1 to Belgian IP addresses from 2 January 2027 (Hacker News front page, 10 December 2026, 830 points; blog.cloudflare.com). The asset would be a resolver-comparison table: resolver, operator, jurisdiction, logging policy, blocking behaviour, DNSSEC support, and what changes for a user outside Belgium.

## How to build it

Table of eight public resolvers against six columns, sourced from each operator's own policy page. Half a day, and the logging-policy column is the hard part because operators publish it in prose.

**Effort:** about 5 hours.

## How it makes money

None. No VPN, privacy-tool or hosting affiliate exists in the portfolio, and a resolver table sells nothing to an Indian SMB.

## Pros

- The 2 January date gives a clean, dated hook that survives the news cycle
- Resolver choice is a question people re-ask every time a blocking story breaks
- The table is cheap and does not decay

## Cons

- No dev-infrastructure surface in the portfolio to carry it
- The audience is European, not Indian - a near-me or SMB site has no standing
- Every tech publication will write the explainer; the table is the only differentiated part

## The fix — what would make it worth building

Build it only if a dev-tools reference surface ever starts. Until then it is a table with no host.

## As a reusable asset

If this never becomes a page, it can still ship as a small free tool or reference table — the kind of thing someone uses once, then browses the rest of the library from. That is worth more than a dead card: a free tool earns the visit, the visit earns the signup, the signup earns the conversion later.

**Reusable as:** a public-DNS resolver comparison table (operator, jurisdiction, logging, DNSSEC, blocking), reusable as a standalone reference block inside any future dev-tools page

**Revisit after:** 2027-06-30

## Why this score

Revival 3: the table is genuinely useful and the 2 January date is real, but no site in the portfolio serves a developer-infrastructure audience, and an Indian near-me site has no standing on a Belgian court order.

## Carried from the Notion card

- **Compact keywords:** 1.1.1.1 belgium blocked; cloudflare dns belgium january 2027; best dns resolver privacy; is 1.1.1.1 blocked in my country; change dns server android. Demand evidence: none on file - no portfolio property ranks for DNS queries and no third-party volume figure was obtained this run, so none is printed. The demand signal is editorial only: 830 Hacker News points on 10 December 2026.
- **Data needed:** 1) Court order and Cloudflare's stated withdrawal date (2 January 2027) from blog.cloudflare.com, 10 December 2026. 2) Each resolver's operator, jurisdiction and logging policy from its own policy page. 3) DNSSEC and DoH/DoT support per resolver. 4) Whether any Indian ISP or regulator has issued comparable DNS direction - not checked this run, must be checked before any India framing.
- **Risk line:** Low. Report the Belgian court order as the court's action and Cloudflare's response as Cloudflare's statement. Do not describe any operator as logging or not logging without citing that operator's own policy page. Do not suggest a resolver as a way around lawful blocking.
- **Source trend:** https://news.ycombinator.com/front?day=2026-12-10 (2026-12-10)
- **Notion card:** https://app.notion.com/p/432d732a925f81deb3c1d2edadc482fb

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*

## Refresh log

**11 December 2026 - re-scored 23 to 28, WEAK to PARK, revival 3 to 4.** The story hardened into a date: Cloudflare stops serving 1.1.1.1 to Belgian IP addresses on 2 January 2027, after a Brussels court ordered DNS blocking of alleged piracy sites under a EUR 100,000-per-day penalty, and the item reached 1,079 points and 657 comments on the Hacker News front page on 10 December 2026. It is now a future-dated event rather than a policy note, which is worth a window and a revisit date. It stays parked for the same reason as before: a country-block check needs probe infrastructure the portfolio does not have. Revisit 28 December 2026, five days before the date.
