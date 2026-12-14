# SpiceJet has until 31 December to file - the listed-airline filing clock nobody is tracking (NO FIT)

**Verdict:** WEAK · **Original score:** 22/45 · **Revival:** 2/10 · **Tier:** T2 · **Window:** 17 days
**Notion card:** https://app.notion.com/p/436d732a925f81fa9392efc488e51075
**Source trend:** https://indianexpress.com/article/education/today-news-headlines-for-school-assembly-december-15-2026-kl-rahul-to-lead-delhi-capitals-in-ipl-2027-11004801/ (2026-12-14)

## Where it would live

Nowhere. No site in the portfolio covers listed companies, markets or aviation finance. Forcing this onto skmtools or a near-me site would be a fabricated match.

## What it is

SpiceJet appointed SRGA & Co as its statutory auditor after the previous auditor resigned, and said it is working towards filing its pending June-quarter financial results by 31 December 2026 (Indian Express, 14 December 2026). The clock is real and public. The page that would exist is a filing-deadline tracker across NSE-listed companies with overdue results - a public-records board, not an airline story.

## How to build it

1) Pull NSE and BSE filing records for overdue quarterly results. 2) Compute days overdue per company. 3) Publish a dated board with the exchange filing link per row. 20 hours, and it needs a markets data spine the portfolio does not have.

Effort: 20 hours.

## How it earns

None. A listed-company filing tracker would need a markets surface, and the portfolio has none.

## Pros

- The underlying dataset is public and structured
- A filing-deadline board would be genuinely uncrowded
- It repeats every quarter

## Cons

- Angle fit 1/5 - no markets surface exists
- HIGH defamation and market-abuse exposure on a distressed listed company
- Purchase intent 1/5 and no money page

## The fix

Do not build a SpiceJet page. If a markets surface ever exists, build the overdue-filings tracker across all NSE-listed companies and keep individual distressed companies out of the headline.

## reuse_as

Nothing. This one cannot become a tool or a reference table without a markets data spine.

## revisit_after

2027-01-05

## Revival score

2 - it only revives if the owner buys or builds a markets data surface, which is a separate business. As a standalone page it is a kill.

## Keywords

spicejet results date | spicejet auditor resignation | spicejet june quarter results | spicejet share price news - no first-party or third-party volume on file for any of these

## Data needed

SpiceJet's BSE and NSE filings: the auditor resignation, the appointment of SRGA & Co, and the stated intent to file the pending June-quarter results by 31 December 2026. Then the filing, or its absence, on 31 December.

## Risk

HIGH. A listed company in financial distress. Report filings and their dates only, never infer insolvency, never repeat market rumour, and attribute every characterisation to the exchange filing or the outlet that made it.
