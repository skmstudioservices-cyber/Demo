# Four banks, one repo hike — who passed the 50 basis points through first

**Verdict:** PARK · **Original score:** 34/45 · **Revival:** 6/10 · **Tier:** T0 · **Window:** 21 days
**Notion card:** https://app.notion.com/p/423d732a925f817ebe69e46b27bb10f5
**Source trend:** https://m.economictimes.com/wealth/borrow/higher-emis-ahead-on-sbi-loans-state-bank-of-india-hikes-eblr-rllr-and-mclr-rates-check-latest-lending-interest-rates/amp_articleshow/136749324.cms (2026-12-15)

## Where it would live

banksnearme — the city and branch pages, as the rate surface the near-me cluster already owns.

## What it is

SBI moved EBLR and RLLR by 50 basis points on 15 December 2026, but the question a borrower actually has is whether HDFC, ICICI and Kotak did the same, on what date, and by how much. The asset is a bank × benchmark × effective-date board, sorted by the date the bank moved rather than the size of the move — the timing is the part nobody publishes.

## How to build it

8 hours. Four banks, three benchmarks each, one effective date per cell. The arithmetic is a single column of basis points; the work is reading four rate cards on the same day and dating every row.

**Effort:** 8 hours.

## How it earns

Mid. banksnearme city pages carry branch listings and listing enquiries; a rate comparison pulls a borrower who is close to a decision, which is the best traffic that site can get. No direct affiliate path.

## Pros

- Comparison tables are the shape that earns links in personal finance
- Every cell is a published rate with a date, so the page cannot be wrong, only late
- The SBI Reset Board already proves the format and the arithmetic

## Cons

- Needs a second bank to move before there is a comparison at all
- Blocker is data collection, not build: four rate cards re-read daily while the story is live
- A stale comparison is worse than no comparison — it will be quoted for months after it expires

## The fix

Build it only when a second bank reprices, and order the rows by the date each bank moved. That single ordering decision turns a commodity table into the only page that answers "who blinked first".

## Reuse

**reuse_as:** A permanent "which bank repriced when" reference table, refreshed at each MPC, linked from every banksnearme city page.

**revisit_after:** 2027-02-10 (the 3–5 February 2027 MPC)

## Keywords

which banks raised home loan rates december 2026 | hdfc vs sbi home loan rate after repo hike | bank eblr change date list | who passed on repo hike first | home loan rate comparison december 2026

## Data needed

Four banks' published EBLR/RLLR/MCLR rate cards with effective dates, captured on the same day. SBI's is live at sbi.bank.in (updated 14 December 2026); the other three need their own rate-card pages, not news summaries.

## Risk

Arithmetic and published rates only. Never rank banks as "best" and never imply a switch is advisable — that is financial advice, and this portfolio does not give it.

## Revival score

**6/10** — the format is proven and the demand is real, but the page cannot exist until a second bank moves. The ordering fix (by date moved, not by size) is what makes it worth building when that happens.
