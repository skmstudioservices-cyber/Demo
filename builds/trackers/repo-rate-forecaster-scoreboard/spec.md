# Build spec — the consensus miss index

**Slug:** `repo-rate-forecaster-scoreboard`
**Build type:** `trackers` (a page holding a running number)
**Concept:** "Who called 4 December right — the repo-rate forecaster scoreboard"
**Notion card:** https://app.notion.com/p/429d732a925f81d5bb18fc3c8bb11557
**Notion score:** 40/45 · **Verdict:** SHIP NOW · **Tier:** T0, window 12 days
**Source trend:** RBI MPC begins the repo review, Economic Times, 29 Nov 2026 — https://economictimes.indiatimes.com/news/economy/policy/rbi-mpc-begins-repo-rate-review-as-growth-inflation-test-policy-stance/articleshow/136361034.cms
**Primary source:** RBI, Monetary Policy Statement 2026-27, Resolution of the MPC, December 2–4, 2026 — https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64116 (4 Dec 2026)
**Built:** 5 December 2026 · **Publish by:** 7 December 2026 · **Hard stop:** 17 December 2026 (MPC minutes publish 18 December)
**Prototype:** `index.html` — self-contained, no network requests, noindex, nofollow

---

## 1. The one-sentence pitch

Six polls averaged 73.9% on a 25 basis point hike and the RBI delivered 50; this page scores every poll and every named house against the print, and converts the miss into the number a household feels — ₹1,359 more a month on a ₹40 lakh loan.

## 2. The forced-connection sentence

This works because skmtools already publishes calculators that print their own arithmetic, and a scoreboard that grades published forecasts against a dated outcome is the same product with a public record attached.

## 3. The formula, and the weight of each input

```
consensus share   p_i = respondents on 25 bps / respondents
mean share        m   = (1/N) Σ p_i                    weight of each poll = 1/6
Brier index       B   = (1/N) Σ (p_i − o)²,  o = 0     0 = perfect, 1 = worst, 0.25 = coin flip
EMI               E   = P·r·(1+r)ⁿ / ((1+r)ⁿ − 1)
rate              r   = (spread + pass × 0.50) / 12
months            n   = tenure × 12
```

| Input | Weight in the answer | Verified |
|---|---|---|
| Each poll's share | 1/6, equal | Six polls; CNBC-TV18 published shares, not a headcount |
| Loan amount P | 1.00× (linear) | Doubling P doubles both EMIs and the gap |
| Tenure n | +1.10% on the gap per extra year at 25 years | ₹1,358.77 → ₹1,373.74 |
| Pass-through | 1.00× on Δr | 50% gives exactly half the gap: ₹676.66 |
| Spread | −9.02% on the gap per percentage point | At 4.00% spread the gap is ₹1,236.23 |

**Worked sample (the run stated on the page).** ₹40,00,000 · 25 years · 3.00% spread · 100% pass-through.
- Rate 8.50% → EMI **₹32,209.08**
- Rate 9.00% → EMI **₹33,567.85**
- Gap **₹1,358.77** a month; **₹4,07,631** over 300 months
- Polls: 91.80 / 81.82 / 70.00 / 60.00 / 50.00 / 90.00 % on 25 bps → mean **73.94%**, Brier **0.5704**

The prototype recomputes both blocks on input; the values above were produced by executing its own script, not by hand.

## 4. Page structure, section by section

| # | Section | Job | Notes |
|---|---|---|---|
| 1 | Masthead | States the verdict before the fold | Kicker "MPC · decision 4 Dec 2026", a double rule, H1 that carries the finding, byline saying arithmetic recomputes in the browser |
| 2 | Hero figures (4 cells) | Four numbers, no paragraph | 73.9% consensus · 50 bps delivered · 0.570 index · 4 of 6 houses |
| 3 | 01 What the six polls said | The table a journalist screenshots | Share bar per poll, with a green marker at the 50 bps end — the visual is "how far left of the outcome" |
| 4 | 02 What the six houses said | Named calls, each with the article | Two of the four correct calls were revisions in the final week; that is the story, so it is a column |
| 5 | 03 Move the consensus | The interactive index | Six number inputs, pre-filled with published shares; mean, respondent-weighted share and Brier recompute live |
| 6 | 04 What the miss costs a borrower | The rupee translation | Loan, tenure, spread, pass-through in; EMI before/after, monthly gap, lifetime gap out |
| 7 | 05 The arithmetic | Trust and quotability | Formula block plus the weight table above, printable |
| 8 | 06 What happens next | Keeps the page alive | 18 December minutes; February 2027 decision graded, not forecast |
| 9 | Attribution rule box | Brand-safety control made visible | Every call attributed to the article that carried it |
| 10 | 07 FAQ (6) | Long tail and AI answer surface | Matches the FAQPage schema verbatim |
| 11 | 08 Sources | Every figure dated | Twelve entries, publication + date + what it supports |

## 5. Data table (columns and sources)

| Column | Content | Source | Date |
|---|---|---|---|
| `decision` | 50 bps to 6.00%, 5–1, Dr Nagesh Kumar for 25 bps | RBI MPC resolution | 2026-12-04 |
| `stance` | Calibrated tightening retained 5–1; Ram Singh preferred neutral | RBI MPC resolution | 2026-12-04 |
| `rates` | SDF 5.75%; MSF and Bank Rate 6.25% | RBI resolution; RBI LAF notification | 2026-12-04 |
| `prior` | 25 bps to 5.50% in October 2026 | RBI resolution; Moneycontrol poll, 1 Dec 2026 | 2026-12-04 |
| `poll_reuters` | n=61, 56 at 25 bps, 3 hold, 2 at 50; run 13–20 Nov | Reuters via Investing.com | 2026-11-20 |
| `poll_businessline` | n=11, 9 at 25, 2 at 50 | The Hindu businessline | 2026-11-29 |
| `poll_bs` | n=10, 7 at 25, 3 at 50 | Business Standard | 2026-11-30 |
| `poll_mint` | n=10, 6 at 25, 4 at 50 | Mint | 2026-11-30 |
| `poll_mc` | n=14, 7 at 25, 7 at 50 | Moneycontrol | 2026-12-01 |
| `poll_cnbc` | 90% at 25, 10% at 50, no n published | CNBC-TV18 | 2026-12-03 |
| `house_nomura` | 50 bps, revised from 25, 60% probability | Business Standard | 2026-11-27 |
| `house_sbi` | 50 bps, revised from 25, called 25 "an outlier" | Business Standard | 2026-11-29 |
| `house_icra` | 50 bps, probability "risen materially" | Business Standard | 2026-11-30 |
| `house_rbl` | 50 bps (Anitha Rangan) | Moneycontrol poll | 2026-12-01 |
| `house_bob` | 25 bps, held | Business Standard | 2026-11-27 |
| `house_icici` | 25 bps most likely, larger not ruled out | Business Standard | 2026-11-30 |
| `cpi` | 6.09% October 2026; food 8.94% | Business Standard | 2026-12-04 |
| `gdp` | 7.9% Q2 FY27 | Business Standard; SBI Research via BusinessToday | 2026-12-04 |
| `minutes` | MPC minutes publish 18 December 2026 | RBI resolution | 2026-12-04 |

**Known conflict, handled in the open.** One Moneycontrol article carries a line that SBI Research "moderated" to 25 bps; three other dated articles (Business Standard 29 Nov, Moneycontrol 29 Nov, BusinessToday 30 Nov) and IANS on 2 Dec record SBI Research at 50 bps. The build uses the majority dated record and names the conflict in the attribution rule box. **Data Collector should confirm against SBI Research's own Ecowrap note before promotion.**

## 6. Copy blocks

**Headline (H1):** Everyone called the direction. Half called the size.

**Subhead:** On 4 December 2026 the Monetary Policy Committee raised the repo rate by 50 basis points to 6.00%, a 5–1 vote. The published consensus was 25 basis points. This page scores every poll and every house against what actually happened, and prices the miss for a borrower.

**The quotable line:** Six published polls averaged 73.9% on a 25 basis point hike; the RBI delivered 50 — and on a ₹40 lakh loan over 25 years that miss costs ₹1,359 a month.

**Second quotable line:** Four of six named houses got the size right, and two of those four changed their mind in the final week.

**CTA:** The minutes publish on 18 December. One email when they do, with the individual votes and the updated index.

**Risk line (on the page):** Every call is attributed to the article that published it, with its date. No house is described as having said anything its published note does not say.

## 7. SEO

**Target keyword:** rbi repo rate decision who predicted right

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`RBI Repo Rate: Who Called the 50 bps Hike Right — and Who Missed` (63 characters; trim to `RBI Repo Rate 6%: Who Called the 50 bps Right` if the CMS caps at 60)

**Meta description (154 characters):**
`Six polls averaged 73.9% on a 25 bps hike; the RBI delivered 50 on 4 December 2026. Every poll and every house scored, plus what the miss costs an EMI.`

**Compact keywords** (from the card; no third-party volume figure was pulled this run — label any figure added later):
- rbi repo rate decision today
- rbi repo rate 6 percent december 2026
- who predicted rbi rate hike correctly
- rbi mpc vote 5-1 nagesh kumar
- emi increase 50 bps home loan
- repo rate hike 50 bps emi calculator

**Schema:** `WebApplication` + `Dataset` (rate expectations with the six poll citations) + `FAQPage` with the six visible questions verbatim. All three are in the prototype's head as a single `@graph`.

## 8. Internal links

Staging: hub only. On promotion, link **out** to `/emi-calculator/` and `/repo-rate-tracker/` on skmtools (both exist in the cluster), and link **in** from every EMI calculator result ("the repo moved 50 bps on 4 December — here is who saw it coming"). The build itself carries no outbound commercial link until it has a home, which is deliberate: a scoreboard with an affiliate block reads as a lead-gen page.

## 9. Money layer

- **Money page:** skmtools audit enquiry, weakly. The honest path is a **rate-reset alert list** — email capture at the CTA, monetised later as a paid quarterly "who is getting the repo right" note or as a sponsorship slot for a lender comparison.
- **Click path:** scoreboard → "what this costs you" panel → email capture → quarterly note. No affiliate block on the page.
- **Gated or free:** free. The value is the link and the list, not a paywall.
- **Two adjacent businesses:** a quarterly forecast-accuracy note sold to a broker or a lender's research desk; and a "rate reset calendar" service for loan agents, who need the next reset date more than the forecast.
- **Follow-ups that keep it alive:** the 18 December minutes (individual votes), the February 2027 decision, and an annual "consensus accuracy, 2026" summary.

## 10. Outreach list (named, with why)

| Who | Why they would cite it |
|---|---|
| Mint (Livemint) money desk | Ran a 10-economist poll on 30 Nov 2026 that was 6–4; the scoreboard grades their own poll |
| Moneycontrol markets desk | Their 14-economist poll was the only one at 7–7, so they are the one outlet that can say "we nearly called it" |
| Business Standard economy desk | Ran a 7–3 poll; the house-by-house table grades SBI, ICICI and RBL, all of which they quoted |
| The Hindu businessline | Ran a 9–2 poll; the "polls were wronger than the houses" finding is their story |
| CNBC-TV18 | Their poll was 90% at 25 bps, the second-worst score in the table |
| Reuters India markets | Their 61-economist poll is the largest and the worst-scoring; a correction-of-consensus piece writes itself |
| ET Markets | Covers the MPC print and the EMI angle in the same story |
| Capitalmind (capitalmind.in) | Publishes exactly this kind of "the consensus was wrong, here is the arithmetic" note |
| Stable Investor (stableinvestor.com) | Home-loan and rate content for retail borrowers; the EMI panel is directly usable |
| r/IndiaInvestments | The Brier score and the poll table are the kind of post that gets upvoted there |
| r/personalfinanceindia | The EMI panel answers a recurring question with a number |

## 11. Risks

- **Named-people grading.** Four named economists and six houses are scored. Mitigation: every row links the article that carried the call; no adjectives; the conflict in the SBI Research record is named rather than smoothed.
- **A reconstruction, not a live scoreboard.** The calls were captured after the print. The page says so: it is a dated record of published calls, not a claim that the page existed before 10:00 IST on 4 December.
- **No search demand yet.** skmtools returned one impression in 30 days on 2 Dec 2026, so this is a link-magnet and list-builder, not a traffic harvest. Judge it on links and signups, not impressions.
