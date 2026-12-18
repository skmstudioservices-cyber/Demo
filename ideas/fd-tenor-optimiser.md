# The four-bank FD tenor optimiser - which tenor actually pays most after quarterly compounding (banksnearme)

**Verdict:** PARK · **Original score:** 31/45 · **Revival:** 6/10 · **Tier:** T0 · **Window:** 21 days
**Notion card:** https://app.notion.com/p/43ad732a925f8109acd0f64c022f0de9
**Source trend:** https://www.thehindubusinessline.com/money-and-banking/sbi-hdfc-bank-hike-fd-rate-on-select-maturities-up-to-35-basis-points/article71823170.ece (2026-12-16)
**Filed:** 18 December 2026, while `builds/tools/fd-hike-windfall/` shipped from the same trend.

## Where it would live

banksnearme, as a sibling of the shipped /fd-hike-windfall/ calculator and of /fd-rate-ladder/. Same page shell, one extra max() across rows.

## What it is

The shipped calculator answers 'what is the hike worth'. The question that follows it, in the same session, is 'so which tenor should I pick'. The optimiser takes an amount and a bank, prices every published tenor band with quarterly compounding, and returns the tenor with the highest maturity - plus how much the second-best tenor gives up. SBI's own card makes the point: 6.50% for one year, 6.65% for two to three years, 6.75% on the 777-day scheme (SBI rate page, effective 15 December 2026), so the best tenor is not the best rate once the tenor differs.

## How to build it

1) Collect the full tenor ladder for SBI, HDFC Bank, ICICI Bank and Bank of Baroda from each bank's own rate page. 2) Normalise into one table: bank, tenor days, card rate, senior premium, effective date. 3) Price each row at the reader's amount. 4) Rank tenors within the selected bank only. 5) Print the gap to the runner-up. 2 hours once the ladder data exists; the arithmetic is already written and tested in builds/tools/fd-hike-windfall/index.html.

**Effort:** 2 hours.

## How it earns

banksnearme city pages, the same money page as the shipped calculator: tenor table -> 'which branch' -> city page -> nearest branch with deposit counter. Secondary: mapsnearme listing upsell for co-operative banks and NBFCs, which pay above card rate and have no visibility anywhere.

## Pros

The demand arrives in the same session as the shipped page, so the internal link is free and the intent is already proven. The arithmetic is built and self-tested. The page answers a question the reader has already asked themselves, which is the cheapest kind of page to justify.

## Cons

Two of the four banks' ladders are not on file, so a four-bank version cannot ship today without an invented cell. A ranking page sits one sentence away from advice. It competes with every bank's own calculator for the query, and those are first-party and free.

## The fix

Collect ICICI Bank's and Bank of Baroda's full ladders first (about 90 minutes), then build with four banks and rank tenors only, never banks. Ship it as the second tab of the shipped calculator rather than a separate page, so it inherits the traffic instead of competing for it.

## Reuse as

A 'best tenor' widget embedded in every bank city page, fed by the same rate table as the shipped calculator. As a standalone free tool it is also the natural lead magnet for a deposit-rate alert newsletter.

## Revisit after

2027-02-15

## Revival reason

6/10 - the demand and the arithmetic are both already proven by the shipped sibling, and the only blocker is two banks' rate ladders. It loses four points because a ranking page is one wording away from financial advice, and because every bank ships its own free calculator for the same question.

## Keywords

fd tenor comparison; which fd tenure is best; fd rates 2 years vs 3 years; fixed deposit calculator quarterly compounding; सावधि जमा. Demand evidence: only the Hindi phrase has measured volume - #1 in India, 10,000+ band, Google Trends India 18 Dec 2026, read through glyphsignal.com, a third-party estimate. The English set carries no volume evidence yet and must be labelled as such on the card.

## Data needed

Full tenor ladder (band, card rate, senior premium, effective date) for SBI and HDFC Bank (on file, 15-16 Dec 2026), plus ICICI Bank and Bank of Baroda (missing). Each from the bank's own rate page, not from an aggregator.

## Risk

Ranking tenors is arithmetic; ranking banks is advice. Restrict to within-bank ranking, state every effective date, model no tax, and never say 'best FD'.
