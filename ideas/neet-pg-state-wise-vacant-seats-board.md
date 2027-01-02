# NEET-PG 2026 state-wise vacant seats board (examstatus)

**Verdict:** WEAK · **Original score:** 30/45 · **Revival:** 5/10 · **Tier:** T0 (breaking)
**Status:** Parked — scored inside the 2 January 2027 build run
**Notion card:** not created — a derivative of the 2 Jan 2027 NEET-PG cut-off card, scored and dropped in the same run
**Source trend:** https://theprint.in/india/education/neet-pg-cut-off-lowered-again-why-20000-pg-medical-seats-have-few-takers/3141973/ (1 Jan 2027)

## Where it would live

examstatus — `/neet-pg-2026-vacant-seats/`, a state-by-state table of unfilled PG seats after Round 2.

## What it is

A state-wise board of the ~20,000 postgraduate medical seats vacant after two rounds of counselling, with the clinical / non-clinical split and the government / private split per state.

## How to build it

Pull the MCC Round 2 seat matrix and the state counselling authority matrices, reconcile against the PTI national figures, and publish one row per state. **10 hours** — the reconciliation is the work, not the table.

## How it earns

examstatus seat and counselling pages → the board → the college-prediction money page.

## Pros

- The national number (~20,000 vacant) is loud and dated; a state split would be the most-linked table of the week.
- The reader is the exact examstatus buyer: a candidate deciding where to register.

## Cons

- **The state split is not public.** Every report carries only the national figure and the ~12,000 All India Quota / ~8,000 state split (PTI, 25 Dec 2026). No state-level table has been published.
- Publishing a derived state split would be inventing numbers on a page that lives or dies on being checkable.
- The 2 January 2027 build run spent its hours on the cut-off gap checker, which answers the same reader's next question with data that does exist.

## The fix

Wait for the Round 3 allotment result on 9 January 2027 and the Round 3 seat matrix, which MCC publishes per college. Build the board from that matrix — it is a real published source — rather than from an estimate. Do it as a table inside the existing cut-off page, not as a new page.

## reuse_as

A free "which states still have seats" reference table — state | seats vacant | clinical / non-clinical | government / private | source | read date — refreshed after each counselling round and reusable every year.

## revisit_after

2027-01-09 — after the MCC Round 3 allotment result publishes the seat matrix.

## Keywords

neet pg 2026 vacant seats state wise; neet pg round 3 vacant seats; neet pg 2026 seat matrix; which states have vacant pg seats; neet pg 20000 vacant seats

## Data needed

MCC Round 3 seat matrix (per college, per state), the Round 2 allotment and resignation notices, and the state counselling authority matrices. Nothing state-level is published as a single table; it must be assembled from the matrices themselves.

## Risk

Medium. Never publish an estimated state split as fact. Attribute the national ~20,000 and the 12,000 / 8,000 split to PTI, 25 Dec 2026. No claim that a seat is available — a matrix entry is not an allotment.
