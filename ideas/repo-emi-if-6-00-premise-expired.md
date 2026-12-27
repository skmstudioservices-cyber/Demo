# If the repo goes to 6.00% on 4 December — what happens to a ₹40 lakh home loan (banksnearme)

**Verdict:** PARK · **Original score:** 40/45 · **Revival:** 4/10 · **Tier:** T1 · **Window:** 10 days
**Notion card:** https://app.notion.com/p/429d732a925f81a6a81ddac1d5bb6714
**Source trend:** https://economictimes.indiatimes.com/markets/stocks/news/rbi-raises-repo-rate (RBI decision, 4 December 2026)
**Sibling card:** "Repo at 5.50% on 4 December — the EMI delta table by loan size and tenure" (score 38, NEW NICHE, https://app.notion.com/p/425d732a925f816582bbf55679843070) — written against a different forecast of the same meeting, and expired the same day.

## Where it would live

banksnearme, as a home-loan EMI block on the city pages, or on a policy-money site if one is ever built.

## What it is

A conditional page: if the Monetary Policy Committee moves the repo to 6.00% on 4 December, here is what a ₹40 lakh home loan costs after the pass-through. The premise was a forecast of a decision that was due in days.

## Why it was not built this run

The decision landed on 4 December 2026 and the portfolio's own log already carries the number: the RBI raised the repo 50 bps to 6.00%, and a ₹50 lakh / 25-year loan moves from ₹36,950 to ₹38,591 a month, with a flat EMI stretching the tenure by 49 months (log entry, 5 December 2026, citing Moneycontrol's worked example). So the conditional card's premise is no longer conditional, and the *other* card in the pipeline — "The EMI delta table, by loan size" — was already refreshed with the real numbers on 5 December. Building this one now would be a second page on one decision, competing with the card the owner already has.

Its window was 10 days from the 4 December decision, which closes on 14 December 2026. There is no reason to spend a build day on the last three days of it.

## How to build it

Do not build it as written. Fold it into the existing EMI delta table as a "what the next MPC would do" block: three repo scenarios (±25 bps, +50 bps) across five loan sizes, computed from the same formula. Two hours, and it keeps the page alive between meetings instead of dying on one.

**Effort:** 2 hours as a fold-in; 4 hours as a standalone page (not recommended).

## How it earns

banksnearme city pages → home-loan comparison block → lead-gen partnership that does not exist yet. The monetisation is unbuilt, which is the second reason not to spend a build on it.

## Pros

The arithmetic is real and reproducible: EMI = P × r × (1+r)^n / ((1+r)^n − 1), where r is the monthly rate and n the number of months. A table of deltas by loan size is genuinely useful and nobody in the near-me cluster publishes one. Zero data cost — it is pure arithmetic on a published rate.

## Cons

The premise expired before the build started, so the page would launch as history rather than news. A duplicate of an existing, already-refreshed card. banksnearme has only 144 impressions in Search Console for "banks nearby" (1 Nov – 2 Dec 2026) and no measurable EMI demand at all — the phrases carry no measured volume. And financial-advice framing is exactly what the portfolio's own rules tell this cluster to avoid.

## The fix

Stop writing conditional pages about decisions that are days away. Write the *table* — every loan size against every plausible rate step — and update one number when the decision lands. The conditional headline is the thing that expires; the table does not.

## Reuse as

A free EMI-step calculator: enter loan amount, tenure and current rate, get the EMI at −50, −25, base, +25 and +50 bps side by side, plus the tenure stretch at a flat EMI. That is a tool with a job, it survives every MPC, and it feeds the same lead-gen path.

## Revisit after

2027-02-05 (the next MPC announcement date on the published calendar; verify before relying on it)

## Keywords

home loan emi after repo hike (no measured volume) | repo rate 6 percent emi calculator (none) | emi increase 50 bps (none) | bank repo linked lending rate 8.85 (none) | banks nearby (144 impressions, Search Console 1 Nov – 2 Dec 2026)

## Data needed

The repo rate and the effective date (RBI, published), the current EBLR spread per lender (each bank's own page), and the loan-size ladder. No scraping; all of it is on the RBI and lender sites.

## Risk

Medium. Any page that tells a borrower what a rate change "means for them" reads as financial advice. Keep it arithmetic — EMI at a stated rate — and never a recommendation on fixed versus floating. The portfolio rule for this cluster is explicit: no advice, only numbers.

## Why revival is 4, not 8

The arithmetic is good and the shape is reusable, but there is no measured demand, no money page behind it, and the moment has passed. It becomes worth building when the next MPC date approaches and only as the fold-in described above — never as this card.

## 27 December 2026 — re-scored, skipped on the window

The highest-scored Draft card in the Pipeline this run (40/45, PARK, T0, window 10 days, no due date set). It was skipped because the trend is the 4 December 2026 RBI decision and its 10-day window closed on 14 December 2026. The score was fine; the calendar was not. Revisit when the next MPC date is announced.

## 28 December 2026 — re-scored, skipped on the tie-break

40/45, PARK, no due date. Still skipped: the trend is the 4 December 2026 RBI MPC and its 10-day window closed on 14 December 2026. It remains one of the highest-scored Draft cards in the Pipeline and is still not buildable.
