# Advance tax, the 100% instalment — the 15 March 2027 board (skmtools)

**Verdict:** PARK · **Original score:** 40/45 · **Revival:** 8/10 · **Tier:** T2 · **Window:** 90 days
**Notion card:** https://app.notion.com/p/42ed732a925f810aac70ea9e67e9b068
**Source trend:** https://www.business-standard.com/finance/personal-finance/dec-15-deadline-for-advance-tax-who-must-pay-75-who-is-exempt-126121000746_1.html

## Where it would live

skmtools, at `/advance-tax-board/`, as the sibling of the 15 December board already staged at `/builds/tools/advance-tax-75-board/`. Same template, one instalment later.

## What it is

The 15 December 2026 card was built and staged on 8 December 2026 and its window closes on the deadline day itself. The instalment schedule does not close with it: the final 100% is due 15 March 2027, and the same reader comes back with a different question — not "what is 75% of my liability" but "have I paid everything, and what does the 1% interest cost me if I have not". That is a different calculator with the same shell: cumulative-paid tracker, shortfall, and interest under the new section number.

## How to build it

1) Reuse the 15 December build's input panel and receipt block. 2) Change the threshold from 75% to 100% of estimated liability after TDS/TCS. 3) Add a "what I have already paid" field across the four instalments so the page computes the shortfall, not just the target. 4) Compute shortfall interest at 1% a month for the months in default, under the section the Income-tax Act 2025 uses for the current year (verify against the Act before publishing — the old 234C is now reported as 425, and a wrong section number is the fastest way to lose the reader's trust). 5) Publish on 1 March 2027, two weeks before the date.

**Effort:** 5 hours, of which 2 are verifying the section numbers against the Act itself rather than against a secondary source.

## How it earns

skmtools visibility-audit enquiries via the same footer CTA, plus the recurring March traffic that makes the calculator surface worth having. The 15 December build already carries the mapsnearme chartered-accountant fallback; the March build should test whether that category exists before wiring it.

## Pros

The template, the arithmetic and the copy are already written and staged — this is a re-date, not a build; the date is statutory and never moves; the same page shape can be fired four times a year (15 June, 15 September, 15 December, 15 March) once it exists; the reader arrives with a liability already computed, which is the highest-intent moment a tax calculator gets.

## Cons

Tax content carries a permanent accuracy risk: one wrong section number and the page is worse than no page; the instalment dates are already covered by every large personal-finance outlet with better distribution; and the 15 December card itself has not yet produced a measured outcome, so the shape is unproven rather than proven.

## The fix

Do not write a new page. Parameterise the existing board on instalment (75 / 100) and date, and publish the March version from the same file. One build, four windows a year, one place to correct a section number.

## Reuse as

A free "have I paid enough advance tax" checker that takes four quarterly payments and prints the cumulative percentage, the shortfall and the interest — a permanent tool that peaks four times a year instead of a page that dies each deadline.

## Revisit after

2027-02-15 (publish 1 March 2027 for the 15 March instalment)

## Keywords

advance tax 15 march 2027 · advance tax 100 percent instalment · advance tax calculator 2026-27 · section 425 interest 1 percent · advance tax shortfall interest calculator. Demand evidence: none measured at query level; the 15 December term sat in Google Trends India's daily list on 13 December 2026 via third-party mirrors that report bands, not counts.

## Data needed

The instalment schedule and cumulative percentages (15 June 15%, 15 September 45%, 15 December 75%, 15 March 100%) from the Income-tax Act 2025 as it applies to FY 2026-27; the liability threshold (Rs 10,000); the shortfall interest rate and its section number, verified against the Act; the exemptions list. Every figure needs its section and the date checked.

## Risk

Tax content. Arithmetic and the statutory schedule only — never advice on what anyone should pay. Verify every section number against the Act, not against a news article, and say plainly that the numbering changed under the Income-tax Act 2025.
