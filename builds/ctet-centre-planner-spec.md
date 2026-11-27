# Build spec + publish-ready draft — CTET December 2026 centre planner

**Concept:** CTET Dec 2026 — where is my centre, and how do I get there
**Notion card:** https://app.notion.com/425d732a925f81ef8f3ad242374cd901
**Site:** examcentrenearme (portfolio) · **Tier:** T0 · **Window:** 13 days (to 11 December 2026)
**Score:** 37/45 · **Verdict:** SHIP NOW
**Prototype:** `prototypes/ctet-centre-planner.html` → https://skm-lab.pages.dev/prototypes/ctet-centre-planner.html

---

## 1. Build spec

### Page structure, section by section

1. **H1 + one-line answer.** `CTET December 2026 exam city slip is out — here is when to leave for your centre.`
   Sub: Paper 1 and Paper 2 on 12 and 13 December 2026, pen-and-paper OMR; admit card two days before your date.
2. **The three dates block** (table, above the fold): city slip 27 Nov · admit card 10 Dec (for 12 Dec candidates) and 11 Dec (for 13 Dec) · exam 12–13 Dec.
3. **The planner** (the asset, embedded from the prototype): paper, exam date, shift, distance, mode, buffer → leave-by time, travel time, stay-or-drive verdict, milestone table, carry list.
4. **City centre table.** City · centres allotted last cycle · nearest railway station · nearest bus stand · hotel count within 5 km. Sample data, labelled sample.
5. **"The city slip is not the admit card"** — 120 words. CBSE's own wording. This is the single most-searched confusion.
6. **What to do in the 48 hours before** — offline map, ID check, two photographs, reporting time.
7. **FAQ** (schema below).
8. **Internal links:** hotelsnearme (centre city), railwaystationnearme, busstationnearme, examstatus (result alerts), the teacher-exam centre index.

### The data table — columns and sources

| Column | Source | Date |
| --- | --- | --- |
| Exam dates 12–13 Dec 2026 | CBSE public notice, 22nd CTET | 14 Sep 2026 |
| City slip release 27 Nov 2026 | Times of India / Indian Express | 27 Nov 2026 |
| Admit card = exam − 2 days | CBSE public notice | 14 Sep 2026 |
| Centres per city | examcentrenearme sample data — label SAMPLE | as built |
| Nearest station / bus stand | existing OSM layer on the near-me sites | as built |

### Copy blocks

- **Headline:** CTET December 2026: when to leave for your centre.
- **Subhead:** The city slip is out on 27 November. Your admit card lands two days before your exam. Here is the departure time, the stay-or-drive call and the list to carry.
- **Quotable line:** "Most CTET candidates lose the morning to a centre they could not find, not to a question they could not answer."
- **CTA:** Enter your distance and shift → get your leave-by time. Then check hotels near the centre.

### SEO

- **Title:** `CTET Exam Centre 2026 | When To Leave, Stay Or Drive — Dec 12-13`
- **Meta description:** CTET December 2026 runs on 12 and 13 December. City slip out 27 November, admit card two days before. Work out your departure time and whether to book a room.
- **Schema:** `FAQPage` on the six questions below; `Event` for the two exam dates with `startDate` 2026-12-12 / 2026-12-13, `location` = exam city (not a venue).
- **llms.txt:** add the three dated facts (12–13 Dec exam, 27 Nov city slip, admit card −2 days) with the CBSE notice URL so answer engines quote the dates correctly.

### Outreach list

| Who | Why they would cite it |
| --- | --- |
| Careers360, Jagran Josh, Testbook, PW, Adda247 | They publish the slip link daily; none publishes a departure-time planner |
| Local city news desks (Patna, Lucknow, Jaipur, Bhopal) | "Candidates travelling from X" angle is a standing December story |
| Teacher-training colleges and B.Ed WhatsApp groups | Their students are the audience; a planner is shareable |
| r/CTET and teaching-exam Telegram channels | The stay-or-drive question is asked every cycle |
| Hotel and lodge aggregators in Tier-2 exam cities | They want the demand signal, not the traffic |

---

## 2. Publish-ready draft (landing-page copy)

### CTET December 2026: when to leave for your centre

The CTET December 2026 city intimation slip was released on **27 November 2026**. It tells you the city. It does not tell you the centre — that comes on the admit card, which CBSE releases **two days before your exam**. Paper 1 and Paper 2 are held on **12 and 13 December 2026** in pen-and-paper OMR mode across the country.

That leaves most candidates with a two-week problem: the city is far enough that the morning needs planning, and the exact address arrives 48 hours before the gate closes.

This page solves the part you can solve now.

**Enter four things — your paper, your exam date, your shift and how far you are from the centre city — and you get a leave-by time, a travel estimate, and a straight answer on whether to book a room the night before.**

The arithmetic is simple and it is the same arithmetic a topper does on paper: travel time is distance divided by your realistic average speed; leave-by time is the reporting time minus travel minus your own safety buffer. If the one-way trip runs past 90 minutes, or the leave-by time falls before 5:30 am, the planner tells you to take a room in the centre city instead of gambling on a 4 am bus.

### The three dates that matter

| What | When | Source |
| --- | --- | --- |
| City intimation slip | 27 November 2026 | CBSE portal, reported 27 Nov 2026 |
| Admit card (12 Dec candidates) | 10 December 2026 | CBSE notice: two days before the exam |
| Admit card (13 Dec candidates) | 11 December 2026 | same |
| Exam | 12 and 13 December 2026 | CBSE public notice, 14 September 2026 |

### The city slip is not the admit card

This is the confusion that fills the comment sections every cycle. The city intimation slip shows only the **city and the date** allotted to you. It is an advance notice so you can plan travel. The **admit card** carries the centre address, the reporting time, the gate-closing time and the instructions. Both are downloaded from ctet.nic.in with your application number and date of birth. Neither is valid from a screenshot — print the admit card.

### The 48 hours before

Open the centre address on an offline map the night before. Check the reporting time twice, because gates close before the paper starts. Keep the original photo ID that matches your application — Aadhaar, voter ID or passport — and two passport photographs from the same set. Carry a transparent bottle and a plain pen; leave the phone and the smart watch outside the hall.

### FAQ

**Is the CTET city slip the admit card?** No. The city slip gives the city and date only; the admit card gives the centre address and reporting time.

**When is the CTET December 2026 admit card released?** Two days before each exam date — 10 December for 12 December candidates, 11 December for 13 December candidates, per CBSE's 14 September 2026 notice.

**Can I change my exam city after the slip is out?** No. The city is allotted at the application stage; the slip reports it.

**What is the reporting time?** It is printed on your admit card. This planner lets you model a 09:30 or 14:00 reporting shift, but the admit card decides.

**How early should I reach the centre?** Plan to be at the gate an hour before reporting. Gates close on schedule and late entry is refused.

**Should I book a hotel?** If your one-way travel is over 90 minutes, or you would have to leave before 5:30 am, yes — take a room in the centre city for the night before.

---

## 3. Money layer

- **Click path:** planner → "hotels near [centre city]" → hotelnearme city page → listing enquiry. Second path: planner → result-alert email capture on examstatus → teacher-exam cycle newsletter.
- **Gating:** free, no gate. The planner is the link magnet; the email capture sits below the answer, not in front of it.
- **Adjacent revenue:** a paid "exam-city travel bundle" page for coaching institutes; a sponsored slot for a lodge chain in Tier-2 exam cities.
- **Follow-ups that keep it alive:** the teacher-exam centre index (TET family), the January JEE Main centre pages, and an annual December refresh with the same template.
