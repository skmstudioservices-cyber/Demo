# Section 301 docket tracker - how many comments actually got filed, and by whom

**Verdict given:** WEAK · **Notion score:** 22/45 · **Revival score:** 3/10
**Tier:** T2 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 50 days

## Where it would live

NO FIT. The audience is a few thousand trade lawyers and lobbyists, and no portfolio site - near-me facilities, pincode pages, exam trackers, visibility tools - has any standing with them. Forcing it onto examstatus or skmtools would be a category error.

## What it is

A daily count of comments on docket USTR-2026-0731 with the filer list and the sector split, plus the witness list for the 25 January 2027 hearing. The number is the story: how many companies bothered, and which sectors showed up.

## How to build it

A scheduled pull from the regulations.gov v4 API on the docket id, a count and a filer table, and a cron refresh. Six to eight hours of work, but it needs a home domain and a daily job that outlives the session.

**Effort:** about 8 hours.

## How it makes money

Nothing direct. It would be a link magnet feeding the calculator and a trade-lawyer newsletter at Rs 2,000 a month - a business that needs a list this portfolio does not have.

## Pros

- The count is genuinely untracked; nobody is publishing 'how many comments were filed on India'
- regulations.gov has a clean public API, so the data is cheap
- It is a running number, which is the strongest shape for a daily return visit

## Cons

- The asset's whole life is about 40 days - it dies when the docket closes on 5 January 2027
- No host site, no audience, and no buyer; the reader is a lobbyist, not a consumer
- Naming filers invites a dispute over how their positions are characterised
- A 40-day page cannot repay a domain and a cron job

## The fix - what would make it worth building

Do not build it standalone. If the calculator's domain exists and the alert list grows, add the comment count as a single line on the tariff timeline page - a sentence, not a product.

## As a reusable asset

**Reusable as:** A running-count strip: 'N comments filed, M sectors, last updated HH:MM'. The component ports to any public docket (environmental clearances, consultation papers) where the portfolio already has a page.

**Revisit after:** never as a standalone page; the component is reusable, the asset is not

## Revival score: 3/10

Reason: A 40-day running count with no host site, no audience and no buyer. The component is worth keeping; the page is not. Not a kill only because the running-count strip ports to any public docket the portfolio already covers.

## Carried from the Notion card

- **Compact keywords:** ustr-2026-0731 comments; section 301 india docket; who testified section 301 hearing; us tariff india public comments. Demand evidence: none on file, and none expected - this is a policy-insider query set with no measurable consumer volume.
- **Data needed:** regulations.gov API v4, docket USTR-2026-0731 (written comments) and USTR-2026-0741 (requests to appear), both named in the Federal Register notice of 3 December 2026; hearing date 25 January 2027, USITC, 500 E Street SW.
- **Risk:** Filers are public record, but summarising a company's position as fact is a defamation risk. Report counts and titles, quote the docket text only, never characterise an argument.
- **Source trend:** https://www.federalregister.gov/documents/2026/12/03/2026-24550/notice-of-determination-and-request-for-comments-concerning-proposed-action-in-the-section-301 (2026-12-03)
- **Notion card:** https://app.notion.com/p/42dd732a925f81c48c34f20deff623a0
