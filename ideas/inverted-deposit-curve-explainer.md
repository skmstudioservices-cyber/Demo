# Why SBI's five-year pays less than its two-year — the inverted deposit curve, explained

**Verdict:** WEAK · **Original score:** 24/45 · **Revival:** 2/10 · **Tier:** T3 · **Type:** Portfolio asset · **Effort:** 3h · **Window when live:** 90 days

**Where it would live:** nowhere as a page. As one chart inside `builds/tools/sbi-777-day-fd-calculator/`, where the numbers already are.

## What it is

A static explainer on the odd shape of SBI's card after 15 December 2026: the two-year to under-three-year deposit pays 6.65%, the three-to-five-year pays 6.30%, and the five-to-ten-year pays 6.05% (Economic Times, 15 December 2026). The bank pays less for longer money. The article would explain why — that a bank expecting rates to keep rising does not want to lock in a long liability at today's price, and that deposit competition is concentrated at the short end where liquidity is tight.

## How to build it

Three hours: one table, four paragraphs, one chart. The chart is the only part with any value in it.

## How it earns

It does not. An explainer with no tool and no transaction has no conversion path on a tools hub, and no affiliate reading works from "why is the curve inverted".

## Pros

- The inversion is genuinely strange and a reader who notices it deserves an answer
- Every number is already sourced and dated in the shipped calculator
- Cheap to write

## Cons

- No numeric spine of its own: every figure in it is a figure the calculator already prints, so it competes with the calculator for the same query
- skmtools is a tools surface, not a finance blog — angle fit 2/5, and a portfolio with 84 sites has no shortage of places to publish prose
- Business desks wrote the rate story on 15 December; an explainer lands third
- "Why" questions about RBI intent invite interpretation that has to be attributed carefully, for a page that will earn nothing

## The fix

Do not write it. Ship the chart: one inline SVG in the calculator plotting card rate against tenor, with the two special schemes marked as points off the curve. It shows the inversion in a single line, needs no words, and takes twenty minutes.

## Reuse as

An inline SVG rate-curve chart inside the calculator — tenor on the x-axis, card rate on the y-axis, the 444-day and 777-day schemes plotted as labelled points above the line. That is the whole idea, and it belongs in the tool.

## Why it is weak

The story is in the numbers the tool already computes, and the only part worth keeping is a chart that takes twenty minutes inside the tool. A page around it would be a third deposit page in one week, on the site with the weakest Search Console footprint in the portfolio.

## Revival

**2/10** — as a page, never. The chart ships with the calculator's next refresh, at the February 2027 MPC, and the article does not.

**Revisit after:** never as a page

## Keywords

`why is 5 year fd rate lower than 2 year` · `sbi fd rates by tenure` · `inverted yield curve fixed deposit india` · `fd rate 3 years less than 2 years`. Demand evidence: none obtained this run; no volume figure is printed.

## Data needed

SBI's full card table by tenure, 15 December 2026 — already in `builds/tools/sbi-777-day-fd-calculator/index.html`. Nothing new.

## Risk

Low. Pure explanation of published rates, no advice. The one hazard is over-explaining the RBI's intent — attribute any interpretation of why the curve inverted, or leave it out.

## Source trend

https://economictimes.indiatimes.com/wealth/invest/sbi-hikes-fd-interest-rates-by-up-to-30-bps-from-today-december-15-2026-introduces-sapta-nidhi-777special-deposit-scheme/articleshow/136746952.cms (published 2026-12-15)

## Notion

https://app.notion.com/p/438d732a925f8177b316d6badb1dad38

---

*Filed by Newsjack Radar on 16 December 2026. A parked idea is not a discarded idea; the record is the asset.*
