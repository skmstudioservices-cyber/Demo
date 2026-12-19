# The MLFF priority list — which plazas go barrier-free first

**Verdict:** PARK · **Score:** 38/45 · **Revival:** 5 · **Tier:** T0 · **Type:** Portfolio asset
**Site:** tollplazanearme
**Notion:** https://app.notion.com/p/432d732a925f81ec85cdc3ecbcafa488
**Source:** Times of India, *High-traffic toll plazas to get priority for barrierless tolling* — https://timesofindia.indiatimes.com/india/high-traffic-toll-plazas-to-get-priority-for-barrierless-tolling/articleshow/136576189.cms

## What it is

NHAI's rollout order for multi-lane free-flow (MLFF) tolling puts city-limit and high-traffic plazas first, and two Bengaluru plazas are named. The asset is a ranked list: which plazas lose their boom barrier first, what a commuter should do differently at a barrier-free plaza, and what happens to the vehicle without a FASTag.

## Why it was parked this run

The build needs the plaza list, and the plaza list is the one thing the reporting does not carry in full. The news gives the principle (city-limit and high-traffic first) and two named Bengaluru plazas; the ranked national list is an NHAI document this run could not reach. A "priority list" with two rows and an inference is a worse asset than no asset — the first reader who knows their local plaza would catch it.

The window is 30 days and the underlying rollout runs into 2027, so parking costs little. The existing `mlff-penalty-calculator` build already covers the enforcement side.

## How to build it

8 hours. Get the NHAI plaza master (plaza ID, name, NH number, lanes, transaction volume) and the MLFF tender or circular listing the first tranche; join on plaza ID; rank by daily transactions; publish the top 50 with state, corridor and the nearest alternative plaza. Add the "no FASTag at a barrier-free plaza" explanation, which is the question the ranked list creates.

## How it earns

tollplazanearme plaza pages are the money surface: a commuter who looks up their plaza sees the MLFF status, the penalty rule and the corridor services (dhaba, puncture, rest stop) on mapsnearme. The ranked list itself is the link magnet that pulls the long tail of "is <plaza> barrier free yet" queries into the plaza pages.

## Pros

- Every row is a page that already exists, so the list is internal linking as much as content
- The rollout will generate repeat searches for two years
- The penalty calculator is already built and links naturally
- NHAI publishes the data; nothing needs scraping

## Cons

- The ranked list is not public in the form the page needs
- Barrier-free plazas change behaviour, so the page needs a "what to do" half that is easy to get wrong
- The window (30 days) is shorter than the rollout, so the page is only the first edition
- Brand-safety-neutral but legally careful: never state that a named plaza is non-compliant

## The fix

Ship it as a **plaza status lookup** rather than a ranked list: the reader enters their plaza and gets one of three states — barrier-free, barrier-free by <quarter>, or not on the list — with the source document and its date. The ranking is a nice-to-have; the status is the search.

## reuse_as

A free "is my toll plaza barrier-free?" checker with the FASTag-penalty arithmetic beside it — one field, one answer, and it feeds the existing penalty calculator.

## Revisit after

2027-01-10 — after the first MLFF tranche is notified, when the plaza list should be public.

## Keywords

mlff toll plaza list, barrier free toll plaza india, which toll plazas are barrierless, mlff rollout 2027, toll plaza without boom barrier, fastag barrier free plaza. No third-party volume obtained this run.

## Data needed

NHAI plaza master (ID, name, NH, lanes, transactions); the MLFF first-tranche circular or tender; the current FASTag penalty rule already used by `builds/tools/mlff-penalty-calculator/`.

## Risk

Low. Attribute the rollout order to NHAI; never describe a named plaza's compliance status without the NHAI document, and never imply a concessionaire is delaying.

## Re-scored 19 December 2026

Tied at 38/45 with the GMP audit and lost the tie-break, not the argument. The reason is data shape: the two named priority plazas have no completion date, so the page's only live number would be a queue-time estimate the reader supplies. The GMP audit computes from eight answers the reader already knows. Revival 6/10 stands; re-read it when NHAI publishes a plaza-by-plaza notification rather than a reported priority list.
