# Build spec — the UP Ayushman card eligibility board

**Slug:** `up-ayushman-card-board`
**Build type:** `tools` (a checker that computes a score)
**Target site:** aadhaarcenternearme
**Target URL path:** `/uttar-pradesh/ayushman-card/`
**Tier:** T0 · **Score:** 37/45 · **Verdict:** BUILD NEXT
**Built:** 2026-12-28 · **Publish by:** 2026-12-31 · **Hard stop:** 2027-01-17 (window 21 days)
**Hub:** https://skm-lab.pages.dev/builds/tools/up-ayushman-card-board/
**Source trend:** https://economictimes.indiatimes.com/news/elections/assembly-elections/uttar-pradesh/yogi-adityanath-removes-ayushman-bharat-family-size-rule-promises-rs-5-lakh-cover-for-up-residents/articleshow/137086790.cms (27 Dec 2026)

## The one line

The UP Chief Minister said on 27 December 2026 that the six-member family rule for Ayushman cards is being removed. This board prints what is confirmed, what is still pending, and a dated score of the published conditions your household already clears.

**Forced connection:** aadhaarcenternearme can credibly claim this because an Ayushman card is issued after Aadhaar e-KYC at a CSC or an Arogya Mitra kiosk, and the site already maps those centres.

## What the prototype computes

```
R = 60·L + 30·F + 10·X

L  on a published list                    60   AAY card | Patra Grihasthi card | name in SECC-2011 / NFSA
F  family-size condition cleared          30   AAY = no size condition (30)
                                                Patra Grihasthi with >= 6 members (30)
                                                Patra Grihasthi with 1-5 members (0)  <- the announced rule
X  no conflicting central scheme          10   CGHS / ECHS / CAPF = 0
                                          ---
                                          100

Override: age >= 70 -> Ayushman Vay Vandana route, whatever R says.
Bands: 100 Ready today | 60-99 One condition short | 10-59 Not on today's list | 0 No route found
Clock: days_since = floor((read_as_of - 2026-12-27) / 86,400,000)
       days_to_window_end = floor((2027-01-17 - read_as_of) / 86,400,000)
       days_to_publish_by = floor((2026-12-31 - read_as_of) / 86,400,000)
```

**Sample run (the stated input):** Patra Grihasthi card, 4 members, age 34, no CGHS/ECHS/CAPF cover, read as of 28 Dec 2026.
L = 60 (PHH card is a published list), F = 0 (4 < 6), X = 10 (no conflicting scheme).
R = 60·1 + 30·0 + 10·1 = 60 + 0 + 10 = **70 / 100** → band "One condition short" → verdict "Blocked today by the six-member condition on a Patra Grihasthi card."
Clock on the same date: 1 day since the announcement, 20 days of window left, 3 days to publish-by.
Self-check on load: **12 / 12 PASS** (weights total 100; AAY 3 → 100; PHH 4 → 70; PHH 5 → 70; PHH 6 → 100; no card → 10; PHH 4 + conflict → 60; AAY + conflict → 90; age 72 → Vay Vandana; 27→28 Dec = 1; 27→31 Dec = 4; 27 Dec + 21 days = 17 Jan 2027).

## Page structure, section by section

1. **Staging bar** — noindex, hub only.
2. **Header** — kicker (`Ayushman Bharat · Uttar Pradesh · 28 December 2026`), H1, lede, four dated stamps (announced 27 Dec 2026 · guidelines not published · six-member condition live since 17 Sep 2023 · checked 28 Dec 2026).
3. **The clock** — three cells: days since the announcement, days the window has left, days to publish-by. A "read as of" date input re-computes all three and the whole page.
4. **What changed, and what did not** — an is / is-not two-column panel. Left: four confirmed statements, each with its source and date. Right: four things that are not confirmed and must not be acted on.
5. **The eligibility board** — four inputs (ration card type, members on the card, age, CGHS/ECHS/CAPF cover) → score out of 100, band pill, one-sentence verdict, a score bar and a printed working line (`R = 60·1 + 30·0 + 10·1 = 70 / 100`).
6. **The arithmetic** — the formula block and a weights table that totals 100, with the source and date of each weight. Says plainly that the weights are a heuristic, not an NHA score.
7. **The rules, dated** — a nine-row table: condition | who it applies to | status tag (In force / Announced, not notified / Not published) | source and date.
8. **Where the card is printed** — a four-row channel table (BIS portal, CSC, PMAM kiosk, Ayushman Mitra desk) with the NHA source, then the handoff line to the aadhaarcenternearme city pages.
9. **Self-check** — 12 assertions printed in the open.
10. **FAQ** — seven `<details>` questions.
11. **Sources** — eight dated links, visible, never collapsed.
12. **Footer** — build date, target site, "not advice", re-check the UP order before promoting.

## Data table (every number, its source and its date)

| # | Fact used on the page | Value | Source | Date |
|---|---|---|---|---|
| 1 | CM announces removal of the six-member condition | stated at Barabanki, Jethwani Maidan, Bhitaria | Economic Times, "Yogi Adityanath removes Ayushman Bharat family-size rule…" | 27 Dec 2026 (updated 10:11 pm IST) |
| 2 | Same announcement, in Hindi, with the CM's post on X | quoted | NDTV India | 27 Dec 2026 |
| 3 | ₹5 lakh annual cover promised for every UP resident | ₹5,00,000 per family per year | Economic Times | 27 Dec 2026 |
| 4 | Guidelines, enrolment process and revised eligibility criteria not published | "yet to be announced" | Economic Times, "Ayushman Bharat Scheme: Yogi promises Rs 5 lakh cover…" | 28 Dec 2026, 2:05 pm IST |
| 5 | No start date, no income limit, no enrolment date | pending | CNBC Awaaz | 28 Dec 2026, 3:00 pm IST |
| 6 | Central PM-JAY has no cap on number or age of family members | no cap | Argus English | 28 Dec 2026 |
| 7 | AAY card holders on the UP list | in force | Amar Ujala (Gorakhpur) | 28 Sep 2023 |
| 8 | Patra Grihasthi card holders with 6+ members added to the list | order effective 17 Sep 2023 | Amar Ujala (Gorakhpur); Hindustan (Etawah–Auraiya) | 28 Sep 2023; 14 Sep 2023 |
| 9 | Age 70+: Ayushman Vay Vandana card, no income limit, age from Aadhaar DOB | in force | Economic Times | 28 Dec 2026 |
| 10 | Senior citizens on CGHS / ECHS / CAPF must choose one scheme | in force | Economic Times | 28 Dec 2026 |
| 11 | Enrolment channels: beneficiary.nha.gov.in, CSC, PMAM kiosk, Ayushman Mitra | official workflow | National Health Authority, BIS Card Generation Workflow PDF | 19 Jun 2024 |
| 12 | Reported in-principle approval to cover all ration card holders: 3.63 crore cards, 14.61 crore members | third-party estimate, no order | sarkariyojana.com (third-party guide) | 21 Dec 2026 |
| 13 | Eligibility needs a name in SECC-2011 / NFSA / ration card / state list | published rule | Economic Times; News18 Hindi | 28 Dec 2026 |

Rows 12 is labelled a third-party guide on the page. No search-volume figure is printed: the only demand evidence on the card is a Google Trends India estimate carried from the 28 Dec sweep (Trends24, third-party estimate, "आयुष्मान भारत योजना" 5,000+ searches from 28 Dec 2026 12:00 IST) and no per-phrase volume source was obtained. Re-verify before quoting it anywhere.

## Copy blocks

**Headline (H1):** The six-member rule is gone — what that does and does not change for your Ayushman card

**Subhead:** On 27 December 2026 the Uttar Pradesh Chief Minister said his government will remove the condition that kept families with fewer than six members off the Ayushman Bharat card, and promised ₹5 lakh of annual cover for every UP resident. The guidelines are not published. This board separates the announcement from the rule, and scores your household against the rules that exist today.

**The quotable line (for a journalist, in one sentence):** A Patra Grihasthi card with six or more members in Uttar Pradesh scores 100 out of 100 on the published Ayushman card conditions; the same card with four members scores 70 — and that 30-point gap is exactly what the 27 December announcement says it will close.

**Call to action (above the board):** Four answers. The board prints a score out of 100, the weights it used and the one condition, if any, that blocks you.

**CTA (below the channel table):** Find a centre near you on the aadhaarcenternearme city pages.

**Disclaimer line:** This page prints arithmetic on published rules; it is not medical, legal or eligibility advice, and no card is promised.

## SEO

**Title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`UP Ayushman card six member rule 2026 | Check your eligibility score`

**Meta description (156 chars):**
`UP said on 27 Dec 2026 it will drop the six-member rule for Ayushman cards. What is confirmed, what is pending, and your score against today's published rules.`

**H1:** as above.

**Compact keywords (purchase intent, in the searcher's own words):**

| Keyword | Intent | Demand evidence |
|---|---|---|
| ayushman card kaise banaye | how to get the card made | Google Trends India "आयुष्मान भारत योजना" 5,000+ searches from 28 Dec 2026 12:00 IST (Trends24, third-party estimate, via the 28 Dec card). No per-phrase volume source. |
| ayushman card apply online | act now | no per-phrase source obtained |
| ayushman card centre near me | local, walks in | no per-phrase source obtained |
| ayushman card 6 member limit up | the news query | no per-phrase source obtained |
| ayushman card eligibility uttar pradesh | check before applying | no per-phrase source obtained |
| ayushman card download | get the PDF | no per-phrase source obtained |
| pmjay card apply | scheme name | no per-phrase source obtained |

Search Console: aadhaarcenternearme has no measured query footprint on file (portfolio note, 5 Dec 2026), so no first-party volume is claimed here.

**Schema (JSON-LD, three blocks):**

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "UP Ayushman card eligibility board",
      "url": "https://aadhaarcenternearme.pages.dev/uttar-pradesh/ayushman-card/",
      "applicationCategory": "HealthApplication",
      "operatingSystem": "Any",
      "isAccessibleForFree": true,
      "description": "Scores a Uttar Pradesh household against the published Ayushman Bharat card conditions as they stand on 28 December 2026, and separates the 27 December 2026 announcement from the rule.",
      "datePublished": "2026-12-28",
      "dateModified": "2026-12-28",
      "citation": [
        "https://economictimes.indiatimes.com/news/elections/assembly-elections/uttar-pradesh/yogi-adityanath-removes-ayushman-bharat-family-size-rule-promises-rs-5-lakh-cover-for-up-residents/articleshow/137086790.cms",
        "https://economictimes.indiatimes.com/wealth/insure/life-insurance/ayushman-bharat-scheme-yogi-promises-rs-5-lakh-cover-to-all-up-residents-see-eligibility-criteria-and-how-to-apply-online-for-ayushman-card/articleshow/137103024.cms"
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type": "Question", "name": "Is the six-member rule gone now?", "acceptedAnswer": {"@type": "Answer", "text": "No. It was announced for removal on 27 December 2026; the guidelines had not been published as of 28 December 2026 (Economic Times, 28 December 2026). The published rule still requires six or more members on a Patra Grihasthi card."}},
        {"@type": "Question", "name": "Does the six-member rule apply to an Antyodaya card?", "acceptedAnswer": {"@type": "Answer", "text": "No. The condition was attached to the Patra Grihasthi category. Antyodaya ration card holders are on the state list without a family-size condition (Amar Ujala, 28 September 2023)."}},
        {"@type": "Question", "name": "I am 70 or older. Am I covered regardless of income?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. The Ayushman Vay Vandana card covers senior citizens aged 70 and above irrespective of income or socio-economic status, with age read from the Aadhaar date of birth (Economic Times, 28 December 2026)."}},
        {"@type": "Question", "name": "Where do I get the card printed near me?", "acceptedAnswer": {"@type": "Answer", "text": "At a Common Service Centre, a Pradhan Mantri Arogya Mitra kiosk in a public hospital, an empanelled hospital's Ayushman Mitra desk, or yourself on beneficiary.nha.gov.in (National Health Authority, 19 June 2024)."}}
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://aadhaarcenternearme.pages.dev/"},
        {"@type": "ListItem", "position": 2, "name": "Uttar Pradesh", "item": "https://aadhaarcenternearme.pages.dev/uttar-pradesh/"},
        {"@type": "ListItem", "position": 3, "name": "Ayushman card eligibility board", "item": "https://aadhaarcenternearme.pages.dev/uttar-pradesh/ayushman-card/"}
      ]
    }
  ]
}
```

## Internal links (to money pages)

| From | To | Anchor |
|---|---|---|
| Channel table, "find a centre near you" | `/uttar-pradesh/lucknow/`, `/uttar-pradesh/kanpur/`, `/uttar-pradesh/varanasi/`, `/uttar-pradesh/agra/`, `/uttar-pradesh/prayagraj/`, `/uttar-pradesh/gorakhpur/`, `/uttar-pradesh/meerut/`, `/uttar-pradesh/bareilly/` | "Ayushman card centre in <city>" |
| FAQ "where do I get the card printed" | the same city pages | "nearest centre" |
| Page foot | `/uttar-pradesh/` (state hub), `/` (home) | "Uttar Pradesh Aadhaar centres" |

Money page: the aadhaarcenternearme city pages (enrolment-centre listings) → centre lead-gen. Click path: eligibility board → "find the nearest centre that prints the card" → city page → call / enquiry.

## Outreach list (named, with why)

| Who | Why they would cite this | Angle |
|---|---|---|
| **CNBC Awaaz (Hindi)** — Ankit Tyagi, who wrote the FAQ-format piece on 28 Dec 2026 | They are already answering "will a 4-member family get the card now" in FAQ form; this is the number that answer is missing | the 70 / 100 score and the 30-point gap |
| **Prabhat Khabar** — UP desk, Ayushman eligibility piece 28 Dec 2026 | Same question, same day, state-specific | the dated rule table |
| **Amar Ujala (Gorakhpur)** — the paper that carried the 17 Sep 2023 order | They own the historical record of the six-member condition | "the rule you wrote about in 2023 is the one being removed" |
| **ET Online (wealth/insurance desk)** | Published the "guidelines pending" line on 28 Dec | the "what is confirmed / what is not" panel |
| **News18 Hindi (UP)** | Documents-required piece, 28 Dec 2026 | the four print channels with the NHA source |
| **Sarkari Yojana / sarkariyojana.com** | Runs the UP Mukhyamantri Jan Arogya page with the 3.63 crore card figure | the "reported, no order" status |
| **Ayushman Mitra / CSC operator groups on WhatsApp & Telegram** | They get the "am I eligible" question at the counter | the one-page board printed |
| **r/india, r/uttarpradesh, r/AskIndia** | "Ayushman card kaise banaye" is a recurring thread | a plain answer with the score |
| **Quora Hindi** — Ayushman card topics | Long-tail answers stay indexed | the score + the four channels |
| **Local UP news blogs and district YouTube channels** (e.g. district-level "UP news today" channels) | They re-read the CM's announcement and need the practical half | a 60-second Reel on the six-member rule |

## Risk line

Pre-election announcement (UP Assembly polls due early 2027) with no published guidelines. Attribute the change to the Chief Minister's 27 December 2026 statement; say the guidelines are pending; never state the new eligibility as a settled rule; no partisan framing; never promise a card will be issued. Every date names its source. No health advice — the page is arithmetic on published rules.

## Promote

Lift `index.html` into aadhaarcenternearme at `/uttar-pradesh/ayushman-card/`, strip the staging bar and the noindex meta, add the site header/footer and the three JSON-LD blocks above, and link it from the Uttar Pradesh state hub and from the eight UP city pages. Refresh trigger: the UP government order — edit the `evaluate()` weights and the rule table and the self-check moves with them. Re-check the ET "guidelines pending" line before promoting; if the order is out, the F weight becomes 30 for every Patra Grihasthi card.
