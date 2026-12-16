# If the repo goes to 6.00% on 4 December — the EMI delta table by loan size

**Verdict:** PARK · **Original score:** 40/45 · **Revival:** 4/10 · **Tier:** T0 · **Window:** 10 days (closed)
**Notion card:** https://app.notion.com/p/423d732a925f817ebe69e46b27bb10f5
**Source trend:** https://www.rbi.org.in/ (RBI monetary policy statement, 4 December 2026)

## Where it would live

skmtools, as a loan-size ladder — ₹20 lakh, ₹30 lakh, ₹50 lakh, ₹75 lakh, ₹1 crore — priced before and after the 4 December 2026 repo move.

## What it is

A pre-MPC card written to publish the moment the repo decision landed: a five-row table of EMI before and after, by loan size and tenure. The MPC happened, the repo went from 5.50% to 6.00%, and the SBI Reset Board now carries the borrower-level consequence with real published rates.

## How to build it

3 hours. Five principals × three tenures, one EMI formula. It was cheap; it is now redundant.

**Effort:** 3 hours.

## How it earns

Mid. The same skmtools audit enquiry path as the reset board, but the search demand for "EMI after repo hike" was concentrated in the 48 hours after 4 December and is now being answered by the SBI-specific page.

## Pros

- The strongest keyword shape in the portfolio: a dated number and a decision attached to it
- A loan-size ladder is a useful preset layer on any EMI calculator

## Cons

- The window closed on 14 December 2026 — ten days after the decision
- The SBI Reset Board supersedes it with actual published benchmark rates rather than an assumed pass-through
- Two pages answering the same query split their own authority

## The fix

Do not ship it as a page. Fold the loan-size ladder into the reset board as a row of one-tap presets, so a reader can jump to their own principal instead of typing it.

## Reuse

**reuse_as:** A preset row (₹20L / ₹30L / ₹50L / ₹75L / ₹1Cr) on the SBI Reset Board.

**revisit_after:** 2027-02-10 (the 3–5 February 2027 MPC, where the ladder becomes a pre-written page again)

## Keywords

emi after repo hike calculator | home loan emi increase 50 bps | emi on 50 lakh after repo rate hike | repo rate hike emi table

## Data needed

Nothing new — the formula and the presets. The reset board already carries the rates.

## Risk

Arithmetic only. The card was written against an assumed pass-through, which is why it must not ship as a forecast: the actual pass-through differed by benchmark, and that is the story the reset board tells.

## Revival score

**4/10** — a good card beaten by a better one. It comes back at the next MPC as a preset layer, not as a separate page.
