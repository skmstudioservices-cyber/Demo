# Build spec — Tirumala Vaikuntha Dwara Darshan Ticket Clock

| | |
|---|---|
| **Slug** | `tirumala-vaikuntha-dwara-clock` |
| **Build type** | tracker — a page holding a running number |
| **Concept** | TTD Vaikuntha Dwara Darshan — the six ticket-release dates on one countdown page (templesnearme) |
| **Notion card** | https://app.notion.com/p/426d732a925f810685b6c8c069d40710 |
| **Target site** | templesnearme (Tirumala / Tirupati pages) |
| **Target path** | `/tirumala/vaikuntha-dwara-darshan-2026/` |
| **Tier** | T2 — future-dated, date known |
| **Score** | 40/45 · SHIP NOW |
| **Window** | 32 days. Publish by 29 Nov 2026; hard stop 29 Dec 2026 (festival ends) |
| **Hub URL** | https://skm-lab.pages.dev/builds/trackers/tirumala-vaikuntha-dwara-clock/ |

## 1. Why this page, in one sentence

TTD published six ticket-release moments between 28 November and 8 December for a ten-day festival, and the only thing a devotee needs is to know which moment is next and which quota works on the day they want — one clock answers both.

**The forced-connection sentence:** this works because templesnearme can credibly claim the "when can I actually get in" question for Tirumala, and it already holds the Tirumala and Tirupati temple pages the searcher lands on afterwards.

## 2. Page structure, section by section

1. **Masthead.** Kicker `Tirumala · Vaikuntha Dwara Darshan 2026`. H1 with the deadline in it. A one-paragraph standfirst. A freshness stamp: *Schedule checked 28 November 2026 · Source TTD release, 27 November 2026 · All times IST*. The date of verification is part of the promise on a ticket page.
2. **Hero clock.** The next release window, named, with a live d/h/m/s countdown and one line of action ("have the portal login and payment ready before 10 am"). This is the screenshot people share and the block that makes the page a tracker rather than an article.
3. **Three tiles.** Ticket-calendar elapsed as a percentage with a progress bar; days to Vaikunta Ekadasi; the 46-hour gap between e-DIP closing and allotment. The third tile is the page's own finding — nobody else publishes it.
4. **The six windows, in order.** A numbered ladder, one row per window: date and time in IST, which darshan dates it covers, a status chip (released / open now / upcoming / closed) and a live "in 1d 15h" or "opened 8h ago". The row that is open right now is tinted.
5. **Pick your darshan day.** A date picker for 20–29 December. It returns which routes exist that day, with the reason for each exclusion. This is the part that answers the real question — *can I use a ₹300 ticket on Ekadasi?* — without making the reader cross-reference two tables.
6. **Which quota works on which day.** A ten-row matrix, one column per route, filled dot or empty ring. Ekadasi and Dwadasi rows are tinted and marked.
7. **What TTD has not published.** A dashed-rule callout: the release gives dates and times but no quota sizes and no price for SRIVANI or donor darshan. The page says so instead of inventing a number.
8. **FAQ.** Six questions in `<details>` blocks, the first open.
9. **Sources and warning.** Three dated links, then a bordered warning: unofficial countdown, portal wins, never buy from an agent.

## 3. The data table

| Column | Value | Source | Date |
|---|---|---|---|
| Window 1 | SRIVANI darshan tickets, 28 Nov 2026, 10:00 IST, darshan 22–29 Dec | TTD CPRO release, news.tirumala.org | 27 Nov 2026 |
| Window 2 | ₹300 Special Entry Darshan, 30 Nov 2026, 10:00 IST, darshan 22–29 Dec | TTD CPRO release | 27 Nov 2026 |
| Window 3 | e-DIP registration for Slotted Sarva Darshan, 1 Dec 10:00 → 5 Dec 17:00 IST, tokens for 20–21 Dec | TTD CPRO release; News18 | 27 Nov 2026 |
| Window 4 | e-DIP allotment, 7 Dec 2026, 15:00 IST | TTD CPRO release; News18 | 27 Nov 2026 |
| Window 5 | Donor darshan quota, 8 Dec 2026, 10:00 IST | TTD CPRO release | 27 Nov 2026 |
| Window 6 | Vaikuntha Dwara Darshan, 20–29 Dec 2026; Ekadasi Sun 20 Dec, Dwadasi Mon 21 Dec | TTD CPRO release; The Hindu | 27 Nov 2026 |
| Exclusion | No VIP Break Darshan and no ₹300 SED on 20–21 Dec, except protocol dignitaries | TTD CPRO release; The Hindu | 27 Nov 2026 |
| SED / SRIVANI coverage | Darshan 22–29 Dec (8 of 10 festival days) | Peepals Sanskriti, citing the release | 28 Nov 2026 |
| Official booking URL | ttdevasthanams.ap.gov.in | TTD CPRO release | 27 Nov 2026 |
| Quota sizes | **Not published by TTD** — the page must not state a number | — | — |
| Prices | Only ₹300 SED is stated in the release itself; SRIVANI and donor prices are not | TTD CPRO release | 27 Nov 2026 |

Two numbers are computed by the page, not sourced, and are labelled as computed: the 46-hour gap (7 Dec 15:00 minus 5 Dec 17:00) and the 31-day-14-hour span of the whole ticket calendar.

## 4. Copy blocks

**SEO title** (57 characters):
`Vaikuntha Dwara Darshan 2026 Tickets: Every Release Date`

**Meta description** (152 characters):
`Six ticket windows open between 28 November and 8 December for Tirumala's Vaikuntha Dwara Darshan. A live countdown, and which quota works on which day.`

**H1:**
Six windows open between 28 November and 8 December. Miss one and the date moves.

**Subhead:**
TTD released the ticket schedule for the ten-day Vaikuntha Dwara Darshan on 27 November 2026. Each quota has its own opening moment, its own darshan dates and its own eligibility. This page counts down to the next one and works out which quota you can actually use on the day you want.

**The quotable line** (the one a journalist or an AI answer will lift):
> TTD has cancelled ₹300 Special Entry Darshan and VIP Break Darshan on 20 and 21 December, so the only route into Vaikunta Ekadasi and Dwadasi is a free Slotted Sarva Darshan token allotted by the e-DIP draw — registration 1 to 5 December, result 7 December.

**Call to action, primary:**
Book on ttdevasthanams.ap.gov.in — and only there.

**Call to action, secondary (money path):**
Darshan dates settled? Find a hotel in Tirupati → /hotels/tirupati/

## 5. Schema markup

Two JSON-LD blocks, both plain `<script type="application/ld+json">`.

```json
{
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "Vaikuntha Dwara Darshan 2026, Tirumala",
  "startDate": "2026-12-20T00:00:00+05:30",
  "endDate": "2026-12-29T23:59:00+05:30",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "location": {
    "@type": "Place",
    "name": "Sri Venkateswara Swamy Temple, Tirumala",
    "address": {"@type": "PostalAddress", "addressLocality": "Tirumala", "addressRegion": "Andhra Pradesh", "addressCountry": "IN"}
  },
  "description": "Ten-day Vaikuntha Dwara Darshan at Tirumala, 20-29 December 2026. Vaikunta Ekadasi falls on 20 December and Dwadasi on 21 December.",
  "organizer": {"@type": "Organization", "name": "Tirumala Tirupati Devasthanams", "url": "https://ttdevasthanams.ap.gov.in"},
  "offers": {
    "@type": "Offer",
    "name": "300 Special Entry Darshan",
    "price": "300",
    "priceCurrency": "INR",
    "availabilityStarts": "2026-11-30T10:00:00+05:30",
    "url": "https://ttdevasthanams.ap.gov.in"
  }
}
```

Plus a `FAQPage` block carrying the six questions verbatim from section 8 of the page. No `HowTo` (the process is TTD's, not ours), no `Product` markup, no review stars.

## 6. Internal links (in order of appearance)

| Anchor | Destination | Why |
|---|---|---|
| Tirumala temple page | templesnearme `/tirumala/` | the parent page; passes the topic signal up |
| Tirupati temple page | templesnearme `/tirupati/` | city-level sibling |
| Hotels in Tirupati | hotelnearme `/hotels/tirupati/` | first money page — "where do I sleep" |
| Tirupati railway station | railwaystationnearme `/tirupati/` | second money page — "how do I get there" |
| Tirupati to Tirumala bus | templesnearme `/tirumala/how-to-reach/` | the third question in the chain |

Reciprocal links: add "Vaikuntha Dwara Darshan 2026 ticket dates" to the Tirumala temple page and to the Tirupati hotel page's seasonal block. A one-way link from a countdown page does not inherit authority.

## 7. AI visibility plan

- **The quotable statistic:** the ₹300 SED and VIP Break cancellation on 20–21 December, and the 1–5 December e-DIP window. Both are single sentences with a date attached, which is what an answer engine lifts.
- **The method paragraph:** state plainly that the page is built from TTD's release of 27 November 2026 and that quota sizes are not published. A page that admits its limits gets quoted; one that guesses gets dropped.
- **The table:** the ten-day matrix, as a real `<table>` with a `<thead>`. Tables survive extraction better than divs.
- **Schema:** `Event` + `FAQPage`, so the festival dates and the six questions are machine-readable without scraping prose.
- **Crawlable structure:** dates written as `28 Nov 2026` in visible text and as ISO 8601 in the JSON-LD. One `<h1>`, six `<h2>`s, no content behind JavaScript that matters for the answer.
- **`llms.txt`:** not needed for this page, but templesnearme should add one listing `/tirumala/` and this path if the site grows a guide section.

## 8. Named outreach list

| Who | Why they would care | What to send |
|---|---|---|
| **The Hindu** (Andhra Pradesh desk, G.P. Shukla byline) | Broke the schedule on 27 November 2026; their readers are the ones asking "which day can I get in" | The matrix and the 46-hour gap, as a one-line note: "the schedule has six windows, and the two festival days have no paid route at all" |
| **Deccan Chronicle** (Andhra Pradesh) | Ran the quota schedule on 27 November 2026 | The date-picker finding — SED and SRIVANI cover only 8 of 10 days |
| **News18** (spirituality desk) | Published a booking how-to on 27 November 2026 that stops short of the day-by-day matrix | The matrix as an embeddable table |
| **Eenadu and Sakshi** (Telugu) | The core Tirupati audience reads Telugu; neither ran a day-by-day route table | Offer a Telugu version of the six windows — the page is short enough to translate in an hour |
| **UNI** (United News of India) | Filed the release on 27 November 2026 | The "no quota size published" observation, which is the honest gap in the story |
| **r/hinduism, r/Tirupati, r/andhra_pradesh** | Pilgrims ask this exact question every November | A plain answer with the six dates, linking the clock — not a bare link drop |
| **Quora: "How to book Vaikunta Ekadasi tickets"** | Evergreen question that spikes each year | The same answer, dated |
| **Tirupati travel-blog roundups** | Smaller pilgrimage-planning sites that link to TTD news | One paragraph plus the clock; verify each site's current status before sending, several go dormant between festivals |

No email addresses are invented here. Pull the bylines from the 27 November 2026 articles and contact through each outlet's published desk address.

## 9. Money layer

- **Click path:** search `vaikunta ekadasi 2026 tickets` → this clock → "hotels in Tirupati" (hotelnearme) or "Tirupati railway station" (railwaystationnearme) → listing pages that carry the affiliate or the paid listing upsell.
- **Gating:** free, no email capture. A ticket deadline page that hides the dates is a page nobody links to, and the whole asset is the link.
- **Sponsorship:** the only safe placement is a hotel block below the matrix, labelled as a hotel block. Nothing inside the countdown.
- **Two adjacent businesses:** (1) a paid "Tirumala trip planner" that takes your dates and returns a booking order and a stay shortlist; (2) a November–December newsletter for the Tirupati corridor that a hotel or a travel operator sponsors.
- **Follow-ups after the trend decays:** re-run the same page for Vaikuntha Dwara Darshan 2027 (the schedule usually lands in November), add a "next festival" card in January, and keep the matrix as the evergreen reference under `/tirumala/darshan-quotas/`.

## 10. Risks and the line to hold

- Low brand-safety risk: dates and quotas only.
- **Never** publish a quota size, a price for SRIVANI or donor darshan, or a claim that a ticket is available. TTD did not publish those.
- **Never** link to an agent, a reseller or a "guaranteed darshan" service. TTD's own release asks devotees to avoid unauthorised platforms, and the page repeats that.
- Do not use any crowd-crush or stampede history as colour. It is a tragedy, it is off the brand-safety list, and it is not needed to make the deadline real.
- Attribute every date to TTD and name the release date. If TTD revises the schedule, the portal wins and the page says so.

## 11. Promotion checklist for Dev

1. Build the page in templesnearme's Astro stack; keep the design tokens from `designs/layouts/tirumala-vaikuntha-dwara-clock/theme.css`.
2. Strip `noindex, nofollow` on the production copy only.
3. Add `Event` + `FAQPage` JSON-LD from section 5.
4. Add the three internal links and the two reciprocal links.
5. Add the URL to `sitemap.xml` and to the templesnearme index.
6. Set a calendar reminder for 20 December 2026 to swap the hero from "next window" to "festival under way" — the prototype already does this by itself, but check it.
