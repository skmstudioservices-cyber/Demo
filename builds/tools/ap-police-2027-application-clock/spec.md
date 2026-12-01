# Build spec — AP Police 2027 application clock

- **Slug:** `ap-police-2027-application-clock`
- **Build type:** `tools` (a deadline calculator)
- **Staging:** https://skm-lab.pages.dev/builds/tools/ap-police-2027-application-clock/
- **Target site:** `examstatus` → `/ap-police-2027-application-clock/`
- **Notion card:** AP Police 2027 — 1,534 posts and the 19-day application clock (score 39, Tier T2, SHIP NOW) — https://app.notion.com/p/425d732a925f817b8872df374dd25fab
- **Built:** 1 December 2026 · **Publish by:** 8 December 2026 · **Hard stop:** 16 December 2026, 5:00 pm IST
- **Trend:** APSLPRB press note Rc.No.91/SLPRB/Rect.2/2026 dated 26 November 2026 advertises 1,534 posts, applications 27 November to 16 December 2026, constable prelims 31 January 2027, SI prelims 28 February 2027.

## 1. Why this page exists

Every page competing for "ap police recruitment 2026" is a copy of the press note with an advertisement block on top. None of them answers the only question the searcher actually has on 1 December: **how much time is left, and what does that time buy me for the post I am applying to?**

The page answers with one number the searcher cannot get anywhere else — **hours of study available per advertised post in their own pool**. It is a decision number, not a countdown gimmick: 542 civil constable posts and 47.7 prep days at 4 hours a day is 0.352 hours per post; the same 4 hours against the 21 women-warder posts is 9.087 hours per post. That contrast is the reason to link to it.

Search intent is mid-funnel and time-boxed. The searcher is choosing a post and deciding whether they have a real shot, inside a window that closes in 15 days.

## 2. Page structure, section by section

| # | Section | What it does |
|---|---|---|
| 1 | Staging bar | One line, states this is a prototype on the pre-deploy hub and not the notification. |
| 2 | Masthead | Kicker with the press-note reference, H1, lede carrying the close date, and three stamps: press-note date, verification date, "vacancies provisional". |
| 3 | Countdown strip | Three cells — applications close, recommended apply-by, your prelims. Live from `Date.now()`. |
| 4 | Calculator | Two selects (stream, post) and one range (hours a day). Result panel on the right: the hero number, a plain-English verdict, and five supporting figures. |
| 5 | Vacancy table | All eight posts, two sub-totals and the 1,534 total, with each row's share. The selected post is highlighted. |
| 6 | Schedule | Six dated events as a vertical timeline, past steps marked done, the recommended apply-by marked next. |
| 7 | Method | The five formulas, the weight of each input, the fixed constants, and the worked sample. |
| 8 | FAQ | Five questions, in `FAQPage` schema, in `<details>` so the answers are in the HTML. |
| 9 | Sources | Four source lines with dates and full URLs. |
| 10 | Footer | Staging notice, the "the notification decides eligibility" disclaimer, and the provisional-vacancy caveat. |

## 3. The computation

```
prep_days   = (prelims − max(apply_by, now)) ÷ 86,400,000 ms
study_hours = prep_days × hours_per_day
per_post    = study_hours ÷ posts_in_your_pool
share       = posts_in_your_pool ÷ 1,534
used        = (now − open) ÷ (close − open)
```

**Weights.** Stream, post and hours-a-day each carry weight 1. Stream selects one of two fixed prelims dates and filters the post list; post sets the vacancy denominator; hours a day is a straight multiplier. Nothing is weighted twice.

**Fixed constants, not user-editable.** Open 27 Nov 2026 17:00 IST; close 16 Dec 2026 17:00 IST; constable prelims 31 Jan 2027 10:00 IST; SI prelims 28 Feb 2027 10:00 IST; total 1,534. The apply-by buffer of 2 days is a judgement and is labelled as the page's advice everywhere it appears.

**Worked sample.** Constable → SCT PC (Civil), 4 hours a day, read at 1 December 2026 18:39 IST:

- days to close 14.93, days to apply-by 12.93, window used 21.4%
- prep days 47.71 → study hours 47.71 × 4 = **190.83**
- per post 190.83 ÷ 542 = **0.352 hours**
- share 542 ÷ 1,534 = **35.3%**

Same 4 hours against the 21 women-warder posts: 190.83 ÷ 21 = **9.087 hours per post**. Against SI civil (253 posts, 75.71 prep days): 302.83 ÷ 253 = **1.197 hours per post**.

**No-JavaScript fallback.** The default answer (constable, SCT PC Civil, 4 hours) is pre-rendered in the HTML in the same figures the script produces, and the full vacancy table is static markup. With scripting off the page still reads; only the interactive re-computation stops.

## 4. Data table and where every number comes from

| Column | Value | Source | Date |
|---|---|---|---|
| SI (Civil) | 253 | APSLPRB press note, para 2, table 1 | 26 Nov 2026 |
| Reserve SI (AR) | 116 | same | 26 Nov 2026 |
| SI (SPF), men | 9 | same | 26 Nov 2026 |
| SI total | 378 | same | 26 Nov 2026 |
| SCT PC (Civil) | 542 | press note, para 2, table 2 | 26 Nov 2026 |
| SCT PC (AR) | 285 | same | 26 Nov 2026 |
| Firemen, APSDRF | 158 | same | 26 Nov 2026 |
| Warder (Men) | 150 | same | 26 Nov 2026 |
| Warder (Women) | 21 | same | 26 Nov 2026 |
| Constable total | 1,156 | same | 26 Nov 2026 |
| Grand total | 1,534 | same; corroborated by TOI and The Hindu | 26–27 Nov 2026 |
| Applications open | 27 Nov 2026, 5:00 pm | press note, para 3 | 26 Nov 2026 |
| Applications close | 16 Dec 2026, 5:00 pm | press note, para 3; TOI; The Hindu; NIE | 26–27 Nov 2026 |
| Constable prelims | 31 Jan 2027, 10:00 am–1:00 pm | press note, para 3; The Hindu | 26–27 Nov 2026 |
| SI prelims | 28 Feb 2027, Paper I 10:00–13:00, Paper II 14:30–17:30 | press note, para 3; The Hindu | 26–27 Nov 2026 |
| Excluded posts | SI (PTO & Communication), Scientific Assistant (FSL), PC (Communication), PC (Driver & Mechanic), Driver Operator (SDRFS) — dates "issued shortly" | press note, para 6 | 26 Nov 2026 |

No applicant counts, cut-offs, selection ratios or previous-year competition figures are printed anywhere on the page, because none is published.

## 5. Copy blocks

**H1.** 1,534 posts, one 19-day window, and the hours you actually get

**Subhead (lede).** Applications for Andhra Pradesh police constable and sub-inspector posts close on 16 December 2026 at 5 pm. The window opened on 27 November. Pick the post you are applying for and the hours a day you can study, and this page tells you what is left — the days, the hours, and the hours you get per advertised post.

**The quotable line.** 542 civil constable posts and 47.7 prep days at 4 hours a day is 0.352 hours of study per advertised post — the same four hours against the 21 women-warder posts is 9.087.

**Call to action.** Pick your post above. Then open the official notification and read the eligibility clause before you fill anything in — this page counts time, it does not decide who is eligible.

**SEO title (58 chars).** AP Police 2027 Application Clock | Days Left and Hours per Post

**Meta description (152 chars).** 1,534 AP police posts, applications close 16 December 2026 at 5 pm. Pick your post: see the days left, the study hours you get and the hours per post.

## 6. Schema

- `FAQPage` with the five questions in the FAQ block (in the prototype).
- On promotion, add `Article` with `datePublished`, `dateModified` and `about` pointing at the recruitment, and a `Table` in HTML rather than an image so an answer engine can lift the vacancy split.
- Do **not** mark the page `Dataset` — it is a derived calculator, not a published dataset.

## 7. Internal links

| From | To | Anchor |
|---|---|---|
| The page | `examstatus` AP hub `/andhra-pradesh/` | "All Andhra Pradesh exam and recruitment dates" |
| The page | `examcentrenearme` | "Once the centre list is out: exam centre near me" |
| The page | `examstatus` alert capture | "Get the prelims date and the centre list by email" |
| `examstatus` AP hub | this page | "AP Police 2027: 1,534 posts, applications close 16 December" |
| Any AP exam page on `examstatus` | this page | "The AP police application clock" |

Route from the strongest existing AP page on day one. Do not wait for the new page to earn links.

## 8. Named outreach list

| Who | Why they would care | Ask |
|---|---|---|
| Testbook (news desk) | Publishes AP Police vacancy and date pages; has no hours-per-post figure | A data credit in their AP Police page |
| Sakshi Education (Telugu) | Largest Telugu exam portal; covers every APSLPRB notification | A Telugu-language mention of the calculator on their notification page |
| Eenadu Pratibha | Telugu exam vertical with a large AP readership | Same, and a link from their notification summary |
| V6 Velugu / education desk | Regional TV with a web exam section | One paragraph on the hours-per-post number |
| The Hans India, Amaravati bureau | Reported the notification on 26 Nov 2026 | A follow-up line on the clock, credited |
| New Indian Express, Vijayawada | Reported 27 Nov 2026 | Same |
| r/AndhraPradesh, r/TeluguStudents | Candidates share dates and doubts daily | One genuinely useful answer per week while the window is open, link only where it answers |
| Telugu exam Telegram channels (AP Police 2026 aspirant groups) | Where the deadline is discussed in real time | A pinned link, offered free, no affiliate |
| Careers360 / Shiksha AP police pages | Rank for the head term, no calculator | A tool embed or a data credit |

No paid placement, no reciprocal article swaps, no link purchase.

## 9. Money layer

- **Money page:** `examstatus` → `/andhra-pradesh/` hub → result-alert email capture → AP police test-prep affiliate block.
- **Click path:** this page → "get the prelims date by email" → hub → alert signup. The email list is the asset; a candidate who sets one alert returns for the next four recruitment cycles.
- **Gate:** free, ungated. The number is the trust event; gating a countdown earns nothing.
- **Follow-ups that keep it alive:** the SI prelims page (28 Feb 2027), the centre-list page the day the city slip drops, and a 2027 cycle refresh of this same URL rather than a new one.
