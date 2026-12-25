# One Wi-Fi frame: the Broadcom WPS flaw in Askey RTF3505VW routers — the model table nobody can build for India yet (NEW NICHE, WEAK)

**Verdict:** WEAK · **Original score:** 22/45 · **Revival:** 2/10 · **Tier:** T0 · **Window:** 4 days
**Notion card:** https://app.notion.com/p/441d732a925f81d3bad6f5ab2d5d3d50
**Source trend:** https://news.ycombinator.com/front?day=2026-12-25 (2026-12-25)

## Where it would live

No host. The nearest existing idea is mediatek-mtwifi-router-model-lookup, itself parked with a revisit of 31 March 2027.

## What it is

A model-by-model table of routers with a known WPS pre-authentication weakness, one row per model with the researcher's write-up and date. Today it has one row: Askey RTF3505VW (Movistar, Spain).

## How to build it

Transcribe the researcher's affected list and link the write-up; no exploitation steps. 2 hours, but the table has one row.

**Effort:** 2 hours.

## How it earns

Nothing. A vulnerability table has no local buyer and no affiliate path that is not a security upsell.

## Pros

- A clean, dated researcher write-up with a single-frame attack that is easy to state in one sentence
- Fits the same 'is my device affected' shape as the parked router-model lookup

## Cons

- Angle fit 1/5 — no security site in the portfolio
- No Indian router model confirmed affected
- One-row table is not an asset

## The fix

Merge into mediatek-mtwifi-router-model-lookup as a second row when an Indian model list exists. Revisit 31 March 2027.

## Reuse as

A 'is my router on the list' model lookup that takes a model string and returns affected / not listed / no data.

**Revisit after:** 2027-03-31

## Keywords

broadcom wps exploit | askey rtf3505vw | wps vulnerability router | is my router vulnerable to wps | router wps pin exploit - demand evidence: no volume figure claimed; no named volume source obtained on 25 Dec 2026. Heat evidence only: 25 points / 1 comment on the Hacker News front page, 25 Dec 2026.

## Data needed

The published exploit write-up and repository linked from Hacker News, 25 Dec 2026 (github.com/ionavel): affected model Askey RTF3505VW (Movistar, Spain), the Broadcom WPS implementation, the pre-authentication single-frame mechanism as described by the researcher. No Indian ISP or router model list obtained.

## Risk

No Indian router model is confirmed affected. Never publish exploitation steps; link the researcher's write-up. Do not name a model as vulnerable beyond the researcher's own list.

---

*Revival score 2/10 — 2 - one model, one foreign ISP, one researcher's post. There is no Indian router model list, so the honest page is a single row. Fold it into the parked router-model-lookup idea when a list exists.*
