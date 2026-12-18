# A ₹40 lakh home loan at 6.00% — the EMI delta table, one day after the repo decision

**Verdict given:** PARK (window closed before build) · **Notion score:** 40/45 · **Revival score:** 4/10
**Tier:** T1 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 10 days

## Where it would live

**`banksnearme`** was the card's own host, and it is the wrong one. A near-me site answers "where is the nearest bank", and a ₹40 lakh EMI table answers "what does this rate decision cost me a month". The 5 December 2026 portfolio draws the line explicitly: a pure macro story belongs on the tools cluster, never forced onto a near-me site.

The real host is `skmtools`, where `emi-repricing-clock` and `repo-rate-forecaster-scoreboard` already live — which is also the reason this card is parked rather than built.

## What it is

The RBI raised the repo rate 50 basis points to 6.00% on 4 December 2026. The card proposed a table showing what that does to a ₹40 lakh home loan across tenures: EMI before and after, the monthly delta, and the months added if the borrower holds the EMI flat instead of absorbing the increase. Moneycontrol's worked example — ₹50 lakh over 25 years, EMI ₹36,950 → ₹38,591, or +49 months on a flat EMI — is the shape.

## How to build it

A single HTML page: loan amount, tenure and current rate as inputs; the pre-decision rate as a second input; output is EMI before, EMI after, the delta, and the tenure extension at a flat EMI. The arithmetic is the standard reducing-balance EMI formula and needs no data feed at all — which is precisely why it does not need to be built to a deadline.

**Effort:** 3 hours.

## How it makes money

Nothing directly, and that is the finding. There is no loan-affiliate relationship in the portfolio, no lender partnership and no mortgage lead-gen contract. A borrower who arrives for an EMI delta has nobody to be sold to.

## Pros

- The arithmetic is exact and needs no source refresh
- The query set spikes on the day of every MPC decision, four to six times a year
- It is a two-minute build on top of a component that already exists in `emi-repricing-clock`

## Cons

- **The window closed on 4 December 2026** and the card was still in Draft on 14 December — ten days past its publish-by date. The trend it rode is over; a rate-decision page published a fortnight late earns the search of nobody.
- It duplicates `builds/tools/emi-repricing-clock`, which already computes the repricing gap, and `builds/trackers/repo-rate-forecaster-scoreboard`, which tracks the decision itself. The ₹40 lakh framing is a headline, not a new asset.
- No money path: no affiliate, no lead contract, no lender.
- It was one of four cards in this pipeline riding the same 4 December decision, two of them at 38/45 or better.

## The fix — what would make it worth building

Do not build the page. Fold the ₹40 lakh worked example into `emi-repricing-clock` as a pre-filled scenario, so the number is live when the next MPC meets, and let that page carry it. If a loan-affiliate relationship is ever signed, the card becomes a rate-decision landing page with a real conversion path — that is the only version worth hours.

## As a reusable asset

A **rate-shock scenario strip**: three loan sizes, one rate change, the EMI delta and the flat-EMI tenure penalty, as a block that drops into any page about an interest-rate decision.

**Reusable as:** a rate-shock scenario strip for `emi-repricing-clock` and the repo tracker; not a standalone page.

**Revisit after:** the next RBI MPC decision — check the calendar and set the date when it is published

## Revival score: 4/10

Reason: the arithmetic is trivially reusable and the query spikes on a known schedule, so this is not a kill. But the card missed its own window by ten days, duplicates two shipped assets and has no money path, so it should never be built as its own page. A 4 rather than a 0 because the scenario strip is worth an hour inside an existing build; a 4 rather than a 7 because everything that made it score 40 was the trend, and the trend is over.

## Carried from the Notion card

- **Compact keywords:** home loan emi after repo rate hike; 40 lakh home loan emi; repo rate 6 percent emi impact; flat emi vs higher emi months added. Demand evidence: none obtained — no loan or finance property is in the 83-property Search Console list, and no third-party volume figure was captured this run.
- **Data needed:** the repo decision (RBI, 4 December 2026, +50 bps to 6.00%); the reducing-balance EMI formula; a worked example to check the page against (Moneycontrol: ₹50 lakh / 25 years, EMI ₹36,950 → ₹38,591; flat EMI adds 49 months).
- **Risk:** financial content. Arithmetic only — no advice on whether anyone should refinance, prepay or hold the EMI flat. The page must say it is not a lender's offer.
- **Source trend:** the RBI monetary policy decision of 4 December 2026, as reported by Moneycontrol on the same day
- **Notion card:** https://app.notion.com/p/429d732a925f81a6a81ddac1d5bb6714

## Re-scored 19 December 2026

Still not built, and now unbuildable as a trend page: the 10-day window that opened with the 4 December 2026 RBI decision closed on 14 December 2026, and the card carries no due date, so it never appeared in the overdue list. It was the highest-scored Draft on the board (40/45) and it was skipped for that reason. The arithmetic survives as an evergreen tool — the EMI delta by loan size and tenure, sitting beside the shipped `/emi-repricing-clock/` — which is what the existing 4/10 revival score is pricing. Do not build it as news.
