# Build spec — The 1 January 2027 rule-change index

- **Slug:** `january-2027-rule-change-index`
- **Build type:** `trackers` (a page that holds a running number — the countdown to 1 January 2027 and a per-row days-left)
- **Target site:** bharatlive → `/changes/2027-01-01/`
- **Card:** The 1 January 2027 rule-change index — every dated change on one page (bharatlive) · score 39/45 · SHIP NOW · T2 · window 11 days · due 2026-12-29
- **Built:** 26 December 2026 · **publish by:** 29 December 2026 · **hard stop:** 15 January 2027
- **Source trend:** Prabhat Khabar, 21 Dec 2026 — https://www.prabhatkhabar.com/business/22-new-rules-from-january-1-2027-banking-credit-cards-gst-itr-online-shopping-and-more-changes
- **Hub:** https://skm-lab.pages.dev/builds/trackers/january-2027-rule-change-index/

---

## 1. Page structure (section by section)

| # | Section | What it holds | Why |
|---|---|---|---|
| 1 | Masthead | `bharatlive · rule-change index` kicker, `updated 26 Dec 2026 · 4 min read`, 2px ink rule | Gazette masthead — a dated document, not a blog post |
| 2 | H1 + dek | H1 in the searcher's words; one-sentence dek | Keyword first, benefit second |
| 3 | Hero countdown | Big `D` = days to 1 Jan 2027, computed from the device clock in IST, plus four fact cells: 17 rows · 16 on 1 Jan / 1 on 15 Jan · 9 official / 7 reported · 5 action-by rows | The one number the page exists to hold; the page admits it expires |
| 4 | Checker | 11 tickable facts, each labelled with its weight (`×4`, `×1`); output panel: `A` of 17 apply, next effective date, action deadlines, the list | The page **computes**: a count, not an essay |
| 5 | The index table | 17 rows × 7 columns, `days` column computed live from today | The asset a journalist lifts |
| 6 | Formula block + weights table | The formula printed in mono; each input with its weight; total 17 | The method paragraph an AI answer can quote |
| 7 | "Two counts disagree" note | Prabhat Khabar 22 vs CNBC TV18 10 vs this index's 17; status legend | Honesty device: says which rows are official and which are one-report-only |
| 8 | FAQ | 6 questions, `<details>` | Schema-eligible text in the DOM |
| 9 | Sources | One list item per distinct source URL with its date | Every row links to a real URL |
| 10 | Footer + self-check | Self-check line turns red if any count drifts | Proof the arithmetic still holds |

---

## 2. Data table — columns and sources

Columns: `id · change (title + one line) · effective · days (computed) · who it hits · source name · source date · source URL · status · act_by`.

**Status legend.** `official` = anchored to a gazette / PIB / RBI / TRAI / GSTN / UIDAI / MoRTH source. `reported` = a single news report only. `routine` = a monthly review that is not a new rule.

| id | Change | Effective | Who it hits (weight) | Source | Source date | Status | act_by |
|---|---|---|---|---|---|---|---|
| R01 | Bank SMS alerts — ₹500 line | 2027-01-01 | bank (4) | CNBC TV18 — https://www.cnbctv18.com/personal-finance/upi-rbi-rules-credit-card-itr-fees-10-money-changes-in-january-2027-income-tax-20056410.htm | 17 Dec 2026 | official | — |
| R02 | RBI fraud compensation — 85% or ₹25,000, once per lifetime, 5-day report | 2027-01-01 | bank | RBI Third Amendment Directions, 24 Jun 2026 — https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13543 | 24 Jun 2026 | official | — |
| R03 | RBI mis-selling — explicit consent per product, refund + compensation | 2027-01-01 | bank | CNBC TV18 (same URL as R01) | 17 Dec 2026 | reported | — |
| R04 | RBI recovery agents — 8 am–7 pm, one-day notice before first visit | 2027-01-01 | bank | CNBC TV18 (same URL as R01) | 17 Dec 2026 | reported | — |
| R05 | Kisan Credit Card — six-year facility, collateral-free up to ₹2 lakh, flexi ₹10,000–50,000 | 2027-01-01 | farmer (1) | RBI KCC Directions, 19 Jun 2026 — https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13522&Mode=0 | 19 Jun 2026 | official | — |
| R06 | Revised ITR fee — ₹1,000 (≤₹5 lakh) / ₹5,000 (>₹5 lakh) for 1 Jan–31 Mar 2027 | 2027-01-01 | taxpayer (1) | The Statutory Brief — https://thestatutorybrief.com/insights/new-rules-from-1-january-2027-income-tax-gst-changes/ | 19 Dec 2026 | reported | 2026-12-31 |
| R07 | LPG price review — first of the month (routine, not a rule) | 2027-01-01 | lpg (1) | Times Bull — https://www.timesbull.com/will-lpg-cylinder-price-cheaper-or-costlier-from-1-january-2027/ | 21 Dec 2026 | routine | — |
| R08 | SIM binding — WhatsApp / Telegram | 2027-01-01 | messaging (1) | PIB / DoT — https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2348812&lang=1&reg=1 | 12 Dec 2026 | official | 2026-12-31 |
| R09 | TRAI network-outage rebate — district >4h or >10% cells >4h; rebate if >24h | 2027-01-01 (some 1 Apr 2027) | mobile (1) | TRAI regulation (Gazette) — https://trai.gov.in/sites/default/files/2026-12/Regulation_01122026.pdf | 1 Dec 2026 | official | — |
| R10 | Aadhaar authentication — post-quantum (ML-KEM over TLS 1.3) upgrade | 2027-01-15 | aadhaar (1) | UIDAI Circular 12 of 2026 — https://backend.uidai.gov.in/get/files/media/document/2026-12/Circular-no-12-of-2026-subjected-circular-for-ASAs-for-PQC.pdf | 9 Dec 2026 | official | — |
| R11 | GST e-invoice IRN for RCM self-invoices (>₹5 crore turnover) | 2027-01-01 | gst (4) | The Statutory Brief (same URL as R06); Notification 04/2026-CT, 26 Oct 2026 | 19 Dec 2026 | reported | 2026-12-31 |
| R12 | E-way bill number 12→14 digits; consolidated 10→11 | 2027-01-01 | gst | GSTN advisory 687 — https://docs.ewaybillgst.gov.in/Documents/ewb_no_14digits_advisory.pdf | 4 Nov 2026 | official | 2026-12-31 |
| R13 | GST supply codes — RCMDOM and RCMIMP | 2027-01-01 | gst | Prabhat Khabar (source trend URL) | 21 Dec 2026 | reported | — |
| R14 | E-commerce disclosures — seller/origin, 30-day low price, 48h reply | 2027-01-01 | shopper (1) | Prabhat Khabar (source trend URL) | 21 Dec 2026 | reported | — |
| R15 | Used-vehicle transfer — Form 29C 10-day reclaim, Form 29CA, 6-month auto-transfer | 2027-01-01 | vehicle (1) | PIB / MoRTH — https://www.pib.gov.in/PressReleasePage.aspx?PRID=2350384&lang=1&reg=1 | 16 Dec 2026 | official | — |
| R16 | Bharatiya Vayuyan Niyam 2026 — 220 rules, 8 chapters, 6 schedules | 2027-01-01 | aviation (1) | PIB / MoCA — https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2332687&lang=1&reg=3 | 4 Nov 2026 | official | — |
| R17 | GSTR-9 for FY 2022-23 — last date 31 Dec 2026, barred from 1 Jan | 2027-01-01 | gst | The Statutory Brief (same URL as R06) | 19 Dec 2026 | reported | 2026-12-31 |

**Counts to keep in the copy (self-check asserts them):** 17 rows · 16 on 1 Jan, 1 on 15 Jan · 9 official, 7 reported, 1 routine · 5 action-by rows · weights sum 17 · sample A = 9.

**The disagreement to print, never hide:** Prabhat Khabar (21 Dec 2026) counts 22 changes; CNBC TV18 (17 Dec 2026) lists 10 money changes. This index claims only its own 17 rows, each with its own source.

---

## 3. Copy blocks

**SEO title** (`Target Keyword | Benefit or Searcher's Outcome`):
`1 January 2027 new rules list — every dated change, the days left, and which apply to you`

**Meta description (156 chars):**
`Every rule taking effect on 1 January 2027 in India on one dated page — 17 changes, each with its source, the days left, and a checker for which apply to you.`

**H1:** The 1 January 2027 rule-change index

**Subhead (dek):** Every dated change taking effect in the first two weeks of 2027, on one page — each with its notification, its source date, and the days left. Tick what applies to you and the page counts it.

**The quotable line (put in the first two screens):**
> 17 dated changes take effect in India on 1 January 2027 — 9 anchored to an official source, 7 resting on a single news report, and 1 a routine monthly price review, not a rule.

**Call to action:**
- Checker: “Tick what applies to you → the page counts the changes and the days left.”
- Below the table: “Check the one that hits you → [the dated explainer for that rule].”
- Money step: “Running a business under GST? Check whether the 14-digit e-way bill number breaks your billing software → [skmtools checker].”

**Tone rules:** every figure carries a source and a date; where two publications disagree, both are printed; nothing is called “confirmed” unless it is anchored to a gazette / PIB / regulator source; no forecast and no volume claim.

---

## 4. Schema markup

`FAQPage` is embedded in the prototype (6 questions). On bharatlive also add `Dataset` and `BreadcrumbList`:

```json
{
  "@context": "https://schema.org",
  "@type": "Dataset",
  "name": "1 January 2027 rule-change index — India",
  "description": "17 dated rule changes taking effect on or after 1 January 2027 in India, each with its notification or source, its date and its effective date.",
  "dateModified": "2026-12-26",
  "creator": {"@type": "Organization", "name": "bharatlive"},
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "variableMeasured": ["effective date", "audience", "source", "status"],
  "temporalCoverage": "2027-01-01/2027-01-15"
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {"@type": "ListItem", "position": 1, "name": "bharatlive", "item": "https://bharatlive.pages.dev/"},
    {"@type": "ListItem", "position": 2, "name": "Rule-change index", "item": "https://bharatlive.pages.dev/changes/"},
    {"@type": "ListItem", "position": 3, "name": "1 January 2027", "item": "https://bharatlive.pages.dev/changes/2027-01-01/"}
  ]
}
```

---

## 5. Internal links (to money pages)

| Link from this page | To | Anchor |
|---|---|---|
| "all dated change indexes" | bharatlive `/changes/` hub | the parent index |
| R01–R04 | banksnearme `/bank-sms-alerts-2027/` (the bank-alert-liability-clock build) | "bank SMS alert thresholds, bank by bank" |
| R08 | bharatlive `/changes/sim-binding-2027/` (explainer, to build) | "SIM binding: what changes for existing accounts" |
| R11, R12, R17 | skmtools e-way bill / GST readiness checker (to build) | "does the 14-digit e-way bill number break your software?" |
| R05 | skmtools / digipincode-india KCC explainer | "Kisan Credit Card: the ₹2 lakh collateral-free line" |
| R10 | aadhaarcenternearme | "Aadhaar centre near me — what still needs a visit" |
| R15 | bharatlive `/changes/used-vehicle-transfer-2027/` | "the 10-day reclaim, step by step" |

Order: hub → this index → per-rule explainers → the site that owns the money page. One internal link in, two out.

---

## 6. Outreach list (named, with why)

| Who | Why they would care |
|---|---|
| The Hindu BusinessLine (telecom desk) | Broke the TRAI outage rebate on 1 Dec 2026 — the index is the consolidated table they can link to |
| The Statutory Brief | Its 19 Dec 2026 piece is the source for three rows; the index gives its readers the dated countdown |
| CNBC TV18 personal finance | Published the 10-money-changes list on 17 Dec 2026; the index is the "all of it in one place" follow-up |
| Prabhat Khabar (business desk) | Its 21 Dec 2026 22-rules list is the source trend; a state-language link is easy to earn |
| Mint / Livemint | Ran the GSTN e-way bill advisory on 5 Nov 2026; the index is the 1 January clock on it |
| MediaNama | Covered the UIDAI post-quantum circular on 16 Dec 2026; the 15 Jan row is their beat |
| India Today (tech) | Covered DoT SIM binding on 23 Dec 2026 and TRAI on 3 Dec 2026 |
| NDTV Profit | Ran the RBI fraud compensation explainer on 25 Dec 2026 |
| TaxGuru / CAclubindia | GST practitioner communities — the e-invoice RCM and e-way bill rows are their daily questions |
| Autocar Professional / ETAuto | Broke the CMVR 18th Amendment on 16 Dec 2026 |
| TelecomTalk / Techzei | Small telecom blogs that covered the TRAI rebate; a dated table is a natural cite |
| saifu.in | Ran the KCC 1 January explainer on 18 Dec 2026 |
| r/IndiaTax, r/personalfinanceindia, r/CarsIndia, Team-BHP | Where the questions ("does the SMS change apply to UPI?", "10-day reclaim?") are asked |
| bharatlive newsletter | Own list — the index is the newsletter's lead item on 30 Dec and 1 Jan |

Outreach line: “We have all 17 dated changes on one page, each with its notification and the days left — including the two counts that disagree. Use it if useful.”

---

## 7. Money layer

- **Money page:** bharatlive `/changes/2027-01-01/` → per-rule explainer pages on digipincode-india and skmtools, each with its own affiliate or enquiry step (DSC renewal, e-way bill, SIM binding).
- **Click path:** index → ticker → per-rule explainer → the skmtools GST readiness checker → the skmtools business-visibility audit form.
- **Gate:** free, no email gate on the index; capture an email only on the "remind me on 1 January" step (soft).
- **Sponsor / affiliate:** GST software (e-way bill / e-invoice tools) and a bank-SMS explainer on banksnearme; label as partner.
- **Adjacent business ideas:** (1) a paid "compliance calendar" alert service for small CA firms, 1 Jan / 1 Apr / 31 Jul; (2) a quarterly "what changes next quarter" newsletter on bharatlive with sponsor slots.
- **Follow-ups that keep the page alive:** the 1 April 2027 index (TRAI provisions, new FY), the "did it happen?" 1 February check, and the 1 January 2028 annual refresh.

---

## 8. AI-visibility plan

- One statistic, plainly stated with source and date, in the first two screens: “17 dated changes … 9 official, 7 reported, 1 routine” (this page, 26 Dec 2026).
- A named method paragraph (the formula block) that an answer engine can lift.
- A real HTML `<table>`, not an image.
- `FAQPage` + `Dataset` schema, a stable URL (`/changes/2027-01-01/`), a clear title.
- Add the URL to `llms.txt` and the sitemap on bharatlive; keep the page crawlable (no JS-only table — the table is rendered from a JS array, so server-render it on bharatlive).

---

## 9. Risk line

Low-medium. Every row needs its own notification or PIB citation and its effective date; where two publications disagree on the count, both are printed and the status column says which rows are verified. No “all 22” claim. Nothing here is legal or tax advice. No named individual's conduct is described.
