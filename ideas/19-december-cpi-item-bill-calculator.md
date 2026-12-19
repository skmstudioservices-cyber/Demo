# November CPI at 6.17% - the item-by-item bill, and which of your six monthly bills actually moved (skmtools)

**Verdict:** PARK · **Original score:** 27/45 · **Revival:** 7/10 · **Tier:** T1 · **Window:** 20 days
**Notion card:** https://app.notion.com/p/43bd732a925f81768e64e5f148f46593
**Source trend:** https://www.capitalmarket.com/markets/news/the-week-that-was-news/sensex-nifty-snap-2-week-winning-streak-amid-inflation-concerns/1755014 (2026-12-18)

## Where it would live

skmtools, as a household inflation calculator that routes to the existing EMI and FD tools. Not a news site and not a near-me site: this is arithmetic, which is what skmtools sells.

## What it is

Retail inflation was 6.17% in November 2026, above the RBI's 6% tolerance band for a second month, with cereals and pulses leading and core at 4.5% (Capital Market, 18 Dec 2026; RBI statement, 4 Dec 2026). The page a household actually wants is not the headline: it is 'my six bills, last November against this November'. The calculator takes six monthly amounts and applies the item-wise CPI index for each category.

## How to build it

1) MoSPI November CPI item-wise indices for cereals, pulses, edible oils, fuel and light, and miscellaneous. 2) Six input rows with defaults from the index weights. 3) Output: the change per bill and the total, with the index used printed under each row. 4) A monthly refresh job that takes 20 minutes. 5 hours first build.

**Effort:** 5 hours.

## How it earns

skmtools audit enquiry, indirectly, and the existing EMI calculator as the next step: the reader who sees their grocery bill rise is one click from the loan question. No affiliate.

## Pros

Official monthly data with a fixed release calendar; the arithmetic is the product, which is on-brand for skmtools; it refreshes itself every month and becomes more useful with age; it feeds two existing tools.

## Cons

No purchase intent at the point of entry - the reader is curious, not buying. The headline number is covered by every business daily. One month of data makes a thin page, and a wrong index choice per category would quietly mislead.

## The fix

Build it in mid-January, when the December print gives two data points and a direction. Publish the index used per row so a reader can check the arithmetic, and refresh monthly rather than rebuilding.

## Reuse as

A monthly 'your basket' calculator with a saved basket in local storage, plus a shareable result card. That is a tool with a job, and it is the natural lead magnet for the skmtools audit form.

## Revisit after

2027-01-15

## Revival score

7/10 - 7 - the numbers are public, monthly and unambiguous, and skmtools already hosts the arithmetic-tool pattern this needs. It is parked only because the December print lands in mid-January and the same page with two months of data is a better build than one month.

## Keywords

november 2026 cpi inflation | inflation calculator india | which items became costlier november | food inflation cereals pulses | 6.17 percent inflation meaning. Demand evidence: no figure obtained this run for these phrases; 'inflation calculator' is an established evergreen set, but that is an assumption, not a measurement.

## Data needed

Item-wise CPI indices for the six bill categories, monthly, from MoSPI. RBI projections, labelled as projections. No private or proprietary price data.

## Risk

Economic commentary, not advice. Label every RBI projection as a projection, print the index behind every row, and keep the food-inflation framing descriptive rather than political.
