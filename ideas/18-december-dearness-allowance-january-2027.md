# Dearness Allowance from January 2027 - the arrears calculator nobody has a page for (skmtools / SKM-Studio tools)

**Verdict.** PARK · **Original score.** 27/45 · **Revival.** 7/10 · **Tier.** T1 · **Window.** 90 days · **Build.** 3 hours

## Where it would live
SKM-Studio's tools page, not skmtools. SKM-Studio is the surface that already hosts EMI, percentile and CADR calculators; skmtools is the audit business and has no reason to host a pay calculator.

## What it is
Dearness Allowance was trending in India at 10,000+ searches on 18 December 2026 (Trendomap reading of Google Trends IN, observed 08:33 UTC that day). The searcher's question is pure arithmetic: what does the new DA percentage add to my basic pay this month, and what arrears does it pay for the months already worked. A calculator takes basic pay, the announced DA percentage, and the month from which it applies, and returns the new monthly DA, the arrears, and the arrears net of the arrears that would have been paid at the old rate.

## How to build it
1) Pull the AICPI-IW monthly series from the Labour Bureau and store it as a dated table. 2) Encode the 7th CPC DA formula against its link point, and print the formula on the page so a reader can check it. 3) Take basic pay and the announced percentage as inputs. 4) Compute monthly DA and arrears for the months between the effective date and the announcement. 5) Print the working, not just the answer. About 3 hours once the index series is in hand, because the page shell already exists on SKM-Studio.

## How it earns
No direct money page. The route is brand and email: a DA calculator is the single strongest reason a central or state government employee ever visits an SKM property, and the email list built from it is the audience for a paid 'pay-and-pension change' alert. Secondary: skmtools audit enquiries from the same visitor's side business, which is a real but small segment.

## Pros
Zero competition on the calculator itself - the search results are all news articles and PDFs. Repeats twice a year with no content work. The audience is loyal and returns every January and July. Trivial to build once the index series exists.

## Cons
No purchase intent anywhere in the query set, so it cannot feed a money page. The DA percentage is decided by Cabinet, so any page that predicts it will be wrong and will be quoted as wrong. The audience does not buy web audits.

## The fix
Never publish a forecast. Publish the calculator with the last announced percentage pre-filled and the formula printed, then update the percentage the day Cabinet approves it and date-stamp the update. The page earns its links on the method paragraph, not on the number.

## Reuse as
A free 'DA arrears calculator' on SKM-Studio, plus a one-page 'DA history since 2016' reference table that is linkable on its own and needs no annual rewrite.

## Revisit after
2027-01-15

## Compact keywords
da arrears calculator; dearness allowance january 2027; da percentage calculator basic pay; 7th cpc da arrears; da 2027 expected percentage; dearness relief pension calculator

## Data needed
AICPI-IW monthly index (Labour Bureau), the 7th CPC link point used in the DA formula, the Cabinet approval date and percentage for each instalment, and the basic pay entered by the reader.

## Risk
No financial or legal advice. The page must state that the percentage is announced by the Union Cabinet and must never present an expectation as an entitlement. Pensions (Dearness Relief) are a separate rate and must be labelled separately.

## Source trend
https://en.trendomap.com/country/india (2026-12-18)

## Notion
https://app.notion.com/p/43ad732a925f813aaf58d62edaaf9dbe

## Revival reasoning
The arithmetic is trivial and the audience is huge, but the number that matters - the January 2027 DA percentage - is not announced yet. It becomes a good free tool the day the Cabinet approves the instalment, and a bad page every day before that. Revival 7 because the window is guaranteed to arrive, twice a year, forever.
