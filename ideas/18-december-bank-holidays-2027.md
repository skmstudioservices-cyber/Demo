# Bank holidays 2027 - the state-wise board, and the RBI list that is not published yet (banksnearme)

**Verdict:** PARK · **Original score:** 30/45 · **Revival:** 7/10 · **Tier:** T3 · **Window:** 90 days
**Notion card:** https://app.notion.com/p/439d732a925f8138b52fdaf356090d65
**Source trend:** https://tallyrake.com/trending/ (2026-12-17)

## Where it would live

banksnearme, as a national board with city pages underneath. banksnearme already carries the branch-level query set ('banks nearby', 144 impressions, Search Console 1 Nov - 2 Dec 2026) so the branch page is the landing surface and the holiday board is the seasonal layer above it.

## What it is

On 17 December 2026 'बैंक अवकाश' (bank holiday) sat in India's Google Trends top ten at the 10K+ volume band. The query returns every December because the next year's holiday list is what people want in the last two weeks of the old one. The asset is one national table: date, weekday, holiday name, scope (all-India or named states), and whether it is gazetted or restricted - plus a countdown to the next bank holiday at the top, and one city page per state capital so 'bank holidays in Pune 2027' has somewhere to land.

## How to build it

1) Wait for the RBI's annual Negotiable Instruments Act holiday list - it is not published as of 18 December 2026, and every row depends on it. 2) Take the three national gazetted days (26 January, 15 August, 2 October) from the Constitution, not from a news list. 3) Add each state's own notified list, one row per state, sourced to that state's gazette. 4) A scheduled Worker that recomputes 'next bank holiday' and stamps the last-checked date. 5) City pages generated from the same table. 5 hours once the RBI list exists.

**Effort:** 5 hours.

## How it earns

banksnearme city pages, then lead-gen to a savings-account or loan comparison partner. The click path is 'is my bank open on 1 January' -> city page -> nearest branch -> apply link. Display revenue alone will not pay for the refresh.

## Pros

Demand is dated and recurring, not a guess. The countdown makes the page useful on every one of the 365 days, not just the 15 holidays. The city-page split is exactly the template the near-me cluster already runs, so there is no new design work. Nobody keeps a state-wise version current - the top results are all re-typed national lists.

## Cons

The RBI list is not out, so nothing can be built today without inventing dates. The list has to be re-verified every year or the page becomes actively harmful. State restricted holidays differ from the RBI list and from each other, which triples the verification job. banksnearme has a thin measured footprint, so this is a recurring asset rather than a traffic bet.

## The fix

Build it the day the RBI list lands, with a 'last verified' stamp on the page and a yearly calendar reminder in the pipeline. Until then, the only thing worth publishing is the countdown plus the three constitutional dates.

## Reuse as

A small free tool: 'is my bank open on <date>' - pick a date and a state, get open or closed plus the reason. The same component serves school holidays, exam days and government office closures, which is why it is worth building once.

## Revisit after

2026-12-28

## Revival reason

7/10 - the demand is measured, dated and returns every December, and the only blocker is a publication date, not a missing site or a missing buyer. Build it within 48 hours of the RBI list appearing.

## Keywords

bank holiday 2027 list; bank holidays in 2027 maharashtra; bank holiday tomorrow; RBI bank holiday list 2027; bank holidays january 2027. Demand evidence: 'बैंक अवकाश' in India's Google Trends top 10 on 17 Dec 2026 at the 10K+ band - a third-party estimate read off Google Trends by tiltrake.com and 48hrstrends.com, both dated 17 Dec 2026. No Search Console figure for this query on banksnearme.

## Data needed

1) RBI's annual Negotiable Instruments Act holiday list for 2027 - not published as of 18 Dec 2026. 2) The three national gazetted dates from the Constitution. 3) Each state's 2027 restricted-holiday notification, one per state. 4) The Google Trends demand signal (17 Dec 2026) for the keyword evidence only.

## Risk

A wrong holiday date is a wasted trip, so every row needs its notification cited and the page needs a visible last-verified stamp. Never print a 2027 date before it is notified. Do not merge the RBI list with state restricted holidays into one undifferentiated column.
