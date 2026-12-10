# Build spec — SETU Scoreboard

**Concept:** The SETU scoreboard — RBI's own survey says only 33% of Indian financial firms can list their encryption
**Target site:** skmtools
**Target path:** `/setu-scoreboard/`
**Tier:** T0 · **Window:** 14 days · **Score:** 40/45 · **Verdict:** SHIP NOW
**Notion card:** https://app.notion.com/p/432d732a925f813ab6c3e620451ecea5
**Primary source:** RBI, *Report of the Expert Committee on Quantum Security (Q-SAFE) — SETU framework*, released 9 December 2026 — https://rbidocs.rbi.org.in/rdocs/PublicationReport/Pdfs/RBIQSAFE09122026F8E3E1F3F509A461081AC08F6341AD723.PDF
**Coverage source:** ETBFSI, 10 December 2026 — https://bfsi.economictimes.indiatimes.com/articles/rbi-panel-proposes-quantum-readiness-framework-for-financial-sector-targets-full-adoption-by-2029/136603553
**Built:** 10 December 2026 · **Publish by:** 13 December 2026

---

## 1. Why this page, this week

RBI's Q-SAFE expert committee released SETU on 9 December 2026: a 21-recommendation framework for banks, NBFCs, payment operators and other financial-sector entities, with full post-quantum cryptography adoption targeted for **December 2029**. The framework is dense and the coverage so far is news-shaped: what it recommends, who it applies to.

Nobody has built the thing a compliance lead actually needs, which is a way to answer "are we behind?" in under two minutes. The survey RBI published alongside the framework gives us the benchmark for free: six failure rates from 80 firms. The page turns those into a score.

The forced-connection sentence: **skmtools can credibly claim this because it already runs a free browser checker that scores a business on a published index and prints its own arithmetic** — the same shape, applied to a different index.

## 2. Page structure, section by section

| # | Section | Job | Word budget |
|---|---|---|---|
| 1 | Headline + lede + stamp | The number, the deadline, the disclaimer in the first screen | 90 |
| 2 | Seven questions, scored live | The tool. Weights printed next to every question | 200 |
| 3 | Score output panel | Score out of 100, band, and the arithmetic shown as text | 40 |
| 4 | How the score is built | The formula and the four bands, so the number is checkable | 120 |
| 5 | The six numbers you are scored against | The benchmark table with failure shares as bars | 100 |
| 6 | What SETU actually asks for | Three milestones, mapped to what must be true | 160 |
| 7 | FAQ | Five questions, FAQPage schema | 220 |
| 8 | Footer | Provenance and the not-an-audit line | 40 |

## 3. The data table

| Column | Values | Source | Date |
|---|---|---|---|
| Have a cryptographic inventory | 33% (26 of 80) | Q-SAFE report §3.3.6 | 9 Dec 2026 |
| Inventory in development | 46% (37 of 80) | Q-SAFE report §3.3.6 | 9 Dec 2026 |
| No inventory at all | 21% (17 of 80) | Q-SAFE report §3.3.6 | 9 Dec 2026 |
| No third-party / vendor / cloud crypto inventory | 84% (67 of 80) | Q-SAFE report §3.3.7 | 9 Dec 2026 |
| Review inventory ad hoc or never | 58% (46 of 80) | Q-SAFE report §3.3.7 | 9 Dec 2026 |
| Not assessed inventory coverage | 55% (44 of 80) | Q-SAFE report §3.3.7 | 9 Dec 2026 |
| Not started PQC adoption | 56% (44 of 80) | Q-SAFE report §3.3.9 | 9 Dec 2026 |
| Evaluated no PQC algorithm | about three-quarters | Q-SAFE report §3.3.9 | 9 Dec 2026 |
| Constraint: system and technology readiness | 88% (70 of 80) | Q-SAFE report §3.3.10 | 9 Dec 2026 |
| Constraint: skilled manpower | 83% (66 of 80) | Q-SAFE report §3.3.10 | 9 Dec 2026 |
| Constraint: vendor support | 76% (61 of 80) | Q-SAFE report §3.3.10 | 9 Dec 2026 |
| Milestones | Dec 2027 / Dec 2028 / Dec 2029 | Q-SAFE report §4.3.4 | 9 Dec 2026 |
| Recommendations | 21 | RBI press release, 9 Dec 2026 | 9 Dec 2026 |

The seven questions and their weights are **ours**. Label them as ours on the page, in the section heading, not only in a footnote.

## 4. Copy blocks

**Headline:** RBI says two-thirds of Indian financial firms cannot list their own encryption. Can you?

**Subhead:** RBI's Q-SAFE expert committee released SETU on 9 December 2026: 21 recommendations, and full post-quantum cryptography adoption across banks, NBFCs and payment operators by December 2029. Answer seven questions to see where you sit against the survey of 80 firms it is built on.

**The quotable line:** "33% of the 80 entities RBI surveyed had a cryptographic inventory. 84% had no inventory of the cryptography inside their own vendors' products."

**CTA:** Take the seven questions to your next board pack — or ask us to run the visibility audit on your public surface first.

**SEO title:** Quantum Readiness Index India | Score Your Firm Against RBI's SETU Survey

**Meta description:** RBI's SETU framework wants full post-quantum migration across BFSI by December 2029. Seven questions, a score out of 100, and the six survey numbers behind it.

## 5. Schema

- `FAQPage` on section 7, all five questions verbatim.
- `HowTo` on the seven-question scorer, each question a `HowToStep`.
- `Dataset` on the benchmark table: name, description, temporalCoverage "2026-12", creator "Reserve Bank of India, Expert Committee on Quantum Security (Q-SAFE)", variableMeasured for each row.
- `WebPage` with `datePublished` 2026-12-10 and `dateModified` on each refresh.

## 6. Internal links

- skmtools AI-visibility checker (the sibling scorer — same interaction, different index)
- The post-quantum deadline board (Notion `42ed732a-925f-81a3-9164-f647429dac06`)
- The TLS handshake checker and the PQ key decoder, if live
- skmtools audit enquiry — the money page

## 7. Outreach list

| Who | Why they would cite it | How |
|---|---|---|
| ETBFSI (bfsi.economictimes.indiatimes.com) | Carried the SETU survey on 10 December; a scorer is a natural follow-up link | Reply to the reporter with the score bands, not the page |
| Moneycontrol fintech desk | Covers RBI frameworks weekly | Send the benchmark table as a one-image asset |
| Medianama | Policy-literate, will link a tool over an explainer | Pitch the "84% have no vendor inventory" line |
| Vinod Kothari Consultants | Publishes compliance notes on RBI directions | Offer the scorer as a free embed |
| Taxmann corporate law desk | Same audience, higher volume | Newsletter mention |
| Two Indian infosec newsletters (Null community, OWASP chapter lists) | Practitioner audience, will test the weights and argue | Ask for a critique, then cite the critique on the page |

## 8. Money layer

- **Click path:** landing → seven questions → score → "what your score means for a firm your size" → audit enquiry form.
- **Gating:** free, no email. Email capture on the *result PDF*, not the score. A gate before the score kills the link.
- **Paid tier:** a two-page board pack PDF — score, benchmark, the three milestone dates, and a one-page gap list. ₹0 for the score, email for the PDF.
- **Adjacent businesses:** (a) a quarterly Quantum Readiness Index published under the skmtools brand, refreshed each quarter against the same seven questions, which becomes the citable number; (b) a directory of Indian PQC testing vendors and labs, monetised by listing.
- **Follow-ups that keep the page alive:** a refresh when RBI notifies the index or names a testing lab; a "one year to the December 2027 milestone" update in December 2027; a comparison page against the US NSA CNSA 2.0 timeline.

## 9. Risks and the lines you cannot cross

- Never name a bank or NBFC as unprepared. The 80 entities are unnamed and RBI has not published firm-level data.
- Say "the firms RBI surveyed", never "your bank".
- SETU is a committee framework. The index is proposed, not notified. Say so, twice: once in section 6, once in the FAQ.
- The seven questions and their weights are ours. Every surface that shows the score must say so.
- Not security, legal or compliance advice. No promise that a high score means compliance.
