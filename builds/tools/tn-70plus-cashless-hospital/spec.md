# Build spec — Cashless at 70 (Tamil Nadu 70+ hospital scheme checker)

**Slug:** `tn-70plus-cashless-hospital` · **Type:** tools · **Built:** 2026-12-01
**Concept (Notion):** "Cashless at 70 — Tamil Nadu's 70+ hospital board (hospitalsnearme)" — score 38/45, T0, SHIP NOW
**Hub:** https://skm-lab.pages.dev/builds/tools/tn-70plus-cashless-hospital/
**Target site:** hospitalsnearme (new `/tamil-nadu/70-plus-cashless/` hub page feeding the existing city pages)
**Window:** 14 days from launch. Live by 4 December 2026.

## Why this page exists

Tamil Nadu launched the Chief Minister's Elderly Health Insurance Scheme on 1 December 2026. It covers every resident aged 70 and above with **no income ceiling**, at **2,168 empanelled hospitals**, across **2,054 packages**, for about **38 lakh people** (PTI via ThePrint, 30 Nov 2026; TN8 citing ETV Bharat, 1 Dec 2026; Livemint, 30 Nov 2026).

Every outlet has the launch story. None of them answers the only question a family has at 9 pm before an admission: **is my parent covered here, and which desk do I go to first?** That is a facility question, and hospitalsnearme is a facility site.

## Page structure

1. **Header** — kicker with the launch date, H1 with the two questions, dek carrying the four headline numbers.
2. **Stat strip** — 38 lakh / 2,168 / 2,054 / no ceiling, each with its source and date in the caption.
3. **The checker** (the tool) — age, district, existing card, hospital type → eligible or not, which mode, next step. This is the section that earns the link.
4. **What to carry, in order** — five-item checklist ending with the helpline and the empanelment check.
5. **The two modes side by side** — assurance vs insurance vs under-70, as a three-row table.
6. **Source footer** — every number with publication and date; a line stating the page is not an official source.

## The data table

| Column | Source | Date |
|---|---|---|
| Beneficiaries expected (38 lakh) | Livemint / PTI | 30 Nov 2026 |
| Empanelled hospitals (2,168) | PTI via ThePrint | 30 Nov 2026 |
| Treatment packages (2,054) | TN8 citing ETV Bharat | 1 Dec 2026 |
| Income ceiling (none; old CMCHIS cut-off ₹1.20 lakh) | TN8 citing ETV Bharat | 1 Dec 2026 |
| Hybrid mode, TNHSP implementation, e-Sevai enrolment | The Hindu | 28 Nov 2026 |
| Premium ₹849 per family, United India, tender in 2027 | The Hindu | 28 Nov 2026 |
| No separate sum insured in the 16 Nov order | CNBC TV18 | 30 Nov 2026 |
| District list for the selector | Tamil Nadu administrative districts | static |

The one number the page does **not** carry yet is the hospital list itself. That is the Data Collector job: a cmchistn.com extract of the 2,168 names, with district and speciality, so each city page can show its own empanelled set.

## Copy blocks

**Headline:** Cashless at 70 — is your parent covered, and which desk do you go to?
**Subhead:** Tamil Nadu's 70+ scheme opened on 1 December 2026 with no income ceiling and 2,168 hospitals. This page checks your case against the published rules.
**Quotable line:** *The scheme removed the ₹1.20 lakh income ceiling that used to keep a 70-year-old in a better-off family out of CMCHIS — the only test left is age and residence.*
**Call to action:** Check the case, then call 1800 425 3993 to confirm the hospital is empanelled before you travel.

## SEO

**Title:** `Tamil Nadu 70 Plus Health Insurance Hospital List | Check If Your Parent Is Covered`
**Meta description:** Tamil Nadu's CM Elderly Health Insurance Scheme covers all residents 70+ with no income limit, at 2,168 hospitals. Check eligibility, mode and what to carry.
**Primary keyword:** `tamil nadu 70 plus health insurance hospital list`
**Secondary:** `cm elderly health insurance scheme eligibility`, `muthiyor kaappittu thittam`, `cashless hospital for 70 year old tamil nadu`, `cmchis 70 plus`, `e sevai centre near me`, `cmchis empanelled hospital list`

**Schema:** `FAQPage` on the five questions below; `WebApplication` for the checker with `applicationCategory: HealthApplication`; `Dataset` is not appropriate until the hospital list ships.

**Internal links:** hospitalsnearme city pages (Chennai, Coimbatore, Madurai, Tiruchirappalli, Salem, Tirunelveli), the Tiruchirappalli page (launch venue, MGMGH), and — once the e-Sevai page exists — the e-Sevai centre finder.

## FAQ block

1. **Who is eligible?** Every Tamil Nadu resident aged 70 and above, with no income ceiling (Livemint, 30 Nov 2026).
2. **Is it a new card or the old one?** Existing CMCHIS and AB-PMJAY beneficiaries stay in assurance mode; new beneficiaries enrol in insurance mode (The Hindu, 28 Nov 2026).
3. **Where do I enrol?** At an e-Sevai centre, or through the mechanism the Tamil Nadu Health Systems Project names (The Hindu, 28 Nov 2026).
4. **How much cover?** The 16 November 2026 order does not fix a separate sum insured; the base is the integrated CMCHIS–PMJAY package list (CNBC TV18, 30 Nov 2026).
5. **What if the hospital refuses cashless?** Call 1800 425 3993 — the CMCHIS helpline takes the complaint.

## Outreach list

- **The Hindu Tamil Nadu desk** — carried the order on 28 November; a district-level hospital count is the follow-up they do not have.
- **TN8 and ETV Bharat Tamil** — already publishing the 2,054-package detail; a checker is a natural embed.
- **LiveChennai** — ran a "how to apply" piece on 1 December with the cmchistn.com link; the missing piece is the empanelment check.
- **Dinamalar / Dinakaran health pages** — Tamil-language explainers with high local reach.
- **Senior-citizen associations in Chennai and Coimbatore** — the audience that forwards a checklist.
- **Local nephrology and oncology clinic blogs** — they field the "is this covered" question daily.

## Promote

1. Data Collector: cmchistn.com empanelled-hospital extract, district + speciality, dated.
2. Dev: publish `/tamil-nadu/70-plus-cashless/` on hospitalsnearme, add the FAQPage schema, link from four city pages.
3. Writer: Tamil-language version of the checklist once the hospital list lands.
