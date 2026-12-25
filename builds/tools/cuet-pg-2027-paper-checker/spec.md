# Build spec — CUET-PG 2027 paper checker (examstatus)

**Concept.** Was your CUET-PG paper dropped? The 43 discontinued papers, the three merged codes and the new LLB paper.
**Target site.** examstatus. **Path.** `/cuet-pg-2027-paper-checker/`. **Tier.** T1. **Score.** 39/45. **Verdict.** SHIP NOW.
**Built.** 25 December 2026. **Publish by.** 8 January 2027. **Hard stop.** 11 January 2027, 11:50 pm IST — registration closes.
**Prototype.** `index.html` (self-contained, offline, computes).

---

## 1. Page structure, section by section

1. **Headline block.** Kicker, H1 ("Did your CUET-PG 2027 paper survive the cut?"), a two-sentence subhead, and a stamp strip: 109 papers in 2027 · 157 in 2026 · 43 discontinued · 3 merged codes · 1 new (COQP23) · registration closes 11 Jan 2027 (days computed live).
2. **Check one paper code.** One text field with a datalist of the 50 cut codes, five sample chips (HUQP05, HUQP03, COQP23, SCQP08, MTQP07), and a verdict band that answers in four states: **Discontinued for 2027** (red) · **Merged code — sit the combined paper** (amber, names the new code) · **New paper in 2027** (teal) · **Not on the discontinued list** (green, with the confirm-on-the-bulletin caveat).
3. **Count your paper budget.** Four code fields (the four-paper limit). Outputs: choices still examinable (weight 1 each), choices discontinued (weight 0 each), combinations = C(109, examinable). The working is printed line by line under the tiles.
4. **The clock, computed from today.** Six tiles: registration close (11 Jan), late-fee close (15 Jan, ₹500), correction close (18 Jan), exam city (10 Feb), admit card (23 Feb), exam begins (2 Mar). Days counted in the browser from today's date; a passed date flips to "closed".
5. **The arithmetic behind the cut.** An eight-row table: papers 2027, the 27.4% share, the 1.05% share, average registrations per paper, average per dropped paper, the 3.8% weight, the −77.2% change in combinations, and the group-count reconciliation. Each row carries its source and date.
6. **The cut itself.** A sticky-header table of all 43 discontinued codes with their names, grouped (Acharya 25, M.Tech 7, Humanities 7, Science 4), then the six merged-away codes → three new codes, then COQP23.
7. **How this page computes.** The formula in a `<pre>`, the weights stated (1 or 0, nothing scaled), and the sample run written out.
8. **Questions.** Six `<details>` FAQ items, the first open.
9. **Footer.** Sample-data disclosure, dates, "not affiliated with the NTA/UGC", built date.

No email gate on the tool. One CTA block sits under the FAQ, pointing at the examstatus CUET-PG page.

## 2. The data table

| Column | What it holds | Where it comes from | Date |
|---|---|---|---|
| Paper code | e.g. `HUQP05`, `MTQP07` | NTA CUET-PG 2027 information bulletin, reproduced by centraluniversity.in | 24 Dec 2026 |
| Paper name | e.g. "Dance", "Dairy Technology" | same | 24 Dec 2026 |
| Status in 2027 | Discontinued / Merged into X / New / not on the cut list | NTA bulletin | 24 Dec 2026 |
| Papers in 2027 | 109 | Times of India | 25 Dec 2026 |
| Papers in 2026 | 157 (41 language + 116 domain) | Indian Express | 24 Dec 2026 |
| Discontinued | 43 non-language, each under 500 registered candidates in 2026 | NTA bulletin via Indian Express | 24 Dec 2026 |
| Merged away | 6 old codes folded into 3 (HUQP04, HUQP09, HUQP12) | NTA bulletin via centraluniversity.in | 24 Dec 2026 |
| New | COQP23, three-year LL.B. | Indian Express | 24 Dec 2026 |
| Registrations 2026 | 7,14,621 registrations from 4,11,366 candidates | TOI analysis of NTA data | 25 Dec 2026 |
| Registrations on the 43 | 7,511 (1.05%); the 43 were 27% of all tests | TOI analysis of NTA data | 25 Dec 2026 |
| Group counts | COQP 23 · SCQP 26 · HUQP 13 · LAQP 41 · MTQP 5 · ACQP 1 = 109 | NTA bulletin via centraluniversity.in | 24 Dec 2026 |
| Key dates | registration 21 Dec – 11 Jan; late fee 12–15 Jan (₹500); correction 16–18 Jan; city 10 Feb; admit card 23 Feb; exam 2 Mar | NTA bulletin via Careers360 (22 Dec 2026) and Times Now (22 Dec 2026) | 22 Dec 2026 |

**Reconciliation the page runs on load.** 157 − 43 − 6 + 1 = 109, and 23 + 26 + 13 + 41 + 5 + 1 = 109. If either check fails the page says so in red.

**Sample data disclosure.** The page ships with the real published list, not sample rows. The only sampled thing is the example plan in the copy (HUQP05, HUQP03, SCQP08, COQP23), labelled as an example.

## 3. Copy blocks

- **H1.** Did your CUET-PG 2027 paper survive the cut?
- **Subhead.** The NTA has discontinued 43 papers, folded nine into three, and added one new law paper for 2027. Type a paper code. The page says whether it is still examinable, what it was merged into, and how many paper combinations your plan still has.
- **The quotable line.** *"The 43 papers the NTA dropped were 27% of all CUET-PG tests and 1.05% of its registrations — the average discontinued paper drew 175 candidates against 4,552 for the average paper."*
- **Method paragraph (keep verbatim).** Every input enters at weight 1 or 0 and nothing is scaled. No forecast, no probability and no admission advice is given. The output is a classification of the codes you type against the NTA's published 2027 list.
- **CTA.** "Registration closes 11 January 2027 at 11:50 pm. See every CUET-PG 2027 date, the admit-card clock and the paper list on examstatus →"
- **Disclaimer (must appear).** The NTA's own instruction to candidates whose subject was dropped: refer to the admission notification of the university concerned. Quote it; do not improve on it.

## 4. SEO

- **Title.** `CUET PG 2027 Paper List | Check If Your Paper Was Discontinued`
- **Meta description.** `CUET-PG 2027 has 109 papers, down from 157. Type your paper code and see if it was one of the 43 discontinued, merged into another code, or kept. Free, in-browser.`
- **H1 keyword.** CUET PG 2027 discontinued papers.
- **Secondary targets.** cuet pg 2027 paper code list · cuet pg 2027 COQP23 · cuet pg 2027 syllabus · cuet pg 2027 registration last date · cuet pg 2027 combined papers.
- **Demand note.** No search-volume figure is claimed: no named volume source was obtained on 25 December 2026. Audience size, not keyword volume, is the evidence: 7,14,621 registrations from 4,11,366 candidates in CUET-PG 2026 (TOI analysis of NTA data, 25 Dec 2026).

## 5. Schema markup

- `WebApplication` — name "CUET-PG 2027 paper checker", applicationCategory `EducationalApplication`, operatingSystem `Any`, `isAccessibleForFree: true`, offers price 0.
- `FAQPage` — the six questions in section 8 of the page.
- `BreadcrumbList` — Home › CUET-PG › 2027 paper checker.
- `Dataset` — optional: the 43 discontinued codes with names, licence "public bulletin data, attributed to NTA", `datePublished` 2026-12-25, `temporalCoverage` 2027.

## 6. Internal links

- → examstatus CUET-PG 2027 hub page (the money page), twice: under the verdict band and at the closing CTA.
- → examstatus CUET-PG admit-card / exam-city clock, once: "the same page also runs the admit-card date".
- → examstatus exam-date index (all state and central exams).
- → examcentrenearme (if a CUET-PG centre board exists): "find your centre".
- → SKM-Studio `/tools/` index.

## 7. Outreach list

| Who | Why they would care |
|---|---|
| Careers360 (CUET-PG desk) | published the bulletin summary on 22 Dec 2026; a code checker is the interactive version they did not ship. |
| Shiksha (CUET-PG desk) | covered the 43-paper cut on 22 Dec 2026; their readers are asking "is my subject still there". |
| Times of India education desk (Manash Pratim Gohain) | wrote the 25 Dec analysis of the 7,511 registrations; the tool turns their number into a lookup. |
| Indian Express education desk | broke the UGC rationalisation on 24 Dec 2026; a self-serve list is the follow-up. |
| centraluniversity.in | publishes the full paper-code list; the checker links back to them and is a citation-shaped tool for their readers. |
| r/CUETards and r/Indian_Academia | the question is asked daily through December and January. |
| Telegram and WhatsApp CUET-PG channels (e.g. the large "CUET PG 2027" prep channels) | a one-line "check your code" link travels well in these groups. |
| Small CUET-PG coaching blogs (e.g. CUET PG Gurukul-type sites) | link out to free utilities; a no-login checker is an easy embed. |

## 8. Risk

No named person's conduct is described. Every claim about the NTA is the NTA's own published words or a newspaper's attributed analysis; the 7,511 and 7,14,621 figures are the Times of India's analysis of NTA data and must stay attributed. **Do not state an eligibility or admission route for a discontinued subject** — quote the bulletin's line ("candidates … are advised to refer to the admission notification of the university concerned") and stop. No coaching or course claims. Registration start date is reported as 21 December by NTA-linked reports (Times Now, Careers360) and as 23 December by the Indian Express; the page uses 21 December and the deadline (11 January) is the same in every source. Convert the page into a 2028 tracker after 11 January 2027.

## 9. Money layer

- **Money page.** examstatus CUET-PG 2027 page → the "did my paper survive" lookup → result-alert signup → exam-prep affiliate. Click path: checker verdict → "see the full 2027 date list" → examstatus CUET-PG hub → alert signup.
- **Gate.** Free, ungated. The list is public; gating it costs the link.
- **Follow-ups.** (1) Refresh on the day the admit card lands (23 Feb 2027); (2) a 2028 tracker built on the same table once the 2027 exam ends; (3) a companion page on the three merged codes with their syllabus links.
- **Adjacent business.** A paid "which paper should I pick" session is off-limits (advice). The legitimate paid surface is the examstatus alert subscription and exam-prep affiliate.
