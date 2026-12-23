# AI's electricity bill, India edition — data-centre load against state peak demand (bharatlive, PARK)

**Verdict:** PARK · **Original score:** 27/45 · **Revival:** 4/10 · **Tier:** T4 · **Window:** no expiry
**Notion card:** https://app.notion.com/p/43fd732a925f81349184eb5480ae52fc
**Source trend:** https://news.ycombinator.com/front?p= (Hacker News front page, 22 December 2026, linking a study reporting that AI is worse for the climate than previously known)

## Where it would live

bharatlive, the India open-data wall — as one board among several, not as a site. Nothing else in the portfolio is close.

## What it is

The study that topped Hacker News on 22 December 2026 argues the climate cost of AI is higher than earlier estimates. The portfolio cannot host that argument, but it can host the number an Indian reader actually wants: how much electricity the data centres behind AI draw, state by state, against that state's peak demand. Two columns, both dated, one derived percentage.

Deliberately not an anti-AI piece and not a defence of AI. A board of published numbers.

## How to build it

1) Pull CEA's state-wise peak demand and installed capacity for the latest published month, with the report date. 2) Pull whatever data-centre capacity figure has an official source — MeitY, CEA, or a state industrial policy — and mark every state where the only figure is a press release as "estimate". 3) Compute one derived line per state: data-centre load as a percentage of peak demand. 4) Print the study's own per-query figure once, with its assumptions, and never extrapolate it to an Indian state.

**Effort:** 10 hours, nearly all of it finding official Indian data-centre capacity numbers.

## How it earns

Nothing. bharatlive is a brand surface; there is no money page behind an energy board.

## Pros

The derived percentage is genuinely quotable and nobody publishes it as one table. Both halves of the ratio are official and dated. It survives the news cycle completely, which makes it a better long-run asset than most T0 work.

## Cons

Angle fit 2/5 — bharatlive is a general open-data wall, not an energy site, so the board would be one of dozens with no audience of its own. The Indian data-centre capacity figures are the weak link: much of what circulates is a consultancy estimate repeated by press releases, and mixing an estimate with a CEA number in the same column would be dishonest. No purchase intent at all.

## The fix

Wait for an official state-wise data-centre capacity publication, or narrow it to the one state that publishes its own — Maharashtra and Tamil Nadu both have industrial policies that name capacity. A single-state board with one official number beats a 28-state board built on consultancy estimates. Re-score to 7 the moment a CEA or MeitY series exists with a date.

## Reuse as

A single reference table: **"installed power capacity by state, latest official month"** — useful on its own, needs no AI angle, and is the row a journalist lifts whenever a data-centre announcement lands.

## Revisit after

2027-03-31 — by then the fiscal-year capacity series and any new MeitY data-centre policy should be published, and the AI-energy story will have a second wave with the summer demand peak.

## Keywords

ai data centre power consumption india | data centre electricity demand maharashtra | ai energy use per query. No volume source was obtained on 23 December 2026 and no figure is printed.

## Data needed

The 22 December 2026 study's own per-query and per-training-run energy figures, with its assumptions — the paper itself was not read on this run, so no number is quoted. India side: CEA state-wise peak demand and installed capacity for the latest published month; a data-centre capacity figure per state with an official source, or an explicit "estimate" label. Every cell needs its own dated source.

## Risk

Climate and energy claims are contested and easy to overstate. Any per-query figure must name the study, its date and its assumptions, and must never be extrapolated from a global average to an Indian state. Do not turn the board into an anti-AI argument, and do not present a consultancy estimate as a government figure.
