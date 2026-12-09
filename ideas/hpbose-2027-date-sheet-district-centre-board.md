# HPBOSE 2027 date sheet out 9 December - Class 10 from 2 March, Class 12 from 3 March: the district centre board (examcentrenearme)

**Verdict:** PARK · **Original score:** 27/45 · **Revival:** 6/10 · **Tier:** T2 · **Type:** Portfolio asset · **Effort:** 4h · **Window when live:** 90 days

**Where it would live:** examcentrenearme, which already renders board-exam centres district by district for UP, Bihar and MP. HPBOSE is the same table with a different board code. examstatus is the fallback host for the date sheet itself.

## What it is

The Himachal Pradesh Board of School Education published its 2027 Class 10 and Class 12 date sheets on 9 December 2026 on hpbose.org. Class 10 written papers run 2 to 20 March 2027, Class 12 papers begin 3 March 2027, and practical examinations for regular and HPSOS candidates run 18 to 27 February 2027, arranged internally by schools. Written papers start at 9:35 am. Moneycontrol carried the full subject-wise tables on 9 December 2026.

It is the only major state board inside the 90-day window with no card in the pipeline - UP, Bihar, Haryana, Gujarat, Maharashtra, Odisha, AP, Telangana, MP, Rajasthan, Uttarakhand and West Bengal all have one.

## How to build it

A district-by-district table: district, class, subject, date, shift, centre count, source URL and a 'checked at' stamp, plus the 18-27 February practical window as a second table. Static HTML generated from the board PDF; the centre list is appended when the board publishes it with the roll numbers. About four hours for the date-sheet version.

## How it earns

examcentrenearme district pages, then the examstatus alert list. Neither property carries a paid offer today, which caps the concept at 27/45.

## Pros

- A fixed audience with a hard deadline: roughly two lakh Himachal students plus their parents, all searching the same five phrases in February
- The board published the date sheet 82 days before the first paper, so the page can rank long before the spike
- Every row is an official document, so the page can be the citation rather than a summary
- It completes a set the portfolio already runs for twelve other boards, so the template cost is near zero

## Cons

- examcentrenearme has no measurable Search Console footprint at all - it is not in the 83-property list (portfolio audit, 5 Dec 2026)
- Himachal is a small board against UP or Bihar; the absolute query volume is thin
- The centre list, the part people actually want, is not published until the roll numbers are, so the page is half-built until late February
- Himachal's practicals sit inside the same window as CBSE's, so the page competes with the bigger board for the same parent

## The fix

Do not ship it alone. Ship it as the thirteenth row of one multi-board March page - a single 'which board writes what, when, and where' table that already exists in part - and let HPBOSE be the entry that proves the table is complete. One page, thirteen boards, one refresh a week.

## Reuse as

The board-and-district table is reusable every year for every board: same columns, new PDFs. As a tool it becomes a 'paste your board's date sheet PDF, get your subject calendar and centre district' reader, which is worth more than the page.

## Revisit after

2027-02-10

## Keywords

hpbose 10th date sheet 2027
- hpbose 12th exam date 2027
- himachal board exam centre 2027
- hpbose practical exam date 2027
- hpbose admit card 2027

## Data needed

Official HPBOSE date sheet on hpbose.org, released 9 December 2026: Class 10 papers 2-20 March 2027, Class 12 from 3 March 2027, all written papers from 9:35 am; practical examinations 18-27 February 2027 for regular and HPSOS candidates, arranged internally by schools with the schedule due from school heads by 16 February; the district centre list, published with the roll numbers, still UNCONFIRMED.

## Risk

Low. Official board documents only. Never restate a rumoured date change and never publish a centre address the board has not issued. No eligibility or legal advice.

## Source

Moneycontrol, 9 December 2026 - https://www.moneycontrol.com/education/hpbose-10th-12th-date-sheet-2027-released-at-hpbose-org-check-complete-exam-schedule-here-article-14099936.html

Board portal: hpbose.org

## Notion

https://app.notion.com/p/431d732a925f812aa522defdf5456e90

## Revival score

6/10. The date is real and the document is official, but the host site has no measured demand and the board is small. It becomes worth building the moment the portfolio ships the multi-board March table, because then it costs one row rather than one page.
