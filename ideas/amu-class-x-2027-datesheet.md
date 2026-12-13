# AMU Class X 2027 — 11 February to 3 March, and the smallest demand shape in the board cluster

**Verdict given:** WEAK · **Notion score:** 22/45 · **Revival score:** 2/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 79 days

## Where it would live

**examstatus**, if anywhere. That is the only portfolio property that carries exam date sheets, and it already holds date sheets for Maharashtra, Gujarat, Assam, Bihar, UP, Haryana, HP, Uttarakhand, MP, Odisha, AP, Karnataka and NBSE — thirteen boards plus NTA's own entrance calendar.

It fits badly, and the reason is structural rather than editorial. examstatus's audience arrives asking "when is my board exam" for a board that sets papers for lakhs of students. Aligarh Muslim University's school board examines its own schools. The forced-connection sentence needs a clause — "examstatus already lists every board that sets a 10th-class paper" — and a clause is the test for WEAK.

## What it is

AMU's Controller of Examinations issued the Secondary School Certificate Part-II (Class X) programme on 12 December 2026. Papers run 11 February to 3 March 2027, all 11:30-14:30:

| Date | Paper |
|---|---|
| 11 February 2027 | Mathematics (MMS13) |
| 14 February 2027 | English (EAS11) |
| 17 February 2027 | Advanced Urdu (URS12), Advanced Hindi (HNS12) |
| 23 February 2027 | Science — Physics, Chemistry, Life Sciences (SCS14) |
| 27 February 2027 | ICT, Agriculture, Home Science, Hindi, Urdu, Sanskrit, Arabic, Persian, Commerce |
| 3 March 2027 | Social Sciences — History, Geography, Civics, Economics (SSS15) |

The asset would be one table, a centre list, and a "what to carry" block. No calculator, no tracker, no update loop beyond the board's own revisions.

## How to build it

Read the notice off the AMU site rather than the news report, build the six-row table, attach the AMU schools centre list, and add it to the existing board-date-sheet index page. If the index page already renders thirteen boards from one JSON file, this is a data row, not a build.

**Effort:** about 2 hours, almost all of it confirming the notice and the centre list.

## How it makes money

It does not. There is no AMU surface in the portfolio, no measured demand for a university-run school board, and no purchase decision behind the query. The nearest money page is examstatus's generic result-day alert, which converts on volume this page will never have.

## Pros

- Real, dated, sourced: a notice dated 12 December 2026, inside the 90-day window
- Near-zero build cost if the board index page is already data-driven
- It closes the last obvious gap in an otherwise complete board-date-sheet set, which matters for the index page's credibility ("every board, one page")
- Purely factual, no interpretation, so the accuracy risk is a transcription risk

## Cons

- Angle fit 2/5 — a university examining its own schools is not a board
- Demand is one institution's name plus a class, which is the smallest query shape in the cluster
- No Search Console evidence: no exam property appears with measurable impressions in the 83-property list, and examcentrenearme is not in it at all
- Every added low-demand board dilutes the index page rather than strengthening it

## The fix — what would make it worth building

Build it as a row in the existing board index, not as a page, and only when the index is refreshed for the February cluster. If the index does not exist yet, the fix is to build the index first: one page, thirteen boards, one JSON file, and AMU becomes a line in it. A standalone AMU page will never earn its own crawl budget.

## As a reusable asset

Nothing new. It reuses the date-sheet table component that already exists for thirteen boards.

**Reusable as:** one data row in the board-date-sheet index JSON — subject, date, shift, source URL, verified date.

**Revisit after:** 2027-02-01 — only if the board index page exists by then; otherwise never.

## Revival score: 2/10

Reason: the dates are solid and the build is two hours, but there is no host with standing, no measured demand, and no money path. A 2 rather than a 0 because it costs almost nothing as an index row; a 2 rather than a 5 because nothing about the portfolio's exam surface has changed since the Uttarakhand and NBSE cards were parked on the same reasoning.

## Carried from the Notion card

- **Compact keywords:** amu class 10 date sheet 2027; amu school board exam date 2027; amu ssc part 2 time table 2027. Demand evidence: none on file — no university-board property in the portfolio, and no third-party volume figure was obtained this run.
- **Data needed:** the AMU examination programme notice dated 12 December 2026, plus the AMU schools centre list.
- **Risk:** low legal exposure; the accuracy risk is quoting an internal university notice as a national board date. Must be labelled "AMU school board, not a state board".
- **Source trend:** https://www.thealigarian.com/amu-class-x-board-exams-2027-date-sheet-from-11-february/ (The Aligarian, 12 December 2026)
- **Notion card:** https://app.notion.com/p/435d732a925f81669214e8b8e14bcd48
