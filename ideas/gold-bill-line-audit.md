# Gold bill-line audit — paste the invoice, check all six lines

**Verdict given:** PARK · **Notion score:** 33/45 · **Revival score:** 7/10
**Tier:** T4 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 365 days

## Where it would live

NEW NICHE — the same gold property `gold-rate-today` argues for. No existing site has standing on consumer-rights auditing of jewellers: the near-me cluster answers "where is the nearest X", digipincode answers paperwork, and skmtools answers website visibility. The forced-connection sentence needs a site that does not exist yet.

## What it is

A checker that takes the six lines of a jeweller's gold invoice — metal value, wastage, making charge, the two GST lines, the hallmarking fee — and places each one against the published fair range for that piece type. It answers one question: is this bill shaped like a normal bill, or is one line doing the work?

The 10 December 2026 build (`builds/tools/gold-rate-today`) already computes the forward bill. This is the reverse: read a bill someone has already been given and find the line that is out of range.

## How to build it

Two halves, and only one of them is code. The arithmetic is the same six lines as `gold-rate-today`, run backwards against a range table keyed by piece type (plain chain, bangle, mangalsutra, bridal set, jadau). The hard half is input: a bill arrives as a photograph, and getting six labelled numbers out of a photograph of an Indian jeweller's invoice is a parser problem, not a design problem.

**Effort:** about 14 hours — 3 for the range table and the checker, 11 for the bill parser and the test corpus.

## How it makes money

Same path as `gold-rate-today`: city rate pages carry display revenue, jeweller listings carry lead-gen, and a "get your bill checked" form captures an email that a consumer-rights newsletter can hold. No portfolio site monetises this today.

## Pros

- The demand is published and ranked: "Gold rate today" was India's No.1 fastest-rising search of 2026 and "Silver rate today" No.6 (Google Year in Search 2026, India, 9 December 2026)
- The arithmetic is deterministic and already written — the range table is the only new data
- It is the natural second page on a gold property: rate → bill → audit is one audience walking one path
- A dated correction already exists to anchor it: the BIS hallmarking fee is ₹75 per gold article since 14 September 2026, not ₹45

## Cons

- The parser is the product, and it is the part that cannot be shipped in an afternoon
- No corpus of real bills exists yet, so the first version would be tested against invented examples — the exact failure mode that makes a checker wrong on real input
- A tool that tells someone their jeweller overcharged is one step from a complaint about a named shop
- Bill formats vary by state, by chain and by whether the jeweller itemises at all; many bills have one lump sum, which the tool cannot audit

## The fix — what would make it worth building

Ship `gold-rate-today` first and put a "was your bill like this?" upload on it. Thirty real bills from that page's own audience is the corpus. With the corpus, the parser becomes a weekend and the range table can be tested rather than asserted. Without it, do not build.

## As a reusable asset

What this becomes instead of a page: a bill-line audit component for any itemised invoice with a service charge and a tax — a hospital bill, a car service bill, a wedding vendor bill. The six-line shape is generic; only the range table changes.

**Reusable as:** A generic itemised-invoice auditor — swap the range table, keep the parser.

**Revisit after:** 2027-01-10, or immediately if `gold-rate-today` clears 5,000 sessions and starts collecting bills.

## Revival score

7 - demand proven by a published No.1 rank, arithmetic already shipped, and the only blocker is a corpus the first build can generate for free. Not higher because a wrong audit is worse than no audit. **Re-scored 1 Jan 2027: a gold build now exists in the hub (builds/tools/gold-true-cost, gold-rate-today, gold-chain-true-cost, all Dec 2026) and the NEW NICHE argument is live — the fix has moved from impossible to a domain decision.**

## Carried from the Notion card

- **Compact keywords:** jeweller bill check; gold bill making charges check; is my gold invoice correct; making charge percentage check; gold jewellery bill format; wastage charge in gold bill. Demand evidence: no volume claimed — Google publishes rank order only for Year in Search 2026.
- **Money page:** New niche. City-rate display plus jeweller affiliate, plus a consumer-rights lead form.
- **Data needed:** fair making-charge ranges by piece type (DigiRake 2026; Aditya Birla Capital, 14 Oct 2024); wastage 3–7% on 916 gold (IIFL Finance, 24 May 2024); GST split 3% + 5% (Aditya Birla Capital); hallmarking ₹75 per gold article from 14 Sep 2026 (BIS Amendment Regulations 2026, via Economic Times, 16 Sep 2026); a corpus of anonymised real bills.
- **Risk:** consumer-complaint adjacency and defamation. Compare against published ranges, never name a shop, never say "you were cheated".
- **Notion:** https://app.notion.com/p/432d732a925f81f1bbb0f7ab81f9dc77
- **Source trend:** https://blog.google/intl/en-in/products/indias-year-in-search-2026-moments-looks-and-memes-that-trended-this-year/ (9 December 2026)
