# Build spec — PCS 6 December: the leave-by clock

**Site:** examcentrenearme · **Path:** `/pcs-2026-leave-by-clock/` · **Tier:** T0 · **Window:** 2 days for PCS, then reused for every exam with a published gate rule.

## The problem it answers

UPPSC has published the rules but not the arithmetic. A candidate knows the paper starts at 9:30 am and the gate shuts 45 minutes earlier. They do not know what that means for a 40-minute drive from Indira Nagar. This page converts the commission's rule into a departure time.

## Page structure

1. **H1** — PCS prelims, Sunday 6 December: what time do I have to leave?
2. **Subhead** — 1,978 centres, 75 districts, two shifts, one gate that shuts 45 minutes before each paper.
3. **The calculator** — paper (Paper I / Paper II), travel minutes, buffer minutes, optional "leaving from" time. Output: leave-by time, entry-opens time, gate-shut time, paper start, paper end, minutes inside. Prints its own arithmetic under the result.
4. **Late check** — if the user's clock is past their leave-by time, a warning states how many minutes late and what time they would reach the gate.
5. **What the commission actually said** — the two shifts, 200 marks each, the 90-minute entry opening, the 45-minute gate rule, the document list. Every claim attributed and dated.
6. **The 75-district table** — district, the district's role in the exam, and a note that the centre address is on the admit card only. No invented centre addresses.
7. **FAQ** — can I enter after the gate shuts (no); where is my centre (admit card); district slip vs admit card; what to carry; what happens if the exam is postponed (as of 4 December the commission says it is not, and the Allahabad High Court refused a stay on 4 December).
8. **CTA** — nearest railway station and nearest hotel to your district's exam cluster (railwaystationnearme, hotelsnearme).

## Data table

| Column | Source |
|---|---|
| Paper I 9:30–11:30, Paper II 14:30–16:30, 200 marks each | UPPSC, via Indian Express, 1 Dec 2026 |
| 1,978 centres, 75 districts | UPPSC, via Dainik Jagran, 27 Nov 2026 |
| Entry opens 90 min before, gate shuts 45 min before | UPPSC, via Dainik Jagran, 27 Nov 2026 |
| Admit card released 1 Dec 2026; district slip 27 Nov 2026 | PW Live, 2 Dec 2026 |
| HC refused stay, 4 Dec 2026 | Education Times (TOI), 4 Dec 2026 |
| 75 district names | UPPSC list, via Testbook, 3 Dec 2026 |

## Copy blocks

- **Quotable line:** "The gate is open for 45 minutes. Everything else about exam day is a planning problem, and this page is the arithmetic."
- **SEO title:** `PCS Prelims 6 December: What Time Should You Leave? | UPPSC Exam-Day Clock`
- **Meta description:** "UPPSC PCS prelims 2026 is on Sunday 6 December at 1,978 centres in 75 districts. Paper I starts 9:30 am, Paper II 2:30 pm, and the gate shuts 45 minutes before each. Enter your travel time to get your leave-by time."
- **Schema:** `FAQPage` on the six questions, `HowTo` on the calculator steps.
- **Internal links:** examcentrenearme hub, railwaystationnearme, hotelsnearme, examstatus.

## Outreach list

- **Dainik Jagran (Prayagraj bureau)** — broke the 1,978-centre and 8:45-gate detail; a departure-time table is a natural follow-up graphic.
- **Education Times / TOI Education** — running the stay-refused story on 4 December.
- **Testbook and PW Live** — both publish the district list and neither publishes a departure time.
- **r/UPPSC and r/UttarPradeshExams** — the exact audience, three days out.
- **Jagran Josh** — carries the admit-card checklist; the clock is a better version of the same paragraph.

## Risk

Low. No claim about any candidate or official. The page must never publish a centre address it cannot source — the UPPSC has not published a centre list, only district allotments, and the page says so in the body and in the FAQ.
