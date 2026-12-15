# Build spec — Delhi's 99 services now have a deadline

- **Slug:** `delhi-service-deadline-clock`
- **Build type:** `tools` (a checker that computes a statutory date and a rupee exposure)
- **Concept (Notion card):** Delhi's 99 services now have a deadline — the 1-to-82-day board and the officer who pays ₹250 a day
- **Score:** 40/45 · **Verdict:** SHIP NOW · **Tier:** T0
- **Target site:** `rationcardofficernearme`
- **Target path:** `/delhi-service-deadline/`
- **Window:** publish by 2026-12-18 · hard stop 2027-12-14 (the Act has no expiry; the day-counts expire when the schedule is published)
- **Source trend:** https://indianexpress.com/article/cities/delhi/delhi-government-delivery-deadline-99-public-services-11006022/ (15 Dec 2026)
- **Secondary sources:** Hindustan Times 14 Dec 2026; The Tribune 14 Dec 2026; The Statesman 14 Dec 2026; PTI via ThePrint 14 Dec 2026; Delhi Act No. 10 of 2026, gazetted 27 Aug 2026.

## Why this page and not a news post

The story is a list of 99 services with a number attached to each. Nobody can use a list of 99. Everybody with an application pending in Delhi can use one answer: *when is my deadline, and how many days over is the officer*. The page converts a 99-row government notification into a single computed date, and it is the only surface in the portfolio that sits next to a Delhi ration-card holder at the moment they are chasing an application.

## Page structure, section by section

1. **Form strip (masthead).** Three tracked mono cells: `Form T-99 · statutory clock`, `Delhi Act No. 10 of 2026`, `Notified 14 December 2026`. Sets the register before a word of prose: this is a document, not a blog.
2. **H1.** "Ninety-nine Delhi services now have a deadline. Here is the clock, and the ₹250 a day it costs the officer who misses it." Two claims, both sourced, both checkable.
3. **Standfirst.** The notification, the 11 departments, the 1–82-day range, and one sentence on what the page does.
4. **Dateline strip.** Five dated facts in one tracked line: 99 services / limits 1–82 days / penalty ₹250 a day capped at ₹5,000 / appeal decided in 30 days / checked against 15 Dec 2026. The strip is the page's contract: everything below is dated.
5. **Answer band — above the controls.** The statutory deadline as a full date, the basis line (received + limit), a rotated rubber stamp reading `OVER BY n DAYS` or `WITHIN TIME · n DAYS LEFT`, and five KPIs: days since receipt, days left, days over, penalty accrued, appeal deemed filed. A reader who trusts the number never touches a field.
6. **Control panel.** Six presets (the services whose day-count is in the public reporting), a day-limit field constrained 1–82, a receipt date, a check date defaulting to today. Each field carries its statutory anchor (section 5(5) for receipt, section 5(6) for online submission).
7. **Penalty meter.** A single horizontal bar from ₹0 to ₹5,000 with a hard marker at the cap (day 20). It turns green when no default has accrued. This is the most quotable element on the page.
8. **Working block.** Every substitution printed in mono, each result in stamp red. The page can never display a number it cannot derive.
9. **The spread table.** One application (received 1 Dec 2026, checked 15 Dec 2026) run against five limits: 1, 7, 30, 60 and 82 days. Shows the 81-day gap between the fastest and slowest notified service.
10. **Who carries the 99.** The department table: counts as reported, day-counts where named, designated officer where named, and an explicit `not stated per service` everywhere the reporting is silent.
11. **The Act's own clock.** Four steps: day 0, the notified limit, +1 day (appeal deemed filed), 30 days (Authority decides). Names the section for each step.
12. **FAQ block.** Five questions, including "does the penalty go to me" (no — section 8(iii), treasury) and "do weekends count" (the Act does not say; this page counts calendar days and says so).
13. **Sources grid.** Six rows, each a full URL with the publication date right-aligned in mono.
14. **Footer.** Staging note, the no-tracking promise, and the "arithmetic, not legal advice" line.

## The formula the prototype computes

```
D  = R + L                          statutory deadline
U  = C − R                          calendar days since receipt
O  = max(0, U − L)                  days over the limit
P  = min(250 × O, 5000)             penalty accrued, section 8(i)
A  = D + 1                          appeal deemed filed, section 7(1)–(2)
AD = A + 30                         Authority decision due, section 7(7)
RD = A + 7                          direction to deliver, section 7(5)
CAPDAY = 5000 / 250 = 20            days of default to reach the cap
```

Inputs and their weight: **L** (notified limit, 1–82 days) sets the deadline and therefore every downstream date — it is the only input that changes the *shape* of the answer. **R** (receipt date) shifts the whole clock. **C** (check date) moves only U, O and P. The penalty is linear in O at ₹250 a day and flat after day 20.

**Sample run (the number in the reply and on the card):** L = 7 (marriage registration under the Hindu Marriage Act), R = 1 December 2026, C = 15 December 2026.
D = 8 Dec 2026 · U = 14 · O = 14 − 7 = 7 · P = min(250 × 7, 5000) = ₹1,750 · A = 9 Dec 2026 · AD = 8 Jan 2027 · RD = 16 Dec 2026.

## Data table

| # | Field | Values | Source | Date |
|---|---|---|---|---|
| 1 | Services notified | 99 | Indian Express | 15 Dec 2026 |
| 2 | Departments | 11 | Hindustan Times, Tribune | 14 Dec 2026 |
| 3 | Time-limit range | 1 to 82 days | Indian Express, PTI | 14–15 Dec 2026 |
| 4 | Labour department services | 27 | Indian Express, HT | 14–15 Dec 2026 |
| 5 | Revenue department services | 22 | Indian Express, HT | 14–15 Dec 2026 |
| 6 | State Sainik Board services | 14, limit 30 days | Indian Express, Tribune | 14–15 Dec 2026 |
| 7 | DTC services | 8 | Indian Express, Tribune | 14–15 Dec 2026 |
| 8 | Food and Supplies (ration card) services | 8 | Indian Express, Tribune | 14–15 Dec 2026 |
| 9 | SC/ST/OBC and Minorities Welfare services | 7 | Indian Express | 15 Dec 2026 |
| 10 | Social Welfare services | 3 — Family Benefit Scheme, old-age pension approval, unemployment allowance for persons with disabilities | Indian Express | 15 Dec 2026 |
| 11 | Trade and Taxes services | 3 | Indian Express | 15 Dec 2026 |
| 12 | Departments named but not counted | Women and Child Development, Environment, Weights and Measures | Indian Express, Tribune | 14–15 Dec 2026 |
| 13 | Marriage registration, Hindu Marriage Act | 7 days | Indian Express, HT, Statesman | 14–15 Dec 2026 |
| 14 | Conducting a marriage | 60 days | Indian Express, HT | 14–15 Dec 2026 |
| 15 | Mukhyamantri Tirth Yatra Yojana services | 60 days | Indian Express, HT | 14–15 Dec 2026 |
| 16 | Payment and relief; payment and recovery of government dues | 60 days | Indian Express | 15 Dec 2026 |
| 17 | Designated officers | Tehsildars, SDMs, District Magistrates | Indian Express, HT | 14–15 Dec 2026 |
| 18 | Appellate authorities | District Magistrates, Divisional Commissioners, Additional District Magistrates, SDMs | Statesman, HT | 14 Dec 2026 |
| 19 | Penalty | ₹250 per day, maximum ₹5,000 per case | Delhi Act No. 10 of 2026, s.8(i) | 27 Aug 2026 |
| 20 | Rejection penalty | lump sum ₹250–₹5,000 | Act, s.8(ii) | 27 Aug 2026 |
| 21 | Penalty destination | Government treasury | Act, s.8(iii) | 27 Aug 2026 |
| 22 | Clock start | receipt of a complete application; online submission deemed received | Act, s.5(5)–(6) | 27 Aug 2026 |
| 23 | Appeal | automatic on breach; application deemed the appeal | Act, s.7(1)–(2) | 27 Aug 2026 |
| 24 | Authority decision | within 30 days | Act, s.7(7) | 27 Aug 2026 |
| 25 | Direction to deliver | 7 days, no notice needed | Act, s.7(5) | 27 Aug 2026 |
| 26 | Act commencement | by notification; notification issued 14 Dec 2026 | Act, s.1(3); HT | 27 Aug 2026 / 14 Dec 2026 |

**Deliberately absent:** a day-count for any service the reporting does not name. 92 of the 99 services sit in eight departments and only six individual day-counts are public. The page prints `not stated per service` in those cells rather than a plausible number.

## Copy blocks

**Headline (H1):** Ninety-nine Delhi services now have a deadline. Here is the clock, and the ₹250 a day it costs the officer who misses it.

**Subhead:** The Department of Information Technology has notified time limits for 99 public services across 11 departments under the Delhi (Right of Citizen to Time Bound and Ease of Delivery of Services) Act, 2026. The limits run from 1 day to 82 days. Enter the limit that applies to your service and the date your complete application was received: this page prints the statutory deadline, how many days you are over, the penalty the officer has accrued, and when your appeal is deemed to have been filed.

**The quotable line** (the sentence a journalist lifts, and the one the page is built to earn):

> The ₹250 a day is a liability on the officer, not compensation to you — section 8(iii) sends it to the government treasury. What you get is a date you can now calculate.

**Second quotable line, for the meter:**

> At ₹250 a day the ₹5,000 cap is reached on the twentieth day of default, so any delay longer than 20 days carries the same maximum exposure.

**Call to action:** Find the limit printed on your acknowledgement slip, enter it above, and screenshot the working block. That screenshot, with the date on it, is what you attach when you chase the file.

**Secondary CTA (money path):** "Which office holds your file? Find your Delhi ration office, its address and its hours →" linking to the site's Delhi office pages.

## SEO

- **Title (formula: Target Keyword | Benefit or Searcher's Outcome):** `Delhi service deadline 2026 | Work out your exact date and the ₹250-a-day penalty`
- **Meta description (155 chars):** `99 Delhi services now carry a 1–82 day deadline under the 2026 Act. Enter your limit and receipt date to get the deadline, days over and the ₹250-a-day penalty.`
- **H1 keyword placement:** "Delhi", "services", "deadline", "₹250" all inside the first 90 characters.
- **Compact keywords targeted** (each with its demand evidence):
  - `delhi service deadline 99 services` — no Search Console footprint measured; demand inferred from the 14–15 Dec 2026 coverage wave. **Estimate, not a measured figure.**
  - `delhi right to service act complaint` — no measured volume; the Act's short name is the query shape.
  - `delhi marriage registration 7 days` — the day-count is in HT, IE and Statesman; the query follows the announcement.
  - `ration card apply delhi time limit` — no measured volume for `rationcardofficernearme` in Search Console (portfolio audit, 5 Dec 2026); this page is the demand test, not a bet on an existing number.
  - `delhi service delay penalty 250 per day` — the penalty rate is the story's most-quoted number.
  - `delhi ration card officer near me` — the site's own head term, already served by the city pages.
- **No figure above is a measured search volume.** Search Console has no query data for this site in the 1 Nov – 2 Dec 2026 window; the page is built on news demand and the site's own head term, and should be re-scored on impressions at the next audit.

## Schema markup

`WebApplication` + `FAQPage` + `BreadcrumbList`, plus a `HowTo` for the three-step input sequence.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "Delhi service deadline and penalty calculator",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any browser",
      "isAccessibleForFree": true,
      "offers": {"@type": "Offer", "price": "0", "priceCurrency": "INR"},
      "about": {"@type": "Legislation", "name": "The Delhi (Right of Citizen to Time Bound and Ease of Delivery of Services) Act, 2026", "legislationIdentifier": "Delhi Act No. 10 of 2026", "legislationDate": "2026-08-27"},
      "datePublished": "2026-12-15",
      "dateModified": "2026-12-15"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type": "Question", "name": "Does the ₹250-a-day penalty go to the applicant?", "acceptedAnswer": {"@type": "Answer", "text": "No. Section 8(iii) of the Delhi Act No. 10 of 2026 requires the penalty to be deposited in the Government treasury. It is a liability on the designated officer, not compensation to the applicant."}},
        {"@type": "Question", "name": "Why does the penalty stop at ₹5,000?", "acceptedAnswer": {"@type": "Answer", "text": "Section 8(i) caps it at ₹250 per day of default subject to a maximum of ₹5,000 in each case. At ₹250 a day the cap is reached on the twentieth day of default."}},
        {"@type": "Question", "name": "Do weekends and public holidays count towards the time limit?", "acceptedAnswer": {"@type": "Answer", "text": "The Act does not say. Section 5(5) starts the limit from the date of receipt of a complete application and sets no exclusion for holidays, so this calculator counts calendar days."}},
        {"@type": "Question", "name": "How long do I have to wait after the deadline passes?", "acceptedAnswer": {"@type": "Answer", "text": "The appeal is deemed filed automatically the day after the deadline under section 7(1)-(2), and the Citizen Grievance Redressal Authority must decide it within 30 days under section 7(7)."}}
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://rationcardofficernearme.pages.dev/"},
        {"@type": "ListItem", "position": 2, "name": "Delhi", "item": "https://rationcardofficernearme.pages.dev/delhi/"},
        {"@type": "ListItem", "position": 3, "name": "Service deadline clock"}
      ]
    }
  ]
}
```

## Internal links to money pages

| Anchor text | Target | Why |
|---|---|---|
| Find your Delhi ration office | `/delhi/` city page | The page's natural next step; carries the office addresses and hours |
| Ration card services in Delhi — the 8 now on a clock | `/delhi/ration-card/` | Service-level page that should carry this clock inline |
| Which pincode is your office in | `https://digipincode.india-in.workers.dev/` | The portfolio's address spine; a natural cross-link on every Delhi page |
| Delhi service deadlines, all 11 departments | `/delhi/services/` (to be created) | Hub page; this clock becomes its lead tool |
| Karva Chauth and other deadline tools | `https://skmtools.pages.dev/` | Cross-portfolio link, no traffic cost |

## Named outreach list

| Who | Why they would cite it | Angle to pitch |
|---|---|---|
| **Indian Express — Delhi city desk** | Broke the 99-service notification on 15 Dec 2026 | "We turned your 99-row list into a calculator that prints the deadline and the penalty" |
| **Hindustan Times — Delhi** | Ran the 1–82 day and ₹5,000 framing on 14 Dec | The 20-day cap arithmetic is a fresh number their story does not carry |
| **The Tribune Delhi bureau** | Published the department counts | The department table with `not stated per service` gaps is a story in itself |
| **Livelaw** | Covers Delhi High Court and citizen-rights litigation | The section 8(iii) point — penalty to treasury, not to the citizen — is the legal hook |
| **Bar and Bench** | Same, with a wider young-lawyer readership | The 30-day Authority clock and the 7-day direction power under section 7(5) |
| **Delhi-based RTI and civic accounts on X** (e.g. RTI activists covering Delhi government services) | They chase individual files | A dated screenshot of the working block is a shareable artefact |
| **r/delhi** | Citizens asking "how long does a ration card take" | Post the tool once, answer three threads with the arithmetic, no link-spam |
| **TheBetterIndia / LocalCircles Delhi** | Consumer-rights explainers | "Your application is now a legal deadline — here is how to read it" |
| **NGO service centres (e.g. Delhi-based CSC and ration-card help desks)** | They file applications for citizens daily | A printable one-pager of the six published day-counts |
| **egov / Elets eGovernance** | Covered the notification on 14 Dec | A tool that operationalises a notified reform is their house story |

## Promotion

Lift `index.html` into `rationcardofficernearme` at `/delhi-service-deadline/` inside the site's Astro layout, keep the palette and the meter, add the JSON-LD above, add a one-line clock strip to every Delhi city page, add the page to `sitemap.xml` and `llms.txt`, and wire the email capture: "tell me when the notification's schedule publishes the other 93 day-counts". Never mark Shipped or Approved — the owner promotes.
