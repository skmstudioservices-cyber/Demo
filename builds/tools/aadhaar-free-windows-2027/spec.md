# Build spec — Aadhaar Free Windows 2027

**Concept:** Aadhaar email update is free until 31 December 2027 — the three free windows and the fee table (aadhaarcenternearme)
**Site:** aadhaarcenternearme.pages.dev, with a second placement on Aadhaar-Seva-Kendra-near-me.pages.dev
**Type:** tools — a fee calculator with three dated waivers
**Tier:** T0 breaking · **Window:** 365 days · **Publish by:** 3 January 2027 · **Hard stop:** 1 January 2028
**Verdict:** SHIP NOW · **Score:** 39/45 · **Built:** 1 January 2027
**Source trend:** https://indianexpress.com/article/india/aadhaar-email-update-free-till-december-2027-uidai-11028482/ (31 December 2026)
**Hub:** https://skm-lab.pages.dev/builds/tools/aadhaar-free-windows-2027/

---

## 1. What the page has to do

On 31 December 2026, hours before the earlier waiver was due to end, UIDAI extended the ₹75 fee waiver on updating an email address through the Aadhaar mobile app for another year — 1 January 2027 to 31 December 2027 (PIB release 2357751, 31 December 2026; Ministry of Electronics and IT statement, 31 December 2026). The waiver first ran 1 July 2026 to 31 December 2026.

Two other Aadhaar waivers run out **sooner** than the email one, and almost every "Aadhaar update last date" story buries them:

| Window | Free route | Ends |
|---|---|---|
| Email address update | Aadhaar mobile app only | 31 December 2027 |
| Document (proof of identity / address) update | myAadhaar portal only | 14 June 2027 |
| Mandatory biometric update (MBU-1), child aged 7–15 | any Aadhaar centre / MBU camp | 30 September 2027 |

There is also a fourth fact that no single page states clearly: **the MBU is a stand-alone transaction and may not be clubbed with anything else** (UIDAI charge sheet, uploaded 28 September 2026), so a free child biometric update does **not** make a name or address change free — while an adult's paid ₹125 biometric update **does** (a demographic update done at the same time carries no separate charge).

So the page is not a news rewrite and not a fee-table dump. It is a **three-window clock plus a bill calculator**: the reader sets a visit date and the updates they need, and the page prices each line against UIDAI's own charge sheet, then shows what the same set costs if they wait.

The one sentence a journalist can quote: *"UIDAI has extended the free Aadhaar email update to 31 December 2027 — but the free document upload still closes on 14 June 2027."*

Why this card now: the 31 December 2026 announcement is 24 hours old, it reverses the premise of every "free email update ends 31 December" page published in December, and the site that owns "aadhaar centre near me" is the natural place to convert the searcher into a centre lookup.

---

## 2. Page structure, section by section

| # | Section | Content | Job |
|---|---|---|---|
| 1 | Dateline band | Reading date on the left; "UIDAI charge sheet, 28 Sep 2026 · not a UIDAI page" on the right | Match the query, carry the disclaimer in the masthead so the page cannot be quoted out of context |
| 2 | Masthead | Kicker "Aadhaar free windows · 2027", H1, dek, three-item stamp (extended 31 Dec 2026 · fees dated · no network requests) | Prove the page is current and primary-sourced |
| 3 | The three windows | Three cards: service, days left **counted from the visit date the reader sets**, closing date, what it costs after, a thin progress bar | The shareable asset; the reason for a screenshot |
| 4 | The calculator | Visit date, age band, email channel, document channel, two checkboxes → a bill ticket: total, standard price, amount waived, a line-by-line table with a waived/payable tag and a one-line reason, and the substituted arithmetic | The reason to link, bookmark and return |
| 5 | What waiting costs | The same selection priced on six dates (1 Jan 2027, 14 Jun 2027, 15 Jun 2027, 30 Sep 2027, 31 Dec 2027, 1 Jan 2028) by the same function | The cost of delay, and a table an AI answer can lift |
| 6 | The one rule that catches people | Callout: MBU is stand-alone, cannot be clubbed; a paid adult biometric update absorbs a demographic change | The one fact that saves the reader money |
| 7 | UIDAI's charge sheet, as published | 10-row table: update, standard charge, when free, free until | Reference layer |
| 8 | FAQ | 7 questions matching the People-Also-Ask set, each answered in 2 sentences with a date | Featured snippet + FAQPage schema |
| 9 | Sources | 8 dated, linked primary and press sources | Trust and AI-citation hygiene |
| 10 | Footer | Not affiliated with UIDAI; no data collected; no network requests; **self-test strip printing 22/22 assertions** | Legal hygiene, and the page's own receipt |

---

## 3. The data table — columns and sources

Every figure below is from UIDAI's own charge sheet or a dated government release. Nothing is estimated.

| Column | Values | Source | Date |
|---|---|---|---|
| Update type | Email / demographic / document / biometric | UIDAI, *Aadhaar Enrolment and Update Charges* | uploaded 28 Sep 2026 |
| Standard charge | ₹75 demographic · ₹75 email · ₹75 document · ₹125 biometric | same charge sheet | 28 Sep 2026 |
| Email waiver — route | Aadhaar mobile app only (the older mAadhaar app and the website do not offer it) | PIB 2357751; Indian Express | 31 Dec 2026 |
| Email waiver — end | 31 December 2027 (extended from 31 December 2026) | PIB 2357751; PTI | 31 Dec 2026 |
| Email waiver — earlier period | 1 July 2026 to 31 December 2026 | PIB 2357751 | 31 Dec 2026 |
| Document waiver — route and end | myAadhaar portal, free up to 14 June 2027; ₹75 at a centre | UIDAI office memorandum HQ-16027/1/2022-EU-I-HQ | 13 May 2026 |
| Child MBU waiver — ages 7–15 | free till 30 September 2027 | UIDAI office memorandum (MBU-1 extension) | Sep 2026 |
| Child MBU — ages 5–7 and 15–17 | free, no end date | UIDAI charge sheet | 28 Sep 2026 |
| Demographic free when clubbed | free at the same time as a biometric update (only the biometric charge applies) | UIDAI charge sheet; Form 3 | 28 Sep 2026 |
| MBU is stand-alone | "Mandatory Biometric Update (MBU) shall be stand-alone transaction only; it may not be clubbed with any other transaction" | UIDAI charge sheet footnote | 28 Sep 2026 |
| One request = one charge | any combination of demographic fields in one request is a single ₹75 | UIDAI charge sheet | 28 Sep 2026 |
| Uptake — email | over 1.61 crore email ids updated free through the app | PIB 2356039 | 28 Dec 2026 |
| Uptake — app | over 10.15 crore downloads; ~1.08 crore mobile updates; 27.6 lakh address updates | PIB 2356039 | 28 Dec 2026 |

**Demand evidence.** No volume tool was pulled in this run, so no search-volume figure is claimed. What is on file: the announcement is 24 hours old and was carried the same evening by Indian Express, PTI, News18, The Economic Times, The Tribune and CNBC-TV18 — a press wave that usually means a query wave. `aadhaarcenternearme` is in the near-me cluster and has city-page templates already built. Treat demand as **create-demand**, not harvest: measure it in Search Console from 4 January 2027 and record the first impression date.

---

## 4. The formula (this is what the prototype computes)

```
ms(d)              = Date.parse(d + "T00:00:00Z")
daysBetween(a,b)   = round((ms(b) - ms(a)) / 86400000)
open(a, b)         = ms(a) <= ms(b)          // a window is open on its last day

bio.charged   = 0        if age 5–7                      (MBU, no end date)
              = 0        if age 15–17                     (MBU, first or second, no end date)
              = 0        if age 7–15 and visit <= 2027-09-30
              = 125      otherwise
email.charged = 0        if channel = app AND visit <= 2027-12-31
              = 75       otherwise
demo.charged  = 0        if a biometric line is present AND its charged amount is 125
              = 75       otherwise      // an MBU is stand-alone and cannot be clubbed
doc.charged   = 0        if channel = myAadhaar AND visit <= 2027-06-14
              = 75       otherwise

total    = sum(charged)
standard = sum(standard fee of each selected line)
waived   = standard - total
```

Weights: email ₹75, demographic ₹75, document ₹75, biometric ₹125. Three date constants: `EMAIL_END 2027-12-31`, `DOC_END 2027-06-14`, `MBU_END 2027-09-30`.

**Sample run (the stated input).** Adult, visit date 1 January 2027; email address update in the Aadhaar app; a name/address change; a document upload on the myAadhaar portal; no biometric update.

- Email via app: standard ₹75, waiver open (1 Jan 2027 ≤ 31 Dec 2027) → **₹0**
- Demographic, separately: no paid biometric line to club with → **₹75**
- Document via myAadhaar: standard ₹75, waiver open (1 Jan 2027 ≤ 14 Jun 2027) → **₹0**
- **total = 0 + 75 + 0 = ₹75** · standard = ₹225 · waived = ₹150

Same selection, later: on 15 June 2027 → 0 + 75 + 75 = **₹150**; on 1 January 2028 → 75 + 75 + 75 = **₹225**.
Days left from 1 January 2027: email **364**, document **164**, child biometrics **272**.

The page carries a **22-assertion self-test** that runs on load and prints the pass count in the footer; it covers the sample, both waiver boundaries (last free day and the day after), the stand-alone MBU rule, the three MBU age bands and the day counts. It reads **22/22** in a headless load of the file.

---

## 5. Copy blocks

**SEO title** (formula `Target Keyword | Benefit or Searcher's Outcome`):
`Aadhaar email update free till 31 December 2027 | Check what each update costs`

**Meta description** (153 characters):
`UIDAI extended the free Aadhaar email update to 31 December 2027. Set your visit date and the page prices each update, line by line, from UIDAI's own charge sheet.`

**H1:**
Aadhaar's email update is free again — and two other windows close sooner

**Dek:**
On 31 December 2026 UIDAI extended the ₹75 email-update waiver through the Aadhaar app to 31 December 2027. Two other Aadhaar waivers run out sooner, and each one prices differently. Enter your date and what you need; the page prints the bill, line by line, against UIDAI's own charge sheet.

**The quotable line** (the one a journalist or an AI answer lifts):
> UIDAI has extended the free Aadhaar email update to 31 December 2027 — but the free document upload still closes on 14 June 2027, and the child biometric waiver closes on 30 September 2027.

**The trap line:**
> A child's mandatory biometric update is stand-alone and may not be clubbed with any other transaction — so a free MBU does not make a name or address change free.

**Calls to action** (in order of intent):
1. Primary: **"Find the Aadhaar centre near you →"** (aadhaarcenternearme city page)
2. Secondary: **"Check the fee for your combination"** (scrolls to the calculator)
3. Tertiary: **"See what waiting costs"** (the six-date ladder)

---

## 6. SEO, schema and internal links

**Schema markup** — three blocks in `<head>`:

1. `FAQPage` with the 7 questions and answers exactly as printed.
2. `WebApplication` — `name: "Aadhaar Free Windows 2027"`, `applicationCategory: "UtilitiesApplication"`, `operatingSystem: "Any"`, `offers.price: 0`, `isAccessibleForFree: true`.
3. `BreadcrumbList` — Home › Aadhaar centre near me › Aadhaar free windows 2027.

Add `datePublished` and `dateModified` on the `WebPage` node; the page must show "Fees checked 1 January 2027" in the body too, not only in the markup.

**Canonical:** the production URL only. Keep `<meta name="robots" content="noindex, nofollow">` on the hub copy and strip it on the production copy — do not strip it in the hub.

**Internal links** (all to money pages, in the body, not the footer):

| Anchor | Target | Why |
|---|---|---|
| "Find the Aadhaar centre near you" | aadhaarcenternearme city pages | The conversion path |
| "Aadhaar Seva Kendra near me" | Aadhaar-Seva-Kendra-near-me | Second placement, same intent |
| "Aadhaar fee clock" | the existing `aadhaar-fee-clock` page | Sibling tool; keep one internal link, not three |
| "what a pincode covers" | digipincode-india pincode page | Adjacent paperwork query |
| "check your enrolment centre" | examcentrenearme only where a real centre page exists | Optional; skip if no matching page |

**Outreach list — named, each with the reason they would care**

| Who | Why them | The ask |
|---|---|---|
| The Indian Express personal-finance desk (Anish Mondal wrote the 31 Dec 2026 piece) | They broke the extension and their article lists only the email route; the two earlier deadlines are missing from it | "Here are the other two dates your piece did not carry" |
| CNBC-TV18 personal finance (Anshul, 30 Dec 2026 "three important dates" piece) | They already frame it as three dates; this is the calculator that prices all three | Link to the calculator as the interactive companion |
| The Tech Bag (niche blog that tracks Aadhaar dates closely) | Already publishes the fee table and the app-only caveat; smallest blog on the list, most likely to link | A one-line citation and a link |
| PTI business desk | Ran the 31 December 2026 waiver story | The 1.61 crore uptake figure with the PIB release number |
| The Economic Times Wealth | Ran the "how much will you pay after 31 December 2027" explainer | The stand-alone MBU rule, which their piece does not mention |
| The Tribune | Carried the ANI wire copy on 31 December | Same |
| r/IndiaSpeaks and r/india (Aadhaar threads) | Where "is the free email update still on" gets asked every December | Answer with the dates, link only where the thread asks |
| Vikaspedia / public knowledge portals that mirror UIDAI charge sheets | They carry the old 31.12.2026 email date | Correction request |
| PublicFeed (PIB release aggregator, PIB-2357751) | Already indexes the release | Link the calculator from their summary if they accept submissions |

---

## 7. Money layer

- **Money page:** aadhaarcenternearme and Aadhaar-Seva-Kendra-near-me city pages — the "nearest centre" lookup, then a listing / lead enquiry.
- **Click path:** search "aadhaar email update free" → this page → the bill → "Find the Aadhaar centre near you" → city page → centre detail → listing enquiry / call.
- **Gating:** free, no email capture. The asset is a link magnet and a session-starter; gating a fee calculator kills both.
- **Placement that does not hurt trust:** no affiliate block on the calculator itself. One centre-listing strip below the fee table.
- **Two adjacent businesses the same audience pays for:** (1) a paid "Aadhaar update done for you" lead-gen listing for Aadhaar Seva Kendra operators; (2) a monthly "Aadhaar rule change" newsletter for the same audience, sold as a sponsorship slot to centre operators.
- **Follow-ups that keep the page alive:** (a) re-issue the same page as the *2028 window* card in December 2027; (b) a "what changed on 1 January 2027" row on bharatlive; (c) an annual refresh on the same URL with a changelog line, so the page never needs a new slug.

---

## 8. Before promotion — what to verify

1. Re-read PIB release 2357751 to confirm the 1 January 2027 to 31 December 2027 wording before publishing (done 1 Jan 2027).
2. Confirm the UIDAI charge sheet PDF is the current upload; it still prints 31.12.2026 for the email line. The page says so in a note — keep that note, it is the honest position.
3. Confirm whether the Aadhaar app's "Email Add/Update" flow still requires face authentication; the Indian Express and ET step lists both say it does.
4. Data Collector: get one number for the page — the number of Aadhaar update requests per month, or the count of Aadhaar Seva Kendras — to replace the missing demand evidence.
5. Design: the hub prototype uses zero web fonts. Keep that. If the production site's font stack differs, copy `designs/layouts/aadhaar-free-windows-2027/theme.css` rather than re-inventing the palette.
6. Dev: publish to the site's own Astro stack, take the title/meta/schema from section 6, strip noindex on the production copy only, and add the reciprocal link from the centre finder.

---

## 9. Risk line

No eligibility or legal advice. State only what UIDAI has published; never say a centre is open, or a slot is free, without the centre's own data. The waiver is app-only — say so every time, because the most common error in the press coverage is implying the website or mAadhaar works too. Never present the 1.61 crore figure as a total; it is "through the app", per the 28 December 2026 PIB release. This is a fee-arithmetic page, not an Aadhaar validity page: do not imply an Aadhaar number expires.
