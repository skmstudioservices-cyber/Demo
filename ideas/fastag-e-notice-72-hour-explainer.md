# The 72-hour e-notice — what happens when your FASTag fails at a barrier-less plaza

**Verdict given:** BUILD NEXT · **Original score:** 36/45 · **Revival:** 7/10
**Tier:** T1 · **Window:** 30 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/426d732a925f81a39361dcdac511117d

## Where it would live

tollplazanearme — the same site as the penalty calculator, and the natural second page of the cluster.

## What it is

An explainer with one small decision aid: given what went wrong at the plaza (low balance, dead tag, unreadable plate, both unreadable), it returns which route you are on and what you owe inside and after 72 hours.

## How to build it

Reuse the hazard-gate design and the MLFF data table from builds/tools/mlff-penalty-calculator. The new part is a four-option selector and a timeline: notice issued, 72 hours, double rate, VAHAN restriction after 15 days. Link the penalty calculator as the escalation.

## Effort

4 hours.

## How it earns

tollplazanearme plaza pages -> FASTag issuer affiliate or recharge link. Secondary: mapsnearme fuel listings.

## Pros

- The penalty calculator already exists, so this is a four-hour sibling, not a new build
- It answers the question the calculator raises: am I on the 1x path or the 6x path
- The 72-hour rule is dated and published (fee rules amendment, in force 17 March 2026)

## Cons

- It is a guide, not a tool, so it earns links more slowly than a calculator
- The rules are administrative and can change without a press release
- It must avoid becoming payment advice — no third-party payment links

## The fix

Build it as a decision aid, not an essay: four inputs, one answer, then the explanation. Point only to Rajmargyatra, the issuer bank app and NHAI.

## Keywords

fastag insufficient balance penalty · fastag not detected toll · e notice fastag 72 hours · how to pay pending toll · fastag blacklisted

## Data needed

The 72-hour e-notice rule and the doubling after it (PIB Chandigarh, 25 June 2026; Indian Express, 1 May 2026); the distinction MoRTH draws between a failed transaction and established evasion (Indian Express, 27 November 2026); the 5x penalty (MoRTH release, 27 November 2026).

## Risk

Point only to official channels. No third-party payment links, no 'pay your toll here'. Never call a driver an evader.

## If it ships as a tool instead

a four-input decision aid inside the toll plaza pages, or a free checker for 'which route am I on'

## Revisit

2026-12-06 (build once the penalty calculator is live and can feed it traffic)

## Source trend

https://www.ndtv.com/india-news/hiding-number-plates-to-skip-toll-a-rs-100-toll-could-cost-you-rs-600-12387192

_Parked 29 November 2026 during the MLFF penalty build, which shipped as `builds/tools/mlff-penalty-calculator/`._
