# Everyone called the direction. Half called the size.

*Publish-ready draft · 5 December 2026 · target: skmtools / repo-rate scoreboard*

---

On 4 December 2026 the Monetary Policy Committee raised the repo rate by 50 basis points to 6.00%. Five of the six members voted for it; Dr Nagesh Kumar voted for 25 basis points (RBI, Monetary Policy Statement 2026-27, 4 December 2026). The SDF rate moved to 5.75% and the MSF rate and Bank Rate to 6.25%. The stance of calibrated tightening was retained, also 5–1, with Prof. Ram Singh preferring neutral.

That was not the consensus. Twenty-five basis points was.

The Reuters poll of 61 economists, run between 13 and 20 November, had 56 at 25 basis points, three at no change and two at 50 (Reuters via Investing.com, 20 November 2026). CNBC-TV18's poll on 3 December had 90% at 25 basis points and 10% at 50 (CNBC-TV18, 3 December 2026). The Hindu businessline's poll of 11 bank economists was 9–2 for 25 (businessline, 29 November 2026). Business Standard's poll of 10 was 7–3 (Business Standard, 30 November 2026). Mint's poll of 10 was 6–4 (Mint, 30 November 2026). Only Moneycontrol's poll of 14, published on 1 December, came close to the truth, at 7–7 (Moneycontrol, 1 December 2026).

Average those six polls and 73.9% of published opinion sat on the wrong number.

## Why the consensus got the size wrong

The data pointing to 50 was public a week early. Consumer price inflation came in at 6.09% for October, above the RBI's 6% upper tolerance limit for the first time in two years, with food inflation at 8.94% (Business Standard, 4 December 2026). GDP grew 7.9% in the September quarter, against the RBI's own 7.2% projection (Business Standard, 4 December 2026).

Two houses read that combination as "front-load it". Nomura moved from 25 to 50 on 27 November, putting a 60% probability on the larger move (Business Standard, 27 November 2026). SBI Research followed on 29 November, calling a 25 basis point hike "an outlier" (Business Standard, 29 November 2026). ICRA said the probability of 50 had risen materially (Business Standard, 30 November 2026). RBL Bank was already there (Moneycontrol, 1 December 2026).

Bank of Baroda and ICICI Bank held 25 to the end (Business Standard, 27 and 30 November 2026). So did the poll of polls.

## What the miss is worth, in rupees

A forecast miss is an abstraction until it reaches a home loan.

Take ₹40 lakh outstanding over 25 years, at a spread of 3.00% over repo. At 5.50% repo your rate is 8.50% and your EMI is ₹32,209.08. At 6.00% it is 9.00% and ₹33,567.85. The difference is ₹1,358.77 a month, or ₹4,07,631 across 300 months, assuming the lender passes the whole hike on at the next reset and nothing else changes.

At 50% pass-through the rate lands at 8.75%, the EMI at ₹32,885.75, and the gap halves to ₹676.66.

## The asset: the consensus miss index

The scoreboard does two jobs.

The first is a record. Every poll is listed with its respondent count, its split and its publication date. Every named house is listed with its call and a link to the article that carried it.

The second is a number that will keep working after this week. It is a Brier score on the 25 basis point event:
- For each poll, take the share of respondents who put their weight on 25 basis points.
- The outcome was 0 — 25 basis points did not happen — so subtract 0 and square it.
- Average across the six polls.

Zero is a perfect forecast. One is the worst possible. A coin flip scores 0.25. The six polls average **0.570**, which is worse than guessing badly.

The scoreboard recomputes live. Change any poll's share and the index moves with it, so a reader can ask what the average hides.

## Why this is worth building as a tracker and not an article

An article about a forecast miss has a shelf life of about four days. A scoreboard does not, because it accumulates.

The MPC's minutes publish on 18 December 2026 (RBI, 4 December 2026), which converts committee votes into named individual votes. The next decision falls in February 2027, and the November Reuters poll already had 34 of 46 economists placing a further 25 basis points there. Each meeting adds a row to each table, and the index becomes the consensus's cumulative record rather than one bad week.

That is the difference between a story and an instrument: the story is "the RBI surprised everyone", the instrument answers "how often, and by how much" — four times a year.

## The rule this page runs on

Every call is attributed to the article that published it, with its date. No house is described as having said anything its published note does not say. Where two articles report the same house differently, the earlier dated article is used and the discrepancy is named rather than smoothed.

One exists: a Moneycontrol article carries a line that SBI Research moderated to 25 basis points, while Business Standard (29 November), Moneycontrol's own 29 November report, BusinessToday (30 November) and IANS (2 December) all record SBI Research at 50. The build uses the majority dated record and flags the conflict on the page.

## FAQ

**What did the RBI decide on 4 December 2026?**
A 50 basis point increase in the repo rate to 6.00%, carried 5–1, with Dr Nagesh Kumar voting for 25 basis points. Calibrated tightening was retained 5–1. SDF is 5.75%; MSF and Bank Rate are 6.25% (RBI, 4 December 2026).

**What did economists expect?**
Twenty-five basis points, almost unanimously. 56 of 61 in the Reuters poll (20 November 2026), 90% in the CNBC-TV18 poll (3 December 2026), 9 of 11 at businessline (29 November 2026).

**What is the consensus miss index?**
A Brier score across six published polls on the 25 basis point event. The polls average 0.570, against 0.25 for a coin flip.

**Which houses got it right?**
Nomura (27 November, revised), SBI Research (29 November, revised), ICRA (30 November) and RBL Bank (1 December). Bank of Baroda and ICICI Bank held 25 basis points.

**Why does the EMI rise by more than the rate does?**
The rate rises by exactly 0.50 percentage points. The EMI is a function of the whole rate, the balance, the tenure and the spread, so the rupee gap depends on all four. On ₹40 lakh over 25 years, ₹1,358.77 a month.

**Does every lender pass the whole hike on?**
No. Floating-rate home loans are normally linked to an external benchmark such as repo, so a change usually flows through in full at the next reset, but the reset date, the spread and lender-level revisions all change the timing. Check your loan agreement.

---

*Sources: RBI MPC resolution and LAF notification, 4 December 2026; Reuters via Investing.com, 20 November 2026; businessline, 29 November 2026; Business Standard, 27–30 November and 4 December 2026; Mint, 30 November 2026; Moneycontrol, 1 December 2026; CNBC-TV18, 3 December 2026; ICRA, 4 December 2026.*
