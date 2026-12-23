# The exposure ranking board - which of the 30+ near-me sites an AI answer reaches first (internal, mapsnearme)

**Verdict:** PARK · **Original score:** 33/45 · **Revival:** 6/10 · **Tier:** T4 · **Window:** 365 days
**Notion card:** https://app.notion.com/p/423d732a925f81e9a86af7bbf6d81232 (the (a) half of the "Near me is AI-proof" card)
**Source trend:** https://www.theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites (22 Dec 2026)

## Where it would live

Nowhere public. An internal board inside the portfolio's own dashboards, refreshed monthly, used to decide which site gets the next template fix.

## What it is

The same exposure arithmetic as the public calculator, run across the whole near-me network at once: for each of the 30+ sites, take its Search Console impressions and clicks for the last 28 days, estimate the local-intent share of its query set from the Queries tab, and compute the exposed share and the clicks at risk. Sort by clicks at risk. The output is one ranked list: "these six sites carry 80% of the portfolio's AI exposure, fix these first".

## How to build it

1) Pull 28-day impressions, clicks and the top 1,000 queries per property from the Search Console API — 40 properties, one script, paginated. 2) Classify each query as local-intent with a lexical test: contains "near me", "nearby", "open now", a pincode, or a district name from the OSM extract. 3) Apply the exposure formula with the same three weighted click-loss studies the public page uses. 4) Render as a table in the existing internal dashboard, with the classification rule printed so the numbers can be argued with. 5) Schedule monthly. About 14 hours for the first build, 2 hours a month after.

**Effort:** 14 hours.

## How it earns

Nothing directly. It earns by ordering the portfolio's build queue: the near-me network is roughly 50 sites on one template, and a template change costs the same whether it is applied to the exposed six or the protected forty-four.

## Pros

The data already exists — Search Console is authorised and the properties are verified. The arithmetic is identical to the public build, so the two never disagree in public. It converts a 50-site network from an intuition into a ranking.

## Cons

The lexical local-intent test will misclassify: "bank holidays near me" is informational even though it contains "near me". Internal only, so it earns no links and no traffic. It needs a classification rule good enough to defend, which is the real work — not the arithmetic.

## The fix

Do not start with all 40 properties. Start with the six that carry the most impressions (toiletsnearme at 33,294 impressions in the 31 Oct – 27 Nov 2026 audit is the obvious first), hand-classify 200 queries per site to validate the lexical rule, and only then automate. A wrong classifier is worse than no board.

## Reuse as

A one-page "portfolio exposure" table inside the internal dashboard, and the classifier itself reused for any future intent split — the same query-labelling function serves the exam-status sites ("result near me" vs "when is the result") and the pincode pages.

## Revisit after

2027-01-15 — after the public calculator has a month of real usage and the template fixes from the 30 Nov audit have landed.

## Revival reason

6/10 - the arithmetic and the data are both ready, so this is not blocked on research. It is blocked on a classifier that can be defended, and on there being no public payoff. Worth building the week the portfolio next touches the near-me template anyway.

## Keywords

None. Internal asset, no search surface. The public keywords live on the shipped calculator (`local-search-click-share`).

## Data needed

1) Search Console API: 28-day impressions, clicks and top queries per property, 40 properties. 2) A district and locality name list — reuse the OSM extracts already behind the near-me sites. 3) The three weighted click-loss rates and the five local AI Overview rates, as printed on `builds/tools/local-search-click-share`.

## Risk

Low, with one trap: presenting a lexical intent split as a measured one. Every internal number needs the classification rule printed beside it, and no internal figure should ever be quoted publicly as if it were a study.
