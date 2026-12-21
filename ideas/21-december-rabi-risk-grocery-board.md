# El Nino, low reservoirs and a 6.1% CPI - the rabi risk board that prices the March grocery bill

**Verdict:** WEAK · **Original score:** 28/45 · **Revival:** 5/10 · **Tier:** T4 · **Window:** 120 days
**Notion card:** https://app.notion.com/p/43dd732a925f8143862ada3a5c0ed1c1
**Source trend:** https://www.rbi.org.in/SCRIPTs/BS_PressReleaseDisplay.aspx?prid=64116 (2026-12-04)

## Where it would live

No portfolio site. bharatlive is the closest - an India open-data wall - but it has no agri vertical and no mandi feed. Forcing it there would need the data spine before the page.

## What it is

A single dated chain, all from the RBI's 4 December 2026 statement: headline CPI rose from 5.5% in September to 6.1% in October, the first breach of the 6% upper tolerance in two years; food prices rose broadly across cereals and pulses; the MPC explicitly attributes this to 'prevailing El Nino conditions' hitting farm productivity; and it flags 'low reservoir levels and higher temperatures associated with a strong El Nino' as a risk to rabi crop production and therefore rural demand. The page turns that into one table: which rabi crop, which window it is sown and harvested in, which CPI category it feeds, and what the RBI's own Q4 forecast of 6.1% implies for the March print.

## How to build it

1) Quote the RBI statement verbatim for every number, with the paragraph. 2) Build a crop-to-CPI-category table from the CPI basket weights, sourced to MoSPI. 3) Do not publish a price forecast - publish the RBI's forecast and label it as theirs. 4) Add a reservoir-level row only if CWC publishes it dated. Four hours, most of it sourcing.

**Effort:** 4 hours.

## How it earns

None the portfolio can currently take. Grocery-price pages monetise on ads at scale, which needs volume the portfolio does not have in this niche.

## Pros

The RBI hands you a dated, attributable causal chain from weather to your grocery bill, which almost nobody has written plainly. The page has a 120-day life and refreshes naturally at the next CPI print.

## Cons

No host, no purchase intent, and the whole page is one institution's forecast restated. The moment it adds a per-commodity price table it needs a mandi feed, and a stale mandi table is worse than no table.

## The fix

Ship it as a five-row reference table inside bharatlive's existing open-data wall rather than as a page - the chain, the crop, the CPI category, the RBI's own forecast, the source paragraph. That is a 45-minute edit, not a build.

## Reuse as

A 'what the RBI says feeds your grocery bill' reference table, reusable every quarter when the MPC statement lands - the row format takes the next statement's numbers without a rebuild.

## Revisit

2027-03-01 - after the February CPI print, when the rabi harvest either confirms or kills the RBI's own forecast

**Revival score 5/10** — 5 - the RBI's own December statement gives a dated, quotable chain from El Nino to rabi output to food inflation, which is the hardest kind of number to find. But it needs a data or agri host the portfolio does not have, and any per-commodity price table needs a mandi feed nobody is refreshing.

## Keywords

why are food prices rising india, cpi food inflation december 2026, rabi crop el nino india, when will inflation come down india (all unattributed - no volume data on file)

## Data needed

CPI 6.1% October 2026 and 5.5% September 2026, food and core splits, El Nino attribution, rabi risk language, CPI forecast 5.3% FY27 with Q3 6.3% and Q4 6.1% - all from the RBI Monetary Policy Statement dated 4 December 2026. Crop-to-CPI-category mapping from the MoSPI CPI basket weights. Reservoir levels only from CWC, dated.

## Risk

Do not turn a weather-driven price risk into a scarcity story or a disaster narrative - that is on the brand-safety list. Publish the RBI's forecast as the RBI's, never as the site's. No farmer, trader or company should be named as responsible for a price.
