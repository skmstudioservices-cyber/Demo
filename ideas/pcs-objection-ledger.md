# The PCS objection ledger - every question challenged, and what UPPSC did about it

**Verdict given:** PARK · **Notion score:** 26/45 · **Revival score:** 4/10
**Tier:** T3 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 14 days

## Where it would live

examstatus. The objection window is the one part of the exam cycle where the Commission publishes a document and nobody indexes it.

## What it is

When UPPSC publishes the provisional key it also opens an objection window of roughly a week - in 2024 it closed on 30-31 December, in 2025 around 24-25 October. The ledger would record, cycle by cycle, how many questions drew objections, which ones were dropped or re-keyed in the final key, and how many marks that moved for a candidate who got them right. The asset is a two-cycle history plus a live window tracker.

## How to build it

Two tables and a countdown. The work is entirely in the data: pulling the provisional and final keys for 2024 and 2025 and diffing them question by question. That is 150 questions x 2 papers x 2 cycles, and it is doable by hand in an afternoon - but it is only worth doing if the final keys are still published, which is not confirmed. About 8 hours, most of it data.

**Effort:** about 8 hours.

## How it makes money

examstatus cutoff and result pages. A ledger is a credibility asset more than a traffic one - it is what makes the cutoff page citable.

## Pros

- Nobody in the portfolio, and almost nobody in the market, keeps a question-level record across cycles
- It would be the only source for 'how often does UPPSC re-key a question', which is a genuinely novel statistic.

## Cons

- UPPSC does not publish how many objections it received, so half the promised table cannot be filled
- The window is a week and the value decays to near zero once the final key is out
- Eight hours of manual diffing for a page that may never rank.

## The fix — what would make it worth building

Drop the objection-count column - it does not exist. Keep only the re-key count, which is computable by diffing the provisional and final keys, and publish it as a single sentence with a footnote rather than a page: 'UPPSC re-keyed N of 300 questions across the 2024 and 2025 prelims.' That sentence belongs inside the cutoff page, not on its own URL.

## As a reusable asset

**Reusable as:** A methodology footnote on the cutoff page, and a small reference table of re-keyed questions per cycle. Not a page.

**Revisit after:** 2026-12-15 - when the provisional key is expected, to check whether the final-key archive for 2024 and 2025 is still downloadable

## Carried from the Notion card

- **Compact keywords:** uppsc pcs answer key objection · uppsc final answer key 2025 · pcs prelims question dropped · uppsc answer key challenge last date. Demand evidence: no keyword tool was run in this session; no volume figure is printed.
- **Data needed:** Provisional and final answer keys for PCS Prelims 2024 and 2025 from uppsc.up.nic.in, plus the objection deadline from each notice. MISSING and not obtainable: the number of objections received per question.
- **Risk line:** Low. Report what the keys say; do not editorialise about the Commission's decisions or about any candidate's representation.
- **Source trend:** https://career.aglasem.com/psc/uppsc/answer-key (2026-10-27)
- **Notion card:** https://app.notion.com/p/42dd732a925f81d5b21ed6e27eaf4aa8

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
