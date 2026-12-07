# DoorDash's 274 million accounts - a breach decoder with no breach index and no Indian exposure

**Verdict given:** WEAK · **Original score:** 19/45 · **Revival:** 2/10
**Tier:** T0 · **Window:** 7 days · **Type:** New niche · **Notion:** https://app.notion.com/p/42fd732a925f81c3bbe8e4b751734845

## Where it would live

NO FIT, and the miss is structural rather than editorial. DoorDash does not operate in India, the portfolio holds no US consumer surface, and a 'was I in the breach' page needs a licensed breach index - the same blocker that killed every previous breach-checker proposal in this library.

## What it is

DoorDash notified users about a breach affecting 274 million accounts; the story reached the Hacker News front page on 7 December 2026 (87 points, 21 comments) with the framing 'were you notified?', which is itself the finding - many users were not sure. The asset would be a breach-notice decoder: what a notice must tell you, what to check, and what to do in the first hour.

## How to build it

A static decoder is 3 hours and would be a rewrite of every other decoder. A checker needs the HIBP-style index, a licence or an API, and a domain with standing - which is the whole problem.

## Effort

3 hours.

## How it earns

None. A US delivery app's breach does not route to any Indian money page the portfolio holds.

## Pros

- An enormous, unambiguous number (274 million) and a named company
- The 'were you notified?' framing is a genuinely useful consumer question
- A decoder page is cheap to write

## Cons

- No Indian exposure to count and no Indian audience for the query
- No breach index, so no checker - only another article
- Breach stories attract security readers, and the portfolio has no security surface
- Every outlet writes the same decoder within a day; there is no cut to own

## The fix

None that fits this portfolio. A breach checker is a product with a data licence behind it, not a page. Recorded so the shape is not re-proposed as a page for a fifth time.

## Reuse as

Nothing that survives without a breach index. The only reusable part is the first-hour checklist (change the password, revoke sessions, check recovery address), which belongs inside an existing security page, not on its own.

## Revisit after

never - the blocker is a licensed breach index and an Indian audience for a US breach, and neither is coming from a content page. Re-proposing it would be the radar failing to learn.

## Revival score

2/10 — Do not build it as a page. The blocker is structural, not editorial.

## Keywords

doordash data breach / was my email in the breach / data breach check india / how to check if my data was leaked — demand evidence: none measured on file for this query set. No third-party volume figure is claimed.

## Data needed

DoorDash's own notification to users (reported on Hacker News, 7 Dec 2026). The notice text itself was not read this run; no Indian user count has been published by anyone.

## Risk

4/5. Report only as DoorDash's own notification, never as an accusation, and never state an Indian user count because nobody has published one. A wrong 'you are affected' answer is worse than no page.

## Source trend

https://duffalo.com/hn (2026-12-08 sweep)
