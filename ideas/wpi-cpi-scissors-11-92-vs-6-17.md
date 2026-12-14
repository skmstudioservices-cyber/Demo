# The WPI-CPI scissors - wholesale at 11.92% and retail at 6.17% in the same month (bharatlive)

**Verdict:** PARK · **Original score:** 29/45 · **Revival:** 5/10 · **Tier:** T0 · **Window:** 30 days
**Notion card:** https://app.notion.com/p/436d732a925f81d7b07dc6e738444eab
**Source trend:** https://www.thehindu.com/business/markets/stock-markets-close-unchanged-amid-profit-taking-in-it-fmcg-shares/article71813800.ece (2026-12-14)

## Where it would live

bharatlive, the portfolio's India open-data wall. It can publish a two-series monthly board without editorialising. It does not work on any near-me site, and it does not work on skmtools, which sells a business-visibility audit rather than macro data.

## What it is

November 2026: WPI inflation eased to 11.92% on softer food and fuel prices, while CPI rose to 6.17% from 6.09% - its second month above the RBI's 6% tolerance band, with food at 9.04% (The Hindu and Forbes India, both 14 December 2026). The gap between the two series is the pipeline pressure nobody charts month to month. The page plots both series since January 2026 and marks the months where the gap widened or narrowed.

## How to build it

1) Pull twelve months of CPI and WPI releases from MoSPI and the Office of the Economic Adviser. 2) Store as JSON with release dates. 3) Plot the two series and the gap. 4) Add the manufactured-products and primary-articles split inside WPI. 6 hours.

Effort: 6 hours.

## How it earns

bharatlive itself. There is no purchase-intent page behind a macro chart; monetisation would be sponsorship of the data wall or a gated state-level Excel extract.

## Pros

- Official statistics only, so the risk is close to zero
- The gap is a real analytical point that no Indian site plots monthly
- Six hours to build and it refreshes itself every month

## Cons

- Purchase intent 1/5 - nobody buys anything after reading it
- bharatlive has no commercial surface to route a reader to
- The November CPI print is already carried by the real-rate board card, so this adds a second macro chart to a portfolio that earns nothing from macro

## The fix

Attach it to a buyer: publish the public board free and put a per-state, per-product-group Excel extract behind an email gate for FMCG and packaging procurement teams. That turns a chart into a lead.

## reuse_as

A small free tool: 'what has your basket done since January' - pick five CPI sub-groups, get the cumulative rise and the month each peaked. Sourced entirely from MoSPI releases.

## revisit_after

2027-01-14

## Revival score

5 - the build is trivial and the data is free, so it comes back the moment bharatlive has a gated extract or a sponsor. It stays at five because no purchase ever follows a macro chart.

## Keywords

wpi inflation november 2026 | wpi vs cpi difference india | wholesale inflation 11.92 | cpi 6.17 november - no first-party or third-party volume on file for any of these

## Data needed

Monthly CPI and WPI series from MoSPI and the Office of the Economic Adviser: November 2026 CPI 6.17% with food at 9.04%, WPI 11.92%. Twelve-month series for both, plus the manufactured-products and primary-articles split inside WPI.

## Risk

LOW. Official statistics only, each series named with its issuing office and release date. No forecast presented as fact.
