# Advance tax, 15 March 2027 — the last 25%, and the 234C interest on the instalment everyone forgets

**Verdict given:** WEAK · **Notion score:** 24/45 · **Revival score:** 4/10
**Tier:** T3 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 95 days

## Where it would live

**No host.** skmtools is the only plausible surface, because the asset is arithmetic and skmtools is the portfolio's calculator page. It fits badly: skmtools sells a business-visibility audit to an Indian small business, not tax help, so a tax calculator there earns a visit it cannot convert. Every other cluster is further away — the near-me sites answer "where is the nearest X", examstatus answers "when is my exam", digipincode answers "which post office".

Companion, not a duplicate, to two records already in this library: `advance-tax-15-december-234c-arithmetic.md` (the 234C interest page, PARK, revival 5) and the live Notion card for the 15 December instalment. One page with four date rows serves all four instalments.

## What it is

Advance tax is paid in four instalments: 15 June (15%), 15 September (45%), 15 December (75%) and 15 March (100%, cumulative). The March instalment is the one that catches a small business that under-provisioned in December, because the shortfall is measured against the full year, not the quarter. Section 234C charges 1% per month for three months on a December shortfall and 1% for one month on a March shortfall, so the two dates carry different penalties for the same missing money.

The asset is one page: four inputs that belong to the user (estimated annual tax, paid so far, instalment date, date actually paid), the interest computed in the browser with the formula printed, a worked example at three income levels, and the statutory threshold table with the section reference.

## How to build it

Fork the shape already agreed for the December page rather than building twice: a single HTML page, four inputs, a formula block that prints the arithmetic, no server, nothing leaving the browser. Check the 234C thresholds against the Act text rather than a blog — that check is most of the work.

**Effort:** about 5 hours, and only if it is built once for all four dates.

## How it makes money

Nothing direct. There is no tax property in the portfolio and no practitioner behind it. The only route is the skmtools audit enquiry, which is a mismatch: someone who arrives for a 234C number is not shopping for a visibility audit. This is the reason the card is WEAK rather than BUILD NEXT.

## Pros

- The dates are statutory and recur four times a year, so the page compounds without maintenance
- The arithmetic is verifiable and cheap: no data feed, no scrape, no licence
- The query set is small but high-intent — a person searching "advance tax 15 march" is filing, not browsing
- A calculator that prints its own formula is exactly the shape the portfolio's best pages use

## Cons

- No host site. This is the third tax-deadline card in a row with no home, and the previous two were not built — that is the log telling us something, not bad luck
- No Search Console evidence: no tax property appears in the 83-property list, so there is no measured demand
- Tax content invites advice-adjacent framing, and the portfolio has no practitioner to stand behind it
- A wrong 234C number is a real harm to a real person, so the page has a higher accuracy bar than a near-me list

## The fix — what would make it worth building

Build it as one page in June 2027, not four pages across a year, and only if a tax-adjacent surface exists by then — either a paid skmtools tier that includes compliance tools, or a dedicated tax domain. Without one of those, the page is a free utility earning links the portfolio cannot monetise, and it should stay here.

## As a reusable asset

A **statutory-deadline calculator** pattern — a date, a percentage, a penalty formula, the arithmetic printed in the page. The same component serves 234C, TDS interest under 201(1A), GST late fees and MSME 45-day payment interest. The pattern is worth more than any one instalment.

**Reusable as:** a statutory-deadline calculator component (date + rate + penalty formula, printed arithmetic) reused for 234C, TDS 201(1A), GST late fees and MSME 45-day interest.

**Revisit after:** 2027-06-01 — build once for all four instalments ahead of the June date, or kill it

## Revival score: 4/10

Reason: the arithmetic is solid and the dates recur, but there is still no host site and no measured demand, and the same shape has been parked twice without being built. A 4 rather than a 0 because the component is reusable and the June 2027 window is a clean single build; a 4 rather than a 7 because nothing has changed since the December card was parked.

## Carried from the Notion card

- **Compact keywords:** advance tax 15 march 2027; advance tax last instalment 100 percent; section 234c interest calculator; advance tax due date march 2027. Demand evidence: none on file — no tax property in the portfolio appears in the 83-property Search Console list, and no third-party volume figure was obtained this run.
- **Data needed:** the CBDT instalment schedule (15 June 15%, 15 September 45%, 15 December 75%, 15 March 100%) and the Section 234C interest rules, read from the Act text rather than a blog.
- **Risk:** low legal exposure if the page is arithmetic only. It must never read as tax advice — no tax site, no practitioner, no opinion on what anyone should pay.
- **Source trend:** https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1 (Income Tax Department, portal guidance, checked 10 December 2026)
- **Notion card:** https://app.notion.com/p/432d732a925f812896b5f3a4762c7343
