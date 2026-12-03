# Delhi nursery admissions 2027-28 — forms close 28 December and no near-me site can host the school list

**Verdict:** PARK (original score 25/45, revival 3/10) · **Tier:** T2 upcoming · **Window:** 25 days · **Build:** 10 hours · **Type:** New niche

Notion card: https://app.notion.com/p/42bd732a925f8128a456f5d28e0d8b67

## Where it would live

NEW NICHE — a schools-and-admissions property. Nothing in the portfolio is close: examcentrenearme maps exam centres, examstatus tracks results, and neither has standing on a three-year-old's admission form.

## What it is

Delhi's Directorate of Education runs one fixed, dated admission cycle every December for entry-level classes in 1,837 private unaided recognised schools: forms open 1 December, close 28 December, points published in January, first list on 20 January, admissions closed by 12 March. This year adds LKG and UKG as entry classes. The asset is a district-and-pincode school board — which schools near me, their seat count, their criteria and points, and the next date in the cycle — not an article about admissions.

## How to build it

Pull the edudel.nic.in school module (school name, address, entry classes, total seats, criteria and points) and join it to the pincode and locality tables that already exist in digipincode-india. That join is the whole build and it is the reason this is parked rather than shipped: the module sits behind a school login for the applicant data, and the public seat-count list is per-school PDFs. Cheapest honest version: 30 schools in four districts, a table and a 'next date' line, 10 hours. Full Delhi coverage is a 40-hour scrape with no clean public feed.

## How it earns

None today. If a schools property existed, the money page is a paid admission-consultancy lead (₹5,000–₹25,000 per enquiry is the going rate in Delhi) plus a school-featured listing. The portfolio owns neither, and taking money for 'admission help' aimed at parents of toddlers is a trust problem, not a revenue line.

## Pros

- A hard, official, dated cycle that repeats every December — the strongest T3 shape there is
- 1,837 schools and a large, anxious, high-intent parent audience, concentrated in one city
- The 'which schools near me, and what is the next date' question is genuinely local and the incumbents answer it with articles, not tables

## Cons

- Angle fit 1/5 — no schools property, and no near-me site can host a school list without becoming a different site
- The window closed before the build could start: forms shut 28 December 2026, 25 days from the sweep, and a 10-hour build competes with the December exam cluster that already has cards
- Seat counts and criteria points live in per-school PDFs behind a department module, so the data cost is high and the coverage is never complete
- The audience is parents of three-year-olds — the highest-trust, lowest-tolerance audience in the portfolio

## The fix

Register the schools property first, then build this as its first December page with the pincode join already in place. Do not bolt a school list onto examcentrenearme: the domain promise ('find your exam centre') and the query ('nursery admission near me') are different products, and splitting the pitch is how a near-me network stops ranking for either.

## Reuse as

A reusable 'school near me + next admission date' table that any city's cycle can populate, and the December page of a future schools property.

## Revisit after

2027-11-15 — the next Delhi cycle opens around 1 December 2027; revisit two weeks before, and only if a schools property exists by then

## Keywords

delhi nursery admission 2027-28 | nursery admission near me delhi | school admission age criteria delhi | delhi nursery first list 2027 | edudel admission form | nursery admission 2028-29 delhi. Demand evidence: no first-party rows (no schools property exists, so no Search Console data) and no third-party volume figure was obtained this run — none is printed. Editorial demand signal only: 1,837 private unaided recognised schools opened forms on 1 December 2026 (Hindustan, 1 Dec 2026).

## Data needed

1) Delhi Directorate of Education circular dated 20 November 2026 (No. F.DE.15(172)/PSB/2016/6429-6439): criteria upload by 23 Nov 2026; forms 1–28 Dec 2026; applicant points uploaded 4 Jan 2027; parent queries 5–11 Jan; final points 12 Jan; first list 20 Jan; queries 21–28 Jan; second list 5 Feb; queries 6–12 Feb; subsequent list 22 Feb; admissions close 12 Mar 2027. 2) Entry classes: nursery, LKG, UKG and Class 1 where that is the entry class — LKG and UKG are new this year. 3) Registration fee capped at ₹25, non-refundable. 4) Per-school seat counts and criteria points from the edudel.nic.in school module — PDFs, not a feed. 5) School addresses and pincodes, to join to the existing digipincode tables.

## Risk

Medium-high. Written for parents of three-year-olds: no claim about any named school's quality, no prediction of a child's chances, no 'guaranteed admission'. Publish school-level seat counts and criteria points only — never any applicant or child detail, and never a scraped applicant list. Do not take money for admission help.

## Source trend

https://indianexpress.com/article/education/delhi-nursery-admissions-2027-complete-schedule-lkg-ukg-age-criteria-documents-required-aadhaar-edudel-nic-in-10974523/ — Delhi Directorate of Education circular of 20 November 2026, reported by The Indian Express (23 November 2026) and Hindustan (1 December 2026).
