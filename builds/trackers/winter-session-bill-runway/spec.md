# Build spec — Winter Session 2026 bill runway

**Concept:** 21–30 December, seven sittings, six Bills — the Winter Session board that lists what each Bill changes for you (bharatlive)
**Type:** tracker · **Tier:** T0 · **Score:** 39/45 · **Verdict:** BUILD NEXT
**Target site:** bharatlive → `/parliament/winter-session-2026/`
**Hub build:** `/builds/trackers/winter-session-bill-runway/`
**Built:** 2026-12-21 · **Publish by:** 2026-12-27 · **Hard stop:** 2026-12-30

## The one sentence a journalist would quote

Seven sittings, eight government items — 0.875 sittings per item against a floor of three for a new Bill, or 29 per cent of what the listed business needs.

## Why now

Parliament's Winter Session opened on 21 December 2026 and closes on 30 December 2026, with seven sittings spread over ten days and no sitting from 25 to 27 December (PRS Session Alert, 17 December 2026; Policy Grounds, 16 December 2026). Eight government items are listed: six new Bills, one Bill already introduced in March 2026, and the first batch of Supplementary Demands for Grants (PRS, 17 December 2026; SCC Times, 18 December 2026). Every outlet has published the list. Nobody has published the queue arithmetic — how many sittings each item needs against how many are left after the items ahead of it. That gap is the whole asset, and it stays live for nine days.

## Page structure

1. **Masthead.** Kicker (Parliament · Winter Session 2026 · 21–30 December), H1, dek, and a freshness stamp — "Session data checked 21 Dec 2026, 12:30 IST" — beside the headline, not in the footer. The verification date is part of the promise on a page that is only true for nine days.
2. **Four-fact strip.** 7 sittings in 10 days · 8 government items · 0.88 sittings per item · 29 Bills already pending. Each fact carries a one-line explanation underneath. This strip is the screenshot and the paragraph a journalist lifts.
3. **The runway calculator.** Date field (21–30 December only), item select (the eight listed items), and an "items listed ahead of it" field the reader can override. Output panel: slack, the arithmetic line, a three-cell ledger (sittings left / queue / needed), and the latest sitting the item can start and still clear its minimum.
4. **The ten days.** A 10-cell calendar strip marking the seven sitting days and the three off days by name (Christmas, weekend). Past days dim as the reader moves the date.
5. **The board, as listed.** Eight rows in the government's own listed order: item, stage on 21 December, what it changes for you in one sentence, sittings needed, queue, slack, read. The selected row carries a left rule.
6. **The arithmetic, all of it.** The formula, where the 3 comes from, where the 2 comes from, why the queue carries weight 1.0, and four things the model deliberately does not do. A dashed callout repeats the quotable line.
7. **Every number, with its date.** Eight sources, each with the exact figures it supports and its publication date.
8. **FAQ.** Six questions, first one open.
9. **Footer.** Staging status and the refresh instruction.

## The data table (columns and sources)

| Column | Where it comes from | Dated |
|---|---|---|
| Session dates, 7 sittings, 29 Bills pending, 1 listed for passage, 6 for introduction | PRS Legislative Research, Session Alert — prsindia.org/sessiontrack/winter-session-2026/session-alert | 17 Dec 2026 |
| Seven legislative items in the government's listed order; Bill objectives | SCC Times, Winter Session legislative agenda — scconline.com/blog/post/2026/12/18/winter-session-legislative-agenda-2026-bills/ (Parliamentary Bulletin Part II) | 18 Dec 2026 |
| Corporate Laws (Amendment) Bill introduced 23 Mar 2026, JPC report 3 Aug 2026 | The Hindu — thehindu.com/news/national/winter-session-of-parliament-government-lists-six-new-bills-including-stricter-anti-doping-law/article71829870.ece | 18 Dec 2026 |
| Seven legislative items + one financial item; day-one business (three GST Bills, Corporate Laws Bill) | NDTV Profit — ndtvprofit.com/india/parliament-s-winter-session-to-begin-from-dec-21-gst-overhaul-to-new-bills-what-s-on-agenda-12491498 | 20 Dec 2026 |
| Banking Bill and GST Council 57th-meeting content; 7 sittings over 10 days | Business Standard — business-standard.com/india-news/parliament-winter-session-gst-corporate-laws-anti-doping-bills-on-agenda-126122100126_1.html | 21 Dec 2026 |
| No sittings 25–27 Dec; SDG is the mandatory item; 2026-27 BE ₹53,47,315 crore; 2025-26 first batch ₹1,32,268.85 crore gross | Policy Grounds — policygrounds.press/post/2328853/ | 16 Dec 2026 |
| FM presents first batch of supplementary demands on 21 Dec | CNBC-TV18 — cnbctv18.com/business/finance/parliament-winter-session-fm-supplementary-grants-gst-banking-bills-on-agenda-20057865.htm | 21 Dec 2026 |
| Session summoned 21–30 Dec by the President; Christmas accounted for | DD News — ddnews.gov.in/en/parliaments-winter-session-to-be-held-from-december-21-to-30/ | 21 Dec 2026 |
| **Still missing:** the rupee value of the 2026-27 first-batch supplementary demands, and the Lok Sabha / Rajya Sabha day-wise List of Business | Department of Economic Affairs OM dated 21 Oct 2026 confirms the batch but not its size (dea.gov.in) | **Data Collector** |

## The formula (as shipped)

```
F = R − Q − M
R = sitting days left from the checked date (7 on 21 Dec, 0 after 30 Dec)
Q = government items listed ahead of this one × weight 1.0
M = 3 if not yet introduced, 2 if already introduced
F ≥ 2 comfortable · F = 1 or 0 tight · F < 0 does not fit as listed
```

Capacity line: C = 7 ÷ 8 = 0.875 sittings per item; coverage = 0.875 ÷ 3 = 29.2%.

## Copy blocks

**Headline:** Seven sittings, eight items: what actually fits before 30 December

**Subhead:** The session runs ten calendar days and sits on seven of them. Eight government items are listed for it. This board does the one piece of arithmetic nobody has printed: how many sittings each item still needs, and how many are left after the queue ahead of it.

**The quotable line:** Seven sittings, eight government items — 0.875 sittings per item against a floor of three for a new Bill, or 29 per cent of what the listed business needs.

**Call to action:** Set the queue to zero for the item you care about and see whether it clears its floor. Then check it against the day's List of Business.

## SEO

**Title (formula: target keyword | benefit):** `Winter session 2026 bills list | What each of the 8 items changes, and what fits by 30 December`

**Meta description (154 characters):** `Parliament's winter session 2026 has 7 sittings and 8 government items. See what each Bill changes for you, and the queue arithmetic behind 30 December.`

**H1:** Seven sittings, eight items: what actually fits before 30 December

**Compact keywords:** winter session 2026 bills list · parliament winter session 21 december 2026 · banking corporate governance reforms bill 2026 · anti doping amendment bill 2026 · corporate laws amendment bill 2026 · gst amendment bill introduced today · 29 bills pending parliament

Demand evidence: none measured. There is no Search Console property carrying this query set, and bharatlive has no impressions on record in the 1 Nov – 2 Dec 2026 window. This is a link-earning reference board, not a volume play — it is scored on link magnet (5/5), not on purchase intent (1/5).

## Schema markup

`Article` + `FAQPage` + `Dataset` on the same page, JSON-LD in the head:

- **Article** — headline, datePublished 2026-12-21, dateModified (bumped daily), author Organisation SKM Studio, about `Legislative session`, `isAccessibleForFree: true`.
- **FAQPage** — the six FAQ answers verbatim. This is what wins the AI answer citation.
- **Dataset** — name "Winter Session 2026 government business", `temporalCoverage: 2026-12-21/2026-12-30`, `variableMeasured`: sittings available, sittings needed, queue position, slack. `license` and `creator` set. The dataset block is what makes the page quotable by a data desk rather than only by a news desk.

## Internal links (money path)

- `/parliament/` hub on bharatlive — the standing index this page joins.
- The GST change table on bharatlive — the three GST Bills are three of the eight rows; the table is where a reader goes next when the Bill actually passes.
- The 31 December expiry index — the NCT of Delhi Laws Bill extends a 31 December 2026 deadline, and that index is the page that lists every such cliff.
- skmtools' AI-visibility checker — the only commercial surface in the path, and it is one link, in the footer, not in the body.

No paywall. A parliamentary calendar behind a paywall is worth nothing to a journalist and nothing to a crawler.

## Outreach list (named, with why)

| Who | Why they would link |
|---|---|
| **PRS Legislative Research** (prsindia.org) | They publish the session alert; this page adds the queue arithmetic to their own list. Credit them as the source in the first line. |
| **Factly** (factly.in) | Runs a legislative and data desk; needs exactly this kind of sourced, dated table for explainers. |
| **IndiaSpend / Article 14 data desk** | Data-first newsroom, publishes "what the numbers say" pieces on Parliament's productivity. |
| **How India Lives** | Data journalism outlet; the 22-sittings-floor-against-7-available line is a chart waiting to happen. |
| **Policy Grounds** | Already wrote the seven-sittings money essay on 16 December 2026; this is the instrument their argument lacked. |
| **Medianama** | Covers the GST amendment Bills from the compliance side; the GST rows are three of the eight. |
| **ThePrint / Scroll explainer desks** | Both publish session explainers within 48 hours of opening day and cite tables. |
| **SCC Times** (scconline.com) | Legal audience, already published the legislative agenda; the queue arithmetic is the missing half. |
| **Taxscan / TaxGuru** | Practitioner newsletters that will lift the three GST rows with a link if the table is copyable. |
| **Bharat Live newsletter (own)** | The first distribution, not the last. |

Outreach order: PRS and Policy Grounds first (they have standing and already wrote on it), then the data desks, then the tax newsletters. One email each, the table pasted inline, the link in the second paragraph, no attachment.

## Verification (proved, not asserted)

Run in Node on 2026-12-21 against the shipped constant array:

- 2026-12-21 → R = 7; slacks: Banking 4, CGST 3, IGST 2, UTGST 1, NCT Delhi 0, Anti-Doping −1, Corporate Laws −1, SDG −2.
- 2026-12-24 → R = 4; Banking 1, CGST 0, IGST −1.
- 2026-12-26 (no sitting) → R = 3; Banking 0, CGST −1.
- 2026-12-30 → R = 1; every item negative.
- Capacity 7 ÷ 8 = 0.875; coverage 0.875 ÷ 3 = 29.2%; listed floor 6×3 + 2 + 2 = 22 sittings.

## Risk line

Political controversy. Publish the Bill list, each Bill's stated objective and its dated status only. Attribute the "shortest session in two decades" and the speaking-time criticism to the parties that made them; never adopt either in the page's own voice. Never predict what will pass — the board states arithmetic on the listed order and says so three times, including a caveat that the day-one plan already departs from that order. No named individual's conduct is described anywhere on the page.
