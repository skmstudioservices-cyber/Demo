# Build spec — IBPS December double: the attempt budget (examstatus)

**Concept:** IBPS December double — RRB prelims 6–13 December and Clerk Mains 27 December (Notion card, score 39/45, BUILD NEXT, T2, window 18 days)
**Site:** examstatus.pages.dev · **Type:** Portfolio asset · **Build type:** tools
**Trend:** IBPS runs two recruitment cycles through December 2026. RRB Office Assistant (CRP RRBs-XV) prelims are on 6, 12 and 13 December 2026; Clerk / Customer Service Associate (CRP CSA-XVI) Mains is on 27 December 2026. Both carry 0.25 negative marking.
**Prototype:** `index.html` — self-contained, opens offline, makes no network request.
**Built:** 6 December 2026 · **Publish by:** 2026-12-13 · **Hard stop:** 2027-01-30

---

## 1. Why this page, and not the date board

Every exam site will publish the date list. The date list is a commodity: it is on ibps.in, on four coaching blogs and on every WhatsApp forward, and it will be copied within an hour.

What nobody publishes is the arithmetic the candidate is actually doing the night before: *how many questions should I attempt?* The RRB prelims is 80 questions in 45 minutes with +1 / −0.25 marking (Jagran Josh, 4 December 2026). The Clerk Mains is 160 questions, 200 marks, 125 minutes, 0.25 negative (Jagran Josh, 1 December 2026). Both make the same question askable, and the answer is a single number the page computes: **the break-even accuracy is 20%, and every attempt above it is worth 1.25p − 0.25 marks.**

That is a linkable asset. A date table is not.

---

## 2. Page structure, section by section

1. **Masthead** — kicker "IBPS · December 2026 · 0.25 negative marking", H1, and a lede that puts the two dated events and the 20% break-even in the first three lines.
2. **Date rail** — four cards: 6 Dec, 12 Dec, 13 Dec (RRB prelims) and 27 Dec (Clerk Mains). The first card is marked live because the exam is running today.
3. **Input panel** — three sliders: questions attempted (1–80), accuracy (0–100%), target net score (1–80). Defaults 80 / 62% / 40.
4. **Answer-sheet result panel** — an 80-cell strip coloured green (correct), rust (wrong) and dashed (blank), the hero net score, a verdict badge, and the arithmetic printed line by line beneath it.
5. **The curve** — an inline SVG plotting net marks against accuracy for the current attempt count, with the zero line, the shaded sub-20% region and a marker at the reader's own point.
6. **Reverse solver** — target net score solved for attempts, with an honest refusal when the answer exceeds 80.
7. **The official December dates** — the five dated rows with their paper composition and a named, dated source in each row.
8. **How the number is computed** — the three-line formula block, then the plain-English reading of the bracketed term.
9. **FAQ** — six questions, in `<details>` blocks, first one open.
10. **Sources footer** — four numbered sources, each with its publication date.

---

## 3. The data table (columns and sources)

| Column | What goes in it | Source | Source date |
|---|---|---|---|
| Exam and stage | RRB Office Assistant (Multipurpose) CRP RRBs-XV, Prelims | IBPS tentative calendar 2026–27 | 16 Jan 2026 |
| Date | 6, 12, 13 December 2026 | IBPS calendar; Times of India confirm | 16 Jan 2026 / 29 Nov 2026 |
| Paper | 80 questions, 80 marks, 45 minutes (25 min Reasoning + 20 min Numerical Ability) | Jagran Josh exam-day guide | 4 Dec 2026 |
| Marking | +1 correct, −0.25 wrong | Jagran Josh exam-day guide | 4 Dec 2026 |
| Shift timings | Reporting 08:00 / 10:15 / 12:30 / 14:45; handwriting sample at R+55; exam R+60 to R+105 | Jagran Josh exam-day guide | 4 Dec 2026 |
| Vacancies | 8,222 Office Assistant posts | Times of India (Education Times) | 29 Nov 2026 |
| RRB OA Mains | 30 January 2027 | IBPS calendar; Times of India | 16 Jan 2026 / 29 Nov 2026 |
| RRB Officer Scale I Mains | 20 December 2026 | IBPS calendar 2026–27 | 16 Jan 2026 |
| Clerk Mains | 27 December 2026, 160 questions, 200 marks, 125 minutes, 0.25 negative | IBPS calendar; Jagran Josh | 16 Jan 2026 / 1 Dec 2026 |
| Clerk vacancies | 11,663 (updated 29 Sep 2026) | IBPS CSA-XVI vacancy update, as reported by BookOfExams | 29 Sep 2026 |
| Clerk provisional allotment | March 2027 (tentative) | IBPS CSA-XVI window notice | 1 Aug 2026 |

**Rule for this table:** no date appears unless IBPS or a named outlet carrying the IBPS calendar published it, and each row prints the date the source carried. Any date that is a third party's expectation rather than a published date is labelled "expected" or left out entirely.

---

## 4. Copy blocks

**H1**
> How many questions should you actually attempt?

**Subhead**
> Every wrong answer costs a quarter of a mark. That makes the arithmetic of attempting simple and brutal: you break even at exactly 20% accuracy, and above it every extra question is worth 1.25p − 0.25 marks.

**The quotable line** (the sentence a journalist or a coaching blog can lift whole)
> On an 80-question paper at 62% accuracy, attempting every question scores 42.00 marks; attempting 60 scores 31.50 — so the twenty questions you were going to skip are worth 10.50 marks, and the break-even point for guessing is exactly 20%.

**Call to action**
> Set your alert for the 27 December Mains and the 30 January RRB mains — examstatus emails the date the call letter drops, not the date a coaching site guesses.

**Secondary CTA (the money link)**
> Check your own exam date against the official calendar before you travel: examstatus keeps the published date next to the notice that carried it.

---

## 5. SEO

**Title (formula: Target Keyword | Benefit or Searcher's Outcome)**
> IBPS negative marking calculator | How many questions to attempt for 40 marks

58 characters. The keyword sits first, the outcome second, and the number in the outcome is the one the page computes.

**Meta description** (154 characters)
> IBPS deducts 0.25 for every wrong answer. Set your accuracy and see your net marks, the 20% break-even and how many questions you need to reach your target.

**Compact keywords this page targets**

| Keyword | Intent | Demand evidence |
|---|---|---|
| ibps negative marking calculator | tool | No volume source pulled this run — this is a create-demand tool page, not a harvest page |
| how many questions to attempt ibps rrb clerk | decision, night before | Notion card, 5 Dec 2026 (intent phrase, unsized) |
| ibps rrb prelims 2026 exam date | date check | Card, 5 Dec 2026 |
| ibps clerk mains 27 december | date check | Card, 5 Dec 2026 |
| ibps rrb office assistant prelims shift timings | logistics | Jagran Josh publishes this as a standalone article, 4 Dec 2026 — evidence the query exists |
| ibps clerk mains 160 questions 200 marks | pattern | Jagran Josh syllabus piece, 1 Dec 2026 |

**Honest demand note:** examstatus had zero query impressions in the 1 Nov – 2 Dec 2026 Search Console window (portfolio, 5 Dec 2026). This page is a demand-creation asset, not a demand-harvest one. Do not forecast traffic from it.

**Schema** — three blocks, JSON-LD in the head:

- `WebApplication` — name, applicationCategory `EducationalApplication`, `offers` price 0, `operatingSystem: Any`.
- `FAQPage` — the six questions in the FAQ block, verbatim.
- `BreadcrumbList` — Home › Exam tools › IBPS attempt budget.

Do not mark up the dates as `Event`. They are exam sittings, and a wrong `startDate` in an `Event` block is the kind of error Google penalises rather than rewards.

---

## 6. Internal links

| Link to | Anchor | Why |
|---|---|---|
| examstatus IBPS hub | "every IBPS date, with the notice that carried it" | the parent page; passes the tool's authority up |
| examstatus alert subscription | "set the alert for 27 December" | the actual conversion — one alert per candidate, four more dates a year |
| examstatus RRB Office Assistant page | "RRB Office Assistant, CRP RRBs-XV" | the dated page this tool sits beside |
| examstatus Clerk / CSA page | "Clerk Mains, CRP CSA-XVI" | second dated page |
| examcentrenearme | "exam centre near me" | the portfolio's only centre-locator surface; cross-cluster link |

Paths are to be confirmed against the live examstatus sitemap before publish — the site has no published URL structure on file for these slugs.

---

## 7. Named outreach list

| Who | Why they would care | The one line to send |
|---|---|---|
| **Jagran Josh** (education desk) | They published the four-shift table and the marking scheme on 4 Dec 2026 — this page turns their facts into a calculator, which is a citation they can use without new reporting | "We built the 0.25-mark curve from your 4 December shift table — here is the calculator, free and unpaywalled." |
| **Careers360** (bank exam section) | Runs a live IBPS date tracker and links out to tools rather than building them | "Your IBPS page lists the dates; this computes the attempt strategy for the same two papers." |
| **Testbook** (blog, bank exams) | Publishes daily IBPS updates and frequently embeds third-party calculators | "Free embeddable calculator: net marks at your accuracy, 20% break-even, no login." |
| **Adda247 / BankersAdda** | Largest bank-exam audience in India; runs its own calculators, so the pitch is the method, not the tool | "The break-even is exactly 20% — worth a line in your prelims strategy piece." |
| **PracticeMock blog** | Published the 27 December Mains date on 4 Dec 2026 and writes strategy content | "Here is the marks curve behind the strategy advice you already give." |
| **Oliveboard** (blog) | Publishes sectional strategy posts that quote attempt counts without the arithmetic | "The arithmetic behind 'attempt 65–70 questions' — the number depends on your accuracy, and here is the curve." |
| **r/Indian_Academia** | Where candidates ask attempt-count questions in the days before a paper | Answer one live thread with the formula, link the tool once. No cross-posting. |
| **Telegram bank-exam channels** | The real distribution channel for this audience in India | Offer the tool as a free link, no branding requirement. Do not spam; approach channel admins, not members. |

---

## 8. Money layer

- **Money page:** the examstatus alert subscription. Click path: tool → "set the alert for 27 December" → email capture with the exam selected → the candidate returns for the 30 January RRB mains, then the March allotment.
- **Gating:** free, ungated, no email wall. The tool has to be linkable by a coaching site, and a wall kills that. The email capture sits *after* the answer, next to the second CTA.
- **Affiliate placement:** one coaching-mock affiliate block below the FAQ, labelled as sponsored. Never inside the calculator panel — the arithmetic is the trust.
- **Two adjacent offers the same audience would pay for:** (a) a paid "attempt strategy" report per exam cycle, ₹99, generated from the same formula with a sectional breakdown; (b) a ₹499 "date-and-document" reminder service that texts the call-letter date and the four documents to carry, sold to the same list.
- **Follow-ups that keep it alive:** change the paper size to 160 for the 27 December Mains (one variable), then to the 30 January RRB mains; add a sectional variant once IBPS publishes the section split; refresh every cycle, because IBPS runs the same two exams every year.

---

## 9. Handoff

- **Data Collector:** confirm the Clerk Mains sectional composition (questions and marks per section) from the CRP CSA-XVI notice itself rather than a coaching summary — the current page needs only the paper total, but the sectional variant does not.
- **Design:** the answer-sheet look is frozen in `designs/layouts/ibps-december-attempt-budget/`. Port it as-is; the 80-cell strip is the identity of the page.
- **Dev:** publish at examstatus, add the three JSON-LD blocks, add the page to the sitemap, and wire the second CTA to the existing alert form.
- **Writer:** the outreach emails in §7, sent in the order listed, starting the day the tool is live.
