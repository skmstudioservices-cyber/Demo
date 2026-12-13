# Build spec — The second-Saturday ration camp board

**Concept:** Tamil Nadu's second-Saturday ration camp — the monthly board of 19 Chennai zones and every taluk office
**Notion card:** https://app.notion.com/p/435d732a925f81bca0e2de7385b2e8e8
**Target site:** rationcardofficernearme
**Target path:** `/ration-card-camp-second-saturday/`
**Type:** trackers (a page holding a running number — days to the next camp)
**Tier:** T3 (recurring, monthly) · **Window:** 45 days · **Score:** 38/45
**Source trend:** Asianet News Tamil, "Tamil Nadu ration card camp services on second Saturday" — https://tamil.asianetnews.com/gallery/tamilnadu/tamil-nadu-ration-card-camp-services-second-saturday-n7ppv0b (12 Dec 2026)

## The forced-connection sentence

rationcardofficernearme exists to answer "where is my ration office", and the one day a month when that office is actually open for complaints and corrections is the second Saturday — so the site that owns the office owns the day.

## What changed from the parked version

The card was parked on 13 December 2026 with one objection: the asset's value looked like a complete list of 19 Chennai zones plus roughly 300 taluk offices, and that list is not in the source — building it is a scraping job, not a one-day build.

The build sidesteps the objection instead of paying it. **The page does not enumerate offices; it computes the date.** The date is derivable for every future month from the second-Saturday rule, so the page can be complete and correct with no scraping at all. The office lookup is handed to rationcardofficernearme's existing district and taluk pages, which is where it belonged anyway. What is left is a date engine plus the department's own district card table — both public, both already in hand.

## The linkable asset

**1,19,813 cards per Chennai zone per camp.** Chennai's two supply districts hold 22,76,443 family cards (North 10,95,507 + South 11,80,936, Policy Note 2026–27, position 31 Jul 2026) and are served by 19 zonal Assistant Commissioner offices (DIPR press release 1199, 8 Dec 2026). Divided, that is 1,19,813 cards per desk, against a state average of 71,960 per taluk desk (2,28,83,336 ÷ 318 taluks). Across the camp's 180 minutes, that is 0.09 seconds per card if every cardholder in the zone turned up once.

Every outlet has reported the camp. None has published the ratio. That ratio is the sentence a journalist can quote, and it is the sentence an AI answer can lift.

## Page structure, section by section

| # | Section | Content | Job |
|---|---|---|---|
| 1 | Masthead | Kicker "Tamil Nadu · PDS family card · monthly grievance camp"; H1 "The second Saturday board — when is the next camp, and how much can one desk carry?"; dek carrying the rule, the hours and the 2.29 crore cards; six chips (second Saturday, 10:00–13:00, no fee, 19 Chennai zones, 318 taluks, 2,28,83,336 cards) | Three facts above the fold |
| 2 | Hero clock | Left: next camp date, day of week, previous camp. Right: days-to-go as the big number, one computed sentence, and a line stating the date is computed, not announced | The running number |
| 3 | Calculator | Date input, district select (39 rows + Chennai combined), desks input; seven results — next camp, days, district cards, cards per desk per camp, minutes per card, share of state, and a readout comparing to the state average | The asset |
| 4 | Twelve-month calendar | Second Saturdays for the next twelve months, next one highlighted, past ones struck through | Bookmark and return value |
| 5 | District table | 39 districts, cards, share of state, cards per taluk desk at the state average; the selected district highlighted; state total in the footer | The reference table |
| 6 | What the camp does | Services list; what to carry, with the OTP requirement as the fifth step; the OTP warning box | The reason people bounce |
| 7 | The rule | The formula block, in monospace, with the worked Chennai example | What AI answers and journalists quote |
| 8 | FAQ | Six `<details>`, no JS: is it the 12th, is there a fee, missed this month, where is my camp, why divide by desks, does a correct card affect anything else | Long-tail capture |
| 9 | Sources | Seven rows, each with publisher and date | Trust |
| 10 | Money block | Ration office near me, district and taluk pages, pincode → taluk office | Conversion |

## Data table (columns and sources)

| Column | Where it comes from | Date | Note |
|---|---|---|---|
| Camp rule: second Saturday, every month, 10:00–13:00, all taluk offices | coimbatore.nic.in, "Special Grievance Redressal Camp for Family Cardholders to Be Held on 12.12.2026" | published 10 Dec 2026 | District-level confirmation of the state rule |
| Chennai: 19 zonal Assistant Commissioner offices; OTP to registered mobile | DIPR Tamil Nadu press release 1199 | 8 Dec 2026 | The primary government source for the Chennai count |
| Services: new card, add/delete name, address, mobile, duplicate, senior authorisation, FPS complaints | Asianet News Tamil | 12 Dec 2026 | Also News18 Tamil, 11 Dec 2026 |
| No fee; card corrections linked to Pongal gift hamper and Kalaignar Magalir Urimai Thogai | News18 Tamil | 11 Dec 2026 | Reported, not a rule the page verifies |
| 39 districts, card count each, total 2,28,83,336, beneficiaries 7,01,29,127 | Food and Consumer Protection Department, Policy Note 2026–27, table 1.1 | position as on 31 Jul 2026 | Transcribed row by row; the 39 rows sum exactly to the published total |
| 318 taluks; 39 supply districts (Chennai split North/South) | TNPDS portal figures | read 14 Dec 2026 | Used only for the state average |
| 99.99% mobile-linked, 99.83% Aadhaar-linked | Policy Note 2026–27 | 31 Jul 2026 | Explains why the OTP rule bites |

**Do not add** a per-district taluk count or a per-district camp attendance figure. Neither is published; the page uses the state average and says so. Do not print a camp date as announced — every date on the page is computed and labelled computed.

## The arithmetic (as implemented)

```
dow(y, m, 1)     weekday of the 1st, Sunday = 0 … Saturday = 6
firstSat(y, m)   1 + ((6 − dow(y, m, 1)) mod 7)
camp(y, m)       firstSat(y, m) + 7
nextCamp(t)      camp(t.y, t.m) if that date ≥ t, else camp of the following month
days(t)          nextCamp(t) − t, whole days
perDesk(d, k)    d.cards ÷ k
minutesPerCard   180 ÷ perDesk(d, k)
share(d)         d.cards ÷ 22,883,336 × 100
stateAverage     22,883,336 ÷ 318 = 71,960
```

No weights and no judgement: every output is a date difference or a division. The only user-set input is the desk count, which is 19 for Chennai (sourced) and must be set by the reader elsewhere.

**Sample run, 14 December 2026, Chennai, 19 desks:** 1 Jan 2027 is a Friday (dow 5) → firstSat = 1 + ((6−5) mod 7) = 2 → camp = 9 Jan 2027. Days = 17 (14 Dec to 31 Dec) + 9 = 26. Cards = 22,76,443. perDesk = 22,76,443 ÷ 19 = 1,19,812.79 → 1,19,813. minutesPerCard = 180 ÷ 1,19,813 = 0.001502 min = 0.090 s. share = 9.95%. Ratio to state average = 1.66×.

## Copy blocks

**Headline:** The second Saturday board — when is the next camp, and how much can one desk carry?

**Subhead:** Tamil Nadu runs a family-card grievance camp on the second Saturday of every month, 10 am to 1 pm, at every taluk supply office and at Chennai's 19 zonal Assistant Commissioner offices. The dates are not announced one by one — they follow a rule.

**The quotable line:** Chennai's 19 zonal camp desks carry 1,19,813 family cards each — 1.66 times the state average of 71,960 per taluk desk, and 0.09 seconds of camp time per card if every cardholder in the zone turned up once.

**Call to action:** Find the office for your taluk — the date tells you when, the office tells you where.

**Second CTA:** Search your pincode to get the taluk office address.

## SEO

**Title (formula `Target Keyword | Benefit or Searcher's Outcome`):**
`Ration Card Camp Near Me | Next Camp Date and What to Carry (Tamil Nadu)`

**Meta description (154 characters):**
`Tamil Nadu's family card camp is the second Saturday of every month, 10 am–1 pm. Get the next date, the days left, and the office for your taluk.`

**H1:** The second Saturday board — when is the next camp, and how much can one desk carry?
**H2s:** Run it for your district · The next twelve camps · Every district, and what one camp desk carries · What the camp actually does — and what it cannot · The rule, written out · Questions people ask at the counter · Sources

**Compact keywords targeted:** ration card camp near me · குடும்ப அட்டை முகாம் · ration card name add camp · new family card apply tnpds · ration card office near me chennai · family card correction camp · ration card camp second saturday

Demand evidence: the Tamil phrase carried 20,000+ searches on Google Trends India, 13 Dec 2026 — a third-party estimate, tallyrake.com/trending. rationcardofficernearme has no Search Console impressions on file, so this is a create-demand page, not a harvest page.

## Schema

- `FAQPage` — the six questions, marked up verbatim from the FAQ block.
- `Dataset` — the district card table: name, description, temporalCoverage "2026-07-31", spatialCoverage "Tamil Nadu", creator Food and Consumer Protection Department, variableMeasured "Family cards in circulation".
- `WebPage` with `datePublished`, `dateModified`, and `about` pointing at the Public Distribution System.
- **Do not** mark up the camp as an `Event` with a fixed date. A recurring computed date marked up as an event will be wrong eleven months out of twelve; the FAQ and Dataset carry the machine-readable weight instead.

## Internal links to money pages

| Anchor | Destination | Why |
|---|---|---|
| Ration office near me | `rationcardofficernearme` home / city pages | The primary money page |
| Your district's taluk offices | `rationcardofficernearme/district/<district>/` | 39 rows in the table each link here |
| Find the taluk office by pincode | `digipincode-india` pincode page | The pincode → office join the portfolio already owns |
| Family card services in Chennai's 19 zones | `rationcardofficernearme/chennai/` | The 19-zone reader lands here |

## Named outreach list

| Who | Why they would run it | How to pitch |
|---|---|---|
| **Dinakaran** (Tamil daily, district pages) | Ran the Chengalpattu camp piece on 12 Dec 2026 with the shop-level detail; a district table with card counts is a ready graphic | Send the 39-row table as a CSV with the source line |
| **Dinamalar** | Covers card-correction notices weekly in the run-up to Pongal | Offer the January camp date (9 Jan) plus the OTP warning |
| **Daily Thanthi / dtnext** | dtnext ran the "no cards to be blocked" story on 1 Oct 2026 with the 2.28 crore figure — they already use the number | Offer the per-desk ratio as the follow-up |
| **News18 Tamil** | Published the no-fee and Pongal-gift link on 11 Dec 2026 | Offer the free calculator as the embedded asset |
| **Asianet News Tamil** | Originated the camp explainer on 12 Dec 2026 | Credit them as the source trend; offer the next-date engine |
| **The News Minute** | Runs Tamil Nadu governance explainers with data | The 1.66× ratio is their kind of lede |
| **LiveChennai** | Published the OTP clarification on 10 Dec 2026 for the 19 zones | Offer the zone-by-zone card counts |
| **Ananda Vikatan / Maalaimalar** | Consumer-rights columns that answer reader letters about card corrections | Offer the "what to carry" checklist as a box |
| **r/Chennai and r/tamilnadu** | Recurring threads asking when the camp is and whether the phone is compulsory | Answer with the computed date and the OTP line, no link drop |
| **TNPDS help Facebook groups** | Where the "I missed the camp" questions actually get asked | Same answer, plain text, date computed |

## AI visibility plan

- **The quotable statistic:** 1,19,813 cards per Chennai zone per camp, 1.66× the state average.
- **The method paragraph:** the second-Saturday rule written as four lines of arithmetic, so a model can re-derive the date rather than copy one.
- **The table:** 39 rows with a published total that the rows sum to exactly — the check that makes the page citable.
- **Schema:** FAQPage plus Dataset, not Event.
- **Structure:** every number is in text, not an image; the district table is a real `<table>`; the page works with JavaScript disabled for everything except the clock.
- **Crawlable:** rationcardofficernearme should add the camp rule to its `llms.txt` once it exists, so AI answers cite the office page rather than a news article.
