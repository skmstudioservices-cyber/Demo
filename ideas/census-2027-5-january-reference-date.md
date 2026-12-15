# Census 2027's 5 January reference date — Goa, Uttar Pradesh and Punjab are counted on a different night

**Verdict given:** WEAK · **Notion score:** 29/45 · **Revival score:** 4/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 21 days

## Where it would live

**digipincode-india.** It is the only portfolio surface that owns an address layer — 155k+ pincode pages — and the census counts houses and districts, so a state-by-state reference-date table is on its subject. It is a weak host for money, not for the subject: a pincode page carries no transaction and no lead form.

Fifth slice of a story the pipeline already carries four times: the district pages card (due 20 January 2027), the self-enumeration card (10–24 January), the Phase II doorstep card (1 December) and the two-windows-by-state card (due 8 January). This record is the date spine those four need, not a new story.

## What it is

Census 2027 is not one night. The Gazette notification of 5 September 2026 sets the reference moment at 00:00 on 1 March 2027 for the country, then carves out three cases:

| Who | Reference moment |
|---|---|
| Ladakh; snow-bound non-synchronous areas of J&K, Himachal Pradesh and Uttarakhand | 00:00, 1 October 2026 |
| Goa, Uttar Pradesh, Punjab, and non-snow-bound Uttarakhand | 00:00, 5 January 2027 |
| Everywhere else | 00:00, 1 March 2027 |

Phase II, the Population Enumeration, runs during February 2027 — and as of 15 December 2026 the exact dates were still "to be notified in due course" (PIB, 30 March 2026). Phase I, the Houselisting and Housing Census, ran 1 April to 30 September 2026, with a 15-day self-enumeration window ahead of each state's 30-day field period (PIB, 1 April 2026).

The asset is one table — 36 rows of state or UT to reference date, plus the Phase II and self-enumeration windows — and a short FAQ answering "is my state counted on 5 January" and "what happens if I move house in January".

## How to build it

One static page on digipincode-india: a 36-row table, a three-line intro, a six-question FAQ, and a "last checked" date. Every cell comes from a single public document. No map, no feed, no scrape, no server.

**Effort:** about 3 hours, nearly all of it reading the notification carefully enough to get the four carve-out rows right — the snow-bound belt is easy to get wrong, and Uttarakhand appears in two different rows.

## How it makes money

Nothing direct. digipincode-india's pincode pages carry no transaction, no lead form and no affiliate relationship. The only value is a credibility and internal-link spine under the existing Census cards, and a page a journalist could cite when writing about the 5 January carve-out.

## Pros

- Every date is in one Gazette notification, so the build carries no data risk at all
- The carve-out is genuinely under-reported — 1 March is everywhere, 5 January almost nowhere
- Three hours, static, and no maintenance after the 1 March reference date
- Strengthens four pages that already exist rather than opening a new surface

## Cons

- Nobody searches a reference date with a wallet open; purchase intent is close to zero
- No money page: the host site earns nothing from a date table
- The window is 21 days and the page has no second life unless the Phase II data release is planned for
- It is the fifth Census slice of one story, and the first four have not shipped

## The fix — what would make it worth building

Build it only as a date spine the four live Census cards link to, not as a standalone asset, and only once at least one of those cards ships. The version that is actually worth money is the later one: when Phase II population data is released, pincode-level population becomes a real dataset, and this table is the frame that dataset hangs on. Revisit then, not now.

## As a reusable asset

A **"which date applies to my state" table** — one public notification, one carve-out list, 36 rows, a last-checked stamp. The same component serves any notification that varies by state: board exam dates, stamp duty revisions, state-specific compliance deadlines.

**Reusable as:** a state-varying deadline table component (notification + carve-out list + 36 rows + last-checked stamp), reused for board exam dates, stamp duty revisions and state-specific compliance deadlines.

**Revisit after:** 2028-04-01 — when Census 2027 Phase II data is released and pincode-level population becomes a dataset worth hosting

## Revival score: 4/10

Reason: the dates are hard, the build is three hours, and the carve-out is genuinely under-reported, so the page is cheap and correct. A 4 rather than 7 because nobody searches a reference date with intent to buy, the host site cannot monetise it, and it is the fifth Census slice in a pipeline that has not shipped the first four. A 4 rather than 1 because the same table is the frame for pincode-level population when Phase II data lands, and that version is worth money.

## Carried from the Notion card

- **Compact keywords:** census 2027 reference date; census 2027 date 5 january; population census 2027 goa date; census 2027 uttar pradesh date; census enumerator visit 2027; census 2027 punjab reference date. Demand evidence: none on file — digipincode-india's Search Console queries are pincode and post-office lookups, and no third-party volume figure was obtained this run.
- **Data needed:** reference dates from Gazette of India notification S.O. 4919(E), 5 September 2026 (censusindia.gov.in); Phase II timing from PIB, 30 March 2026; Phase I window from PIB, 1 April 2026.
- **Risk:** state no date beyond the Gazette notification and PIB releases; never print a Population Enumeration start date the Registrar General has not notified; no caste-enumeration commentary.
- **Notion card:** https://app.notion.com/p/437d732a925f81cf8cabe1672a58b414
