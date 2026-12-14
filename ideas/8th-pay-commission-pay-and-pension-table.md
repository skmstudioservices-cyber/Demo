# 8th Pay Commission — what your salary and pension actually become

**Verdict given:** PARK (by this run's build decision, card left in Draft) · **Notion score:** 39/45 · **Revival score:** 7/10
**Tier:** T1 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 140 days

## Where it would live

**No host today.** The card marks it NEW NICHE: a policy-money surface that does not exist in the portfolio. The nearest credible first home is `skmtools`, which already carries calculators and a business-visibility audit, but a central-government pay calculator there is a mismatch of audience — skmtools sells to an Indian small business, not to a 48.54 lakh-strong employee base.

The 5 December 2026 portfolio says the same thing in one line: pure macro stories belong on the tools cluster or in the new-niche radar, never forced onto a near-me site. This is the third 8th-CPC card in the pipeline and the second to be parked, which is the log telling us something about the fit, not the arithmetic.

## What it is

Seven decisions on the 8th Pay Commission are still pending (Mint, 13 December 2026) and the report is due 3 May 2027, eighteen months after the commission was constituted on 3 November 2025. Meanwhile five different fitment factors are circulating, each with a named proposer: 1.83 from JPMorgan and Axis Bank, 1.5 as MOFSL's base case, 3.833 from the NC-JCM Staff Side, 4.00 from BPMS and 3.61 from the Ministerial Staff Association.

The asset would be one page that takes a reader's 7th CPC pay level and basic pay and prints, side by side and each attributed, what their revised basic, monthly increase and pension become under every proposed factor — plus the DA-adjusted figure, since DA was 63% effective 1 July 2026 and a 68% revision from January 2027 is projected on the October 2026 AICPI-IW reading of 156.7 (Mint, 7 December 2026; label it a projection).

## How to build it

1. Load the 7th CPC pay matrix, levels 1–18, as a data table. This is the bulk of the work and it is a Data Collector job, not a design job.
2. One input: pay level and basic pay. Output: a row per proposed fitment factor, each labelled with who proposed it, plus the arrears figure at 18 months.
3. Print the arithmetic for every row, and put the report deadline (3 May 2027) at the top so nobody mistakes a scenario for a notification.
4. Reuse the existing `eighth-cpc-arrears-scenario` build for the arrears half rather than writing it twice.

**Effort:** 6–8 hours, most of it the pay matrix.

## How it makes money

Pay-calculator page → tax-saving and insurance affiliate → newsletter for the report date. Weak, because the audience is salaried central-government employees, who are a poor match for the portfolio's local-services money pages.

## Pros

- 48.54 lakh central government employees and 68.71 lakh pensioners (Mint, 9 December 2026) — the largest single audience any card in this pipeline addresses
- The date is fixed and public: report due 3 May 2027, so the page has a real deadline to be live before
- Five attributed scenarios in one table is a genuinely useful thing that no single news story provides
- The arrears half is already built (`builds/tools/eighth-cpc-arrears-scenario`, 13 December 2026), so half the work exists

## Cons

- **It overlaps two live assets.** `eighth-cpc-arrears-scenario` already computes revised basic and 18-month arrears at 30% and 40%, and a second card at 37/45 covers the 1.83 fitment factor as a DA-adjusted pay table. A third page on the same story is how a portfolio ends up competing with itself.
- No fitment factor is approved. Every number is a scenario, so the page cannot answer the question in its own headline — "what will I actually get" — only "what would I get if".
- The pay matrix is a real data-collection job with no public machine-readable source.
- No host site, and no measured demand: no pay or pension property is in the 83-property Search Console list.

## The fix — what would make it worth building

Build it **once**, in April 2027, as the single canonical 8th-CPC page: absorb the arrears build into it, take the 1.83 card with it, and publish it ten days before the 3 May 2027 report so it is indexed when the announcement lands. Building it now, in December, means maintaining a scenario page for five months against two sibling assets.

## As a reusable asset

A **proposal-table calculator**: N competing proposals, each attributed to a proposer, one input, N outputs, and a hard rule that nothing is presented as decided. That component serves every "committee has not reported yet" story — wage boards, MSP formulas, spectrum reserve prices, fare revisions.

**Reusable as:** a proposal-table calculator component (one input, N attributed scenarios, no verdict) for wage boards, MSP formulas and fare revisions.

**Revisit after:** 2027-04-15

## Revival score: 7/10

Reason: the audience is enormous, the deadline is real and public, and half the arithmetic already exists in a shipped build. A 7 rather than a 9 because it duplicates two live assets today and the pay-matrix data does not exist in usable form; a 7 rather than a 4 because the fix is a scheduling decision, not a rebuild, and April 2027 makes it the only 8th-CPC page instead of the third.

## Carried from the Notion card

- **Compact keywords:** 8th pay commission salary calculator; 8th pay commission minimum basic pay; fitment factor 1.83; 8th pay commission pension calculator; 8th cpc arrears 18 months. Demand evidence: no volume figure obtained; audience size from Mint (9 December 2026) — 48.54 lakh central government employees and 68.71 lakh pensioners.
- **Data needed:** 7th CPC pay matrix levels 1–18; DA 63% effective 1 July 2026 and a projected 68% from January 2027 (Mint, 7 December 2026 — projection, labelled); fitment factors 1.83 (JPMorgan, Axis Bank), 1.5 (MOFSL base case), 3.833 (NC-JCM Staff Side), 4.00 (BPMS), 3.61 (Ministerial Staff Association); fiscal estimates — Axis ₹3.8 lakh crore over FY28–FY29 including ₹1.7 lakh crore arrears, MOFSL ₹2.4–2.8 lakh crore a year at 0.5–0.6% of GDP.
- **Risk:** no fitment factor is approved and seven decisions are pending (Mint, 13 December 2026). Every figure must be labelled a scenario with the proposer named; the page must never present a revised pay as notified.
- **Source trend:** https://www.livemint.com/money/personal-finance/8th-pay-commission-from-fitment-factor-to-arrears-7-key-decisions-employees-and-pensioners-are-waiting-for-11797091837762.html (Mint, 13 December 2026)
- **Notion card:** https://app.notion.com/p/425d732a925f8193ac91d2734a824649

## Built — 14 December 2026 (Newsjack Radar)

The scheduling objection this record raised has been answered by narrowing the build, not by moving the date. The page that shipped is `builds/tools/eighth-cpc-fitment-ladder/`: the **proposal table** — one input, seven attributed factors, no verdict — which is exactly the `reuse_as` component this record identified as the valuable half.

It does not duplicate either sibling. `eighth-cpc-arrears-scenario` computes revised basic and 18-month arrears at 30%/40%; this one computes the DA-neutralised value of each competing factor and prints the break-even factor (1 + DA = 1.63 at the statutory 63%). The 1.83/8.9% card at 37/45 remains the allowance-side companion and is untouched.

Two things this record got right and the build did not need to solve: the pay matrix (the tool takes the reader's own basic pay, so no matrix data is required) and the "no approved factor" honesty (every row carries its proposer and a publication date).

**Revival:** 7 → built. Revisit 2027-04-15 stands for the *report-day* rewrite, when the ladder switches from seven scenarios to one notified figure.
