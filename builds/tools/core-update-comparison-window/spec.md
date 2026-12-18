# Build spec — The comparison-window planner (skmtools)

**Concept:** The December 2026 core update finished on 18 December; Google's own comparison method now points at Christmas.
**Site:** skmtools, as a free tool under the audit.
**Type:** Portfolio asset. **Tier:** T1. **Window:** 30 days (the January 2027 core update closes it).
**Score:** 34/45. **Verdict:** BUILD NEXT, publish by 22 December 2026.

## The one-line pitch a journalist would quote

> Google tells site owners to compare a full week after a core update with a week before it started. For the December 2026 update, one of those weeks is Christmas and the other sits behind the November update — so the recommended comparison cannot be made cleanly at all.

## Why this is the asset and not another checklist

Every outlet published the same "core update finished, here is what to check" post on 18 December. None of them checked whether the measurement Google recommends is possible on these dates. It is not. That is a one-sentence, checkable, arithmetic finding, and it is the only reason to publish on this story at all.

## Page structure

1. **Headline** — "The December 2026 core update finished on 18 December. Google's own comparison method now points at Christmas."
2. **Standfirst** — the rollout dates, the previous update's completion date, the spam-update window, in one line.
3. **The tool** (above the fold on mobile after one scroll) — four inputs, prefilled: rollout start, rollout complete, previous update completion, holiday calendar. One button.
4. **Result block** — "0 of 7 candidate windows are clean", with the reason in one sentence.
5. **The scored table** — every candidate window: dates, days, holidays inside, contaminated count and share, verdict.
6. **The arithmetic, printed** — rollout length, both Google windows, the asymmetry between them, and the overlap with the December 2025 and November 2026 updates.
7. **What to do with it** — the fallback: compare one template, one query group, same weekday; and the option to wait.
8. **FAQ** (5 questions, schema below).
9. **Call to action** — the skmtools audit.

## The data table

| Column | Source | Date |
|---|---|---|
| Rollout start | Google Search Status Dashboard, release entry | 2 Dec 2026 |
| Rollout complete | Google Search Status Dashboard, completion entry 02:09 PT | 18 Dec 2026 |
| Rollout duration | Search Status Dashboard ranking history, 23 days 19 hours from the 24 Nov preannouncement | 18 Dec 2026 |
| November 2026 core update complete | Search Engine Journal | 24 Nov 2026 |
| December 2025 core update window | Search Engine Journal, quoting the dashboard | 11–29 Dec 2025 |
| December 2026 spam update window | Search Engine Journal | 8–9 Dec 2026 |
| Google's comparison method | Google Search Central, "Search's Core Updates" | current |
| Holiday dates | Fixed-date national holidays, computed in the page | — |

No third-party search-volume figure is used on this page. Demand evidence for the query set is not claimed.

## Copy blocks

**SEO title:** `December 2026 Core Update: Why Your Comparison Week Is Invalid | Core Update Checker`
**Meta description:** `The December 2026 core update finished on 18 December 2026. Google's recommended comparison week lands on Christmas, and every alternative overlaps another update. Check your window before you change a page.`

**The quotable line:** "Of seven candidate comparison windows for the December 2026 core update, zero are free of both a holiday and another core update."

**Subhead:** "A 17-day rollout, a Christmas after-week, and a before-week that sits behind the November update."

**Call to action:** "Run your own site through the same check. The planner is free; the audit is where the fix happens."

## Schema markup

- `WebApplication` with `applicationCategory: BusinessApplication`, `offers: price 0 INR`, `featureList` listing the seven windows scored.
- `FAQPage` for the five FAQ entries.
- `Dataset` is not appropriate — the page computes rather than publishes a dataset.
- No `Article` schema; this is a tool page with a note, not a news post.

## Internal links

- skmtools AI visibility checker (same buyer, different question).
- The AI Click Share board — the other measurement page in the pipeline.
- The near-me cluster's city-page template note, because the audit's first recommendation is always template-level.

## AI visibility plan

- **Quotable statistic:** "0 of 7 candidate comparison windows for the December 2026 core update are clean" — a number an AI answer can lift with one citation.
- **Method paragraph:** state the seven windows, the two holiday calendars, and the three core-update windows the checker tests against. A method paragraph is what makes an AI answer willing to cite.
- **Table:** the scored window table must be real HTML `<table>` markup, not an image, so it is extractable.
- **Schema:** `WebApplication` + `FAQPage` as above.
- **`llms.txt`:** add the page to skmtools' `llms.txt` with a one-line description and the quotable statistic.

## Distribution

- skmtools page, live before 22 December 2026.
- A LinkedIn/X post aimed at Indian SEO practitioners with the 0-of-7 line.
- An answer in r/SEO and r/bigseo threads asking why traffic moved in December — answer the question, link the tool.
- An email to the Indian SEO newsletters (Search Engine Land's India coverage, TechWyse, the small Indian SEO Slacks) with the finding, not the product.
- A follow-up post when the January 2027 core update is released, reusing the same planner.

## Outreach list

| Who | Why they would care |
|---|---|
| Search Engine Land | Covered the completion on 18 Dec; a "the comparison is invalid" follow-up is a natural second story |
| Search Engine Journal | Same, and it published the 23-day-19-hour duration that makes the overlap argument possible |
| Search Engine Roundtable | Runs the daily volatility posts; the window problem is its beat |
| Indian SEO communities (SEOSandesh, Indian SEO Slack groups) | The buyer for skmtools |
| Small Indian agency blogs covering core updates | Would link a free tool that saves them an invalid analysis |

## Money layer

- **Path:** planner result → "0 of 7 clean" → the audit enquiry form. The tool proves the owner cannot measure alone; the audit is the paid answer.
- **Gating:** free, no email. A measurement tool that asks for an email before it computes is not a link magnet.
- **Adjacent offers:** a paid monthly "core update watch" for agency clients; a one-page PDF of the seven windows sold as a template pack.
- **Follow-ups:** re-run when the January 2027 update lands; an annual "every 2026 core update, and whether it was measurable" page.

## Risk

Low. Do not claim any site was or was not hit. Do not claim Google's method is wrong — say it is unusable on these specific dates, which is arithmetic. Quote Google's guidance verbatim with the date it was read. No affiliate or sponsorship on the page.
