# One-third negative marking - the single calculator every UP exam shares

**Verdict given:** PARK · **Notion score:** 32/45 · **Revival score:** 7/10
**Tier:** T4 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 365 days

## Where it would live

skmtools, with examstatus as the second home. The arithmetic is a tool, not a page about one exam - and skmtools is where the portfolio puts calculators that print their own working.

## What it is

UPPSC, UP Police, UPTET and most UP state papers use the same penalty: one-third of a question's marks deducted for a wrong answer, nothing for a blank, and four options per question. That makes the expected value of a blind guess exactly zero and the break-even accuracy exactly 25% on every one of them, whatever the paper's total. A single page takes four inputs - questions, marks per question, options per question, negative fraction - and returns the score, the guess EV, the break-even accuracy and the accuracy needed for a target. The paper pattern is a dropdown, not a new page.

## How to build it

Reuse the arithmetic already written for the PCS board: score = c x (M/Q) - w x (M/Q) x k; EV = (1/o) x (M/Q) - ((o-1)/o) x (M/Q) x k; break-even p = ((o-1)/o) x k; required p = (S/A + (M/Q)k) / ((M/Q)(1+k)). Four inputs, one dropdown of six exam patterns, no external data. About 4 hours including the pattern table.

**Effort:** about 4 hours.

## How it makes money

skmtools audit enquiry is the wrong offer for an exam reader. The money is examstatus's result and cutoff pages plus the alert list, so the tool belongs there with a skmtools mirror for the brand. Ads on the result pages, not on the tool.

## Pros

- One build serves every one-third-negative paper in the state, so it does not decay when one exam cycle ends
- The 25% break-even result is quotable in one line and true for all of them
- No data to refresh, ever.

## Cons

- No single keyword owns it - the searches arrive per exam ('uppsc negative marking'), so a generic page ranks for none of them
- It also competes with the PCS board that already does the PCS version better.

## The fix — what would make it worth building

Do not make it a standalone generic page. Make it the shared engine behind the per-exam pages: the PCS board, the UP Police board and the UPTET board each keep their own URL and keyword, and each links to the others through a pattern table. One calculator, three doors.

## As a reusable asset

**Reusable as:** A reference table of negative-marking rules by UP exam, with the calculator as the free tool above it. The table is the linkable object; the calculator is the reason to stay.

**Revisit after:** 2027-01-15 - after the PCS Mains cycle opens, when a second UP exam board can be built on the same engine

## Carried from the Notion card

- **Compact keywords:** uppsc negative marking 1/3 · negative marking calculator up exam · uppsc prelims marks calculation · up police negative marking · uptet negative marking · kitne question attempt kare. Demand evidence: no keyword tool was run in this session; no volume figure is printed.
- **Data needed:** Per-exam pattern only: questions, total marks, options per question, negative fraction, qualifying rule. All four come from each Commission's own advertisement PDF - UPPSC A-1/E-1/2025 Appendix 2 for the PCS rows. No third-party data needed.
- **Risk line:** Low. Arithmetic on published rules. The one trap is printing an expected cutoff next to a score - do not; UPPSC does not release prelims cut-offs.
- **Source trend:** https://www.sarkaridisha.com/wp-content/uploads/uppsc-pre-advt-2025.pdf (2025-02-20)
- **Notion card:** https://app.notion.com/p/42dd732a925f81d5b21ed6e27eaf4aa8

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
