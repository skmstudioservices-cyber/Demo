# Build spec — DigiPIN go-live countdown

- **Slug:** `digipin-go-live-countdown`
- **Type:** `tools` (a countdown plus a calculator that prints its own arithmetic)
- **Concept (Notion card):** DigiPIN go-live countdown and converter
- **Notion card:** https://app.notion.com/p/423d732a925f810aa2fde6303a99346e
- **Score / verdict:** 38 / 45 · BUILD NEXT · T2 · window 30 days
- **Built:** 2026-12-30 · **Publish by:** 2027-01-15 · **Hard stop:** 2027-04-01 (the stated go-live date)
- **Target site:** digipincode-india → `/digipin/go-live/`
- **Source trend:** https://www.newindianexpress.com/states/karnataka/2026/Aug/08/india-post-digi-pins-pilot-to-go-live-in-2-months-in-karnataka (New Indian Express, 8 Aug 2026)
- **Prototype:** `index.html` (self-contained, zero external requests, `noindex, nofollow`)

---

## 1. Why this page exists

India Post's DigiPIN has a date attached to it for the first time: an India Post assistant director told the New Indian Express on 8 August 2026 that after the Bengaluru pilot, metro test deliveries and the rural Karnataka phase, the service "as a finished product should start to go live in April 2027".

digipincode-india already holds 155,000+ pincode pages and the DigiPIN converter build. The countdown page is the reference page that sits above both: **how many days are left, what is actually live today, and what a DigiPIN covers in square metres**. It is also the page that says plainly that DigiPIN is not running at any major marketplace's checkout yet — a claim the search results are full of pages pretending otherwise.

**Forced connection:** digipincode-india is already the pincode and DigiPIN directory, so it can credibly own the countdown to the address standard changing.

---

## 2. Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 0 | Top band | `digipincode-india · DIGIPIN go-live board` left, `30 December 2026` right, 1px rule | the stamp, before any headline |
| 1 | H1 + subhead | "**92 days to DigiPIN**" — the number is live in the H1; subhead says the date is a target and DigiPIN is not live at checkout | the answer in the first line |
| 2 | Four countdown cells | 92 days · 3.8 m cell · 1.10 tn cells (16^10) · 19,101 PIN codes today | the four numbers a reader needs before anything else |
| 3 | Section 01 — the countdown ladder | 9 dated milestones from 7 Mar 2025 to 1 Apr 2027, each with status and source; the 1 Apr 2027 row tinted | the timeline that makes the countdown checkable |
| 4 | Section 02 — the grid arithmetic | two inputs (area in km², cell size 3.8 m or 10 m) → DIGIPINs in the area, per km², share of the 16^10 grid, PIN-code equivalents, one tagged asset per N cells | the calculator, the link magnet |
| 5 | Section 03 — the ten-level ladder | level, grid width, approx distance, what it is — 1,000 km down to 3.8 m | the specification table, the thing people screenshot |
| 6 | Section 04 — caveat box | three things the headlines get wrong: not live yet, PIN codes not abolished, cell size disputed | the credibility block |
| 7 | Section 05 — sources | six numbered sources with URLs and dates, plus the 12-assertion self-test strip | the citation list |
| 8 | Footer | what the page is not (not an official India Post page, date not re-confirmed) + the money path | brand-safety line and conversion note |

---

## 3. The data table (columns and sources)

### 3.1 The countdown ladder

| Date | Milestone | Status | Source |
|---|---|---|---|
| 7 Mar 2025 | DIGIPIN launched; source code released | done | PIB, 19 Dec 2025 |
| Mar 2025 | Final technical document (10-char code, 4 m × 4 m grid, IIT Hyderabad + NRSC-ISRO) | done | Department of Posts, Mar 2025 |
| May 2025 | Know Your DIGIPIN portal opens | done | Clickpost, 17 Nov 2026 |
| Aug 2025 | MoU with MapmyIndia for base maps | done | Clickpost, 17 Nov 2026 |
| Sep 2025 | MoU with Esri India to add DIGIPIN to its GIS portal | done | Clickpost, 17 Nov 2026 |
| Dec 2025 | Draft Post Office Act amendments for DHRUVA published; consultation closed 31 Dec 2025 | done | Clickpost, 17 Nov 2026 |
| Jan 2026 | DIGIPIN pilots begin across public services | done | Clickpost, 17 Nov 2026 |
| Apr 2026 | TPCODL maps assets across 29,354 km² of central Odisha — 93,000+ transformers, 19 lakh poles | done | Clickpost, 17 Nov 2026 |
| 9 May 2026 | First digital-ID pilot: 5 states, 30 users, Speed Post, `MY@Dhruva-462003` | done | Onmanorama, 9 May 2026 |
| 8 Aug 2026 | Bengaluru named Karnataka pilot; phase 2 metro test deliveries "in two months"; phase 3 rural Karnataka | announced | New Indian Express, 8 Aug 2026 |
| 1 Apr 2027 | Service as a finished product should start to go live | target | New Indian Express, 8 Aug 2026 |

### 3.2 The ten-level ladder (Department of Posts, March 2025, Table 1)

| Code length | Grid width | Approx. distance |
|---|---|---|
| 1 | 9° | 1,000 km |
| 2 | 2.25° | 250 km |
| 3 | 33.75′ | 62.5 km |
| 4 | 8.44′ | 15.6 km |
| 5 | 2.11′ | 3.9 km |
| 6 | 0.53′ | 1 km |
| 7 | 0.13′ | 250 m |
| 8 | 0.03′ | 60 m |
| 9 | 0.5″ | 15 m |
| 10 | 0.12″ | 3.8 m |

Bounding box 63.5–99.5°E, 2.5–38.5°N. 16 symbols: 2, 3, 4, 5, 6, 7, 8, 9, C, F, J, K, L, M, P, T. Cells in the grid: 16^10 = 1,099,511,627,776.

### 3.3 The arithmetic the page computes

- `cells_per_km2` = 1,000,000 ÷ (side × side) → **69,252** at 3.8 m; **10,000** at 10 m.
- `cells` = area_km2 × cells_per_km2.
- `share` = cells ÷ 16^10 × 100.
- `pin_equivalent` = area ÷ (3,287,263 ÷ 19,101) = area ÷ 172.1.
- `cells_per_asset` = cells ÷ 1,993,000 (19,00,000 poles + 93,000 transformers).
- `days` = 1 Apr 2027 − 30 Dec 2026 = **92**.

**Sample run:** area 29,354 km², 3.8 m cell → 29,354 × 1,000,000 ÷ 14.44 = **2,032,825,485 DIGIPINs**; 69,252 per km²; 0.18 % of the 16^10 grid; 170.6 average PIN codes' worth; one tagged asset per 1,020 cells; 92 days to the stated go-live. 12 of 12 self-test assertions pass.

---

## 4. Copy blocks

**H1:** 92 days to DigiPIN

**Subhead:** India Post's DigiPIN is scheduled to go live as a finished product in April 2027. It is not live at any major marketplace's checkout yet. Here is the countdown, the ten-level grid ladder, and the arithmetic of how many 3.8-metre addresses fit inside one PIN code.

**The quotable line (one sentence a journalist can lift):**
> India Post's DigiPIN is 92 days from the April 2027 date its Bengaluru official gave a newspaper — and the largest verified deployment so far is a central Odisha power utility that tagged 93,000 transformers and 19 lakh poles, not a courier.

**Second quotable line:**
> One average Indian PIN code covers about 172 square kilometres, which at the Department of Posts' own 3.8-metre cell size is roughly 11.9 million DigiPINs.

**Call to action (in-page):** Enter your area in the calculator above → then see what changes and when.

**CTA to the money page:** "Check your PIN code →" (digipincode pincode page) and "Convert a latitude and longitude →" (the DigiPIN converter build).

---

## 5. SEO

- **Target keyword:** digipin go live date
- **SEO title** (`Target Keyword | Benefit or Searcher's Outcome`): **DigiPIN go live date | 92 days to April 2027, and what is live today**
- **Meta description (154 chars):** India Post's DigiPIN is targeted for April 2027. The countdown, the ten-level grid ladder, and how many 3.8-metre DigiPINs fit in one PIN code.
- **Slug:** `/digipin/go-live/`
- **H1:** 92 days to DigiPIN
- **Secondary keywords:** digipin kya hai · digipin vs pin code · know your digipin india post · digipin status today · digipin launch date · digipin pilot cities
- **Demand evidence:** GSC on the digipincode property — "pincode village list" 13 impressions / 90 days to 24 Nov 2026; "digipin" 5 impressions. These are measured, from Search Console. **No third-party search-volume figure was obtained on 30 Dec 2026, so none is printed.**

### Schema (JSON-LD, to sit in `<head>`)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "When will DigiPIN go live?",
          "acceptedAnswer": { "@type": "Answer", "text": "India Post's assistant director for the Bengaluru HQ Region said on 8 August 2026 that the service, as a finished product, should start to go live in April 2027, after the Bengaluru pilot, metro test deliveries and the rural Karnataka phase." } },
        { "@type": "Question", "name": "Is DigiPIN live now?",
          "acceptedAnswer": { "@type": "Answer", "text": "Not at checkout. As of 17 November 2026 there was no public confirmation of DIGIPIN running at checkout for a major Indian marketplace or a national courier. The largest verified deployment is a central Odisha power utility that tagged 93,000-plus transformers and 19 lakh poles." } },
        { "@type": "Question", "name": "Will DigiPIN replace PIN codes?",
          "acceptedAnswer": { "@type": "Answer", "text": "The Department of Posts describes DIGIPIN as an additional addressing layer alongside the existing system. The statement that PIN codes will be phased out was made by an India Post official in an interview on 8 August 2026 and is not a policy announcement." } },
        { "@type": "Question", "name": "How big is one DigiPIN?",
          "acceptedAnswer": { "@type": "Answer", "text": "About 3.8 m by 3.8 m at level 10, per the Department of Posts technical document of March 2025. A New Indian Express report of 8 August 2026 described a delivery destination as 100 square metres. The two figures differ by a factor of about 6.9." } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "digipincode", "item": "https://digipincode.pages.dev/" },
        { "@type": "ListItem", "position": 2, "name": "DigiPIN", "item": "https://digipincode.pages.dev/digipin/" },
        { "@type": "ListItem", "position": 3, "name": "DigiPIN go-live countdown", "item": "https://digipincode.pages.dev/digipin/go-live/" }
      ]
    }
  ]
}
```

---

## 6. Internal links (and the money path)

| Link | Where it sits | Why |
|---|---|---|
| digipincode pincode pages (155,000+) | footer CTA and the calculator | the money page — the pincode directory carries the search demand |
| `digipin-code-converter` (Demo build) | section 02 footer and the CTA | the encode/decode tool the countdown feeds |
| `/digipin/` hub | breadcrumb | the DigiPIN index page |
| "Know Your DIGIPIN" portal (external, indiapost.gov.in/digipin) | section 05 sources | the official lookup; send the reader to it, do not copy it |
| the DHRUVA explainer (once written) | section 01 row for May 2026 | next question after "what is a DigiPIN" |

Click path: countdown → grid arithmetic → "check your PIN code" → digipincode pincode page → directory listing / lead-gen.

---

## 7. Named outreach list

| Who | Why they would cite it | What to send |
|---|---|---|
| **The New Indian Express, Bengaluru** | they published the 8 August 2026 interview this page is built on; the countdown is their date, kept honest | the "what is live today" finding: no marketplace or courier confirmed |
| **The Hindu (Karnataka desk)** | has covered the postal IT modernisation and the DIGIPIN pilot | the ten-level ladder table as an embeddable block |
| **Onmanorama / Firstpost** | reported the May 2026 digital-ID pilot; the `name@dhruva` format | the 5-state, 30-user pilot row with the date |
| **Clickpost blog** (logistics) | published the 17 Nov 2026 adoption stats this page cites | the Odisha coverage arithmetic: one tagged asset per 1,020 DIGIPINs |
| **Inc42 / ET Tech / Moneycontrol tech** | startup and e-commerce desks that cover address infrastructure | the "not at checkout" line, dated and attributed |
| **IIT Hyderabad communications** | co-developed DIGIPIN with the Department of Posts and NRSC-ISRO | the technical document rows, sourced |
| **r/india, r/bangalore** (community answers) | "what is DigiPIN, will it replace PIN codes" threads | the caveat box, not the link |
| **India Post / PIB (official)** | the primary source; cite only, do not pitch | n/a |

---

## 8. Risk line

Low brand safety, moderate accuracy. **Never state that PIN codes are being abolished** — the Department of Posts describes DIGIPIN as an additional addressing layer; the "phased out" line is one official's quoted view (New Indian Express, 8 August 2026) and must be attributed. **The April 2027 date is a target from one official in one interview, not a confirmed launch date** — label it as a target on the page, in the title and in any outreach. Never claim any affiliation with India Post. Report both grid sizes (3.8 m per the technical document; 100 m² per the newspaper) and say which is the specification. No claim that any domain is available.

---

## 9. Handoff

- **Data Collector:** re-check the India Post DIGIPIN page (indiapost.gov.in/digipin, last updated 28 Dec 2026) before publish and again on 1 March 2027 for a go-live confirmation; pull the Know Your DIGIPIN portal response for the converter if it is public.
- **Design:** done in `designs/layouts/digipin-go-live-countdown/` — blueprint look, frozen.
- **Dev:** publish at `digipincode.pages.dev/digipin/go-live/` in the site's own Astro stack, add the FAQPage + BreadcrumbList JSON-LD from section 5, add to the sitemap, link from `/digipin/` and from the converter page. Drop `noindex` only at that point.
- **Writer:** draft is publish-ready (`draft.md`) with the FAQ block.
- **Refresh cadence (T3):** the countdown number changes daily, so the page must render the days-left in JS (it does) and the copy must not hard-code it in prose.
