# The health-insurance rejection ledger — 1.35 crore claims repudiated in five years, an 8.67% share, and no insurance site to hold it (NEW NICHE, PARK)

**Verdict:** PARK · **Original score:** 33/45 · **Revival:** 5/10 · **Tier:** T0 · **Window:** 30 days
**Notion card:** https://app.notion.com/p/43ed732a925f81a1a1fecb39c6f1003b
**Source trend:** https://indianopinion.org/today-in-india-22-december-2026/ (22 December 2026, reporting Finance Ministry data placed before the Lok Sabha)

## Where it would live

Nowhere yet. The nearest surface in the portfolio is `medicalshopnearme`, which answers where a pharmacy is — not what a policy excludes. There is no insurance or claims site, and inventing one to host this would be the tail wagging the dog.

## What it is

Health insurers in India repudiated more than 1.35 crore claims between FY22 and FY26, about 8.67% of the 15.56 crore claims reported in the period, per Finance Ministry data placed before the Lok Sabha and reported on 22 December 2026. Repudiations rose from 16.37 lakh in FY22 to 31.08 lakh in FY26, after peaking at 36.40 lakh in FY24. The ministry's stated reasons were exclusions, waiting periods and fraud.

The asset is not the article about that number. It is the lookup underneath it: a table that takes the reason the insurer gave and returns the clause in the policy wording that usually produces it, the document the insurer should have asked for, and the escalation step with its deadline.

## How to build it

1. Pull the **primary** Lok Sabha reply, not the digest that reported it, and date it. Every figure on the page carries that date.
2. Pull IRDAI's annual report claim tables for the cross-check, and say when the two sources disagree.
3. Build the exclusion-clause map from the IRDAI (Health Insurance) Regulations wording, quoting clause numbers.
4. Render three tables: five-year series, reasons to clause, and the first-seven-days checklist.

**Effort:** about 7 hours. The primary-source pull is 30 minutes of it and is the part that must not be skipped.

## How it earns

Nothing today. On a health-claim surface it is a top-of-funnel reference page routing to a claim-document checklist and lead-gen for ombudsman filing help.

## Pros

A five-year series with a rising trend is quotable in one sentence, which is the whole test for a linkable asset. The reasons the ministry gave are themselves the search demand — people are already typing 'why was my claim rejected'. The FY22-to-FY26 doubling is the story in two figures.

## Cons

Angle fit 2/5: no host. The source read on 22 December was a digest, so the primary is unverified. Health and money rules apply, so every line needs a 'not advice' frame, which makes the page slower to write than it looks.

## The fix

Pull the primary answer and the IRDAI tables first. Then choose the form: a table needs a host with insurance standing; a tool does not. As a tool — pick your rejection reason, get the clause and the escalation step — it can live on `skmtools` without claiming to be insurance advice, which is the version with a future.

## Reuse as

A claim-rejection reason checker: fixed list of reasons in, clause plus document plus escalation step out. No advice, no outcome prediction, no settlement-ratio claim of our own.

## Revisit after

2027-02-15 — or sooner if a health or claims surface is stood up.

## Keywords

health insurance claim rejected what to do | health insurance claim settlement ratio 2026 | health insurance claim rejection reasons india | irdai claim repudiation data | health policy claim not paid complaint | insurance ombudsman complaint process. No volume claim: no named volume source was obtained on 22 December 2026.

## Data needed

Finance Ministry reply, Lok Sabha, reported 22 December 2026: 1.35 crore repudiated, 8.67% of 15.56 crore reported; 16.37 lakh (FY22), 36.40 lakh (FY24), 31.08 lakh (FY26). Plus IRDAI Annual Report claim-paid tables and the exclusion clauses from the IRDAI (Health Insurance) Regulations.

## Risk

Report as Finance Ministry data, attributed to the ministry reply, never as our own finding. Name no insurer and no individual. Not legal or financial advice, and the page must say so in the first screen.
