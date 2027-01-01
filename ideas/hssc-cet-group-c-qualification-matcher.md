# Which of the eight HSSC CET Group C advertisements you can actually apply for — the qualification matcher (examstatus)

**Verdict:** PARK · **Original score:** 27/45 · **Revival:** 6/10 · **Tier:** T1 · **Window:** 22 days
**Notion card:** https://app.notion.com/p/448d732a925f81cdbecfc85768abdf5d
**Source trend:** https://www.adda247.com/exams/haryana/hssc-cet-group-c-recruitment-2027/ (2027-01-01)

## Where it would live

examstatus, as a second tab on /hssc-cet-group-c-2027-vacancy/ — one checkbox per qualification and one row per advertisement.

## What it is

A matcher: tick your qualification (12th, ITI, diploma, degree, B.Ed. with HTET/STET) and the page names which of the eight HSSC advertisements 01/2027 to 08/2027 you can apply under, with the Appendix-A line it came from. Only CET Group-C qualified candidates may apply (Adda247, 1 January 2027); age band 18 to 42; the qualification is post-specific — 12th pass, ITI, diploma or degree — and TGT needs B.Ed./D.Ed. with HTET/STET (Adda247, 1 January 2027).

## How to build it

1) Pull all eight advertisement PDFs from hssc.gov.in and read Appendix-A of each. 2) One row per advertisement: advt. no, post group, qualification string quoted from the PDF, category-wise seats. 3) Checkbox per qualification; the page filters rows. 4) Every row prints the PDF page it came from. 5) Never print a sentence that begins "you are eligible".

**Effort:** 6 hours (5 of them reading PDFs).

## How it earns

examstatus HSSC CET Group C 2027 vacancy page → deadline board → email alert. Same money page as the shipped reconciler; no separate revenue path.

## Pros

The qualification question is the second thing every reader asks after "how many posts". It reuses the same advertisement data the shipped build already carries, and the matcher template is reusable for the next HSSC cycle.

## Cons

Eligibility advice is an angle the portfolio's own government-service cluster tells us to avoid. The detail is locked in eight Appendix-A PDFs nobody has read yet. Score 27/45, below the 30 build line.

## The fix

Build it only after the Data Collector reads all eight Appendix-A tables; then it is an honest filter on quoted text, not advice. Until then the shipped reconciler carries the same reader to the same deadline board.

## Reuse as

A qualification matcher template — checkbox list on the left, quoted eligibility row on the right — reusable for every HSSC, SSC and state PSC advertisement cycle.

## Revisit after

2027-07-01 — or the next HSSC Group C advertisement cycle.

## Keywords

hssc group c eligibility 2027 | hssc cet group c qualification post wise | hssc tgt eligibility b ed htet | hssc 12th pass group c posts | hssc cet group c which post can i apply. No search volume claimed: no named volume source obtained on 1 January 2027.

## Data needed

Post-wise qualification and category-wise seats from Appendix-A of each of the eight advertisement PDFs on hssc.gov.in (Adda247, 1 January 2027: qualification depends on the post; TGT needs B.Ed./D.El.Ed. with HTET/STET; Hindi or Sanskrit up to Matric required). Eight PDFs must be read before a single row ships.

## Risk

Eligibility advice. A matcher must print the PDF line it quotes and never conclude "you are eligible". Attribute every qualification string to Appendix-A of a named advertisement.
