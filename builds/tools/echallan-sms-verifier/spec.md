# Build spec — e-Challan SMS verifier

**Slug:** `echallan-sms-verifier`
**Build type:** tools (a checker — the reader answers five questions, it computes a risk score)
**Concept:** Is this e-challan SMS real? — the five-step verifier after MoRTH's 30 December advisory
**Target site:** skmtools → `/echallan-sms-verifier/`
**Tier:** T0 · **Score:** 36/45 · **Verdict:** SHIP NOW
**Window:** 14 days · **Publish by:** 2027-01-02 · **Hard stop:** 2027-01-15 (the advisory's news cycle; the page stays useful after)
**Built:** 2026-12-31 · **Source trend:** https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2357160&lang=1&reg=3

---

## 1. The one-line pitch

MoRTH's 30 December advisory names the two things a motorist can check before paying a challan SMS — the sender ID must be an authorised one such as **VAAHAN**, and payment goes only to **echallan.parivahan.gov.in**. This is that check, in five questions, with the two official URLs and the 1930 helpline.

## 2. Forced-connection sentence

This works because skmtools' buyer is an Indian small-business owner who drives, and the advisory landed the same day Uttarakhand STF said a fake traffic-challan APK reached about 30,000 people.

## 3. Page structure (section by section)

| # | Section | Purpose | Notes |
|---|---|---|---|
| 1 | Header + four stat cells | Answer the question in the first forty words | H1, subhead, then: VAAHAN / 2 portals / 1930 / 30 Dec 2026 |
| 2 | Advisory quote box | The authority — attributed, dated | Exact PIB wording, with the PIB link |
| 3 | The checker (five questions → 0–100 score) | The tool itself — computes and shows arithmetic | Left: five radio groups; right: score ticket, band pill, arithmetic line, breakdown table |
| 4 | The five steps, whatever the score | The advisory's five precautions as a static checklist | Numbered cards |
| 5 | The two official portals | Plain text the reader can type | `echallan.parivahan.gov.in`, `echallan.parivahan.nic.in` + look-alike warning |
| 6 | If it already went wrong | What to do after a click / APK / OTP | Secure device + bank → 1930 / cybercrime.gov.in → police |
| 7 | What the cases show (table) | Dated, sourced numbers | 7 rows, each with date + source |
| 8 | FAQ | Five questions, matching FAQPage schema | Collapsible |
| 9 | Sources | Every claim, dated and linked | 7 links |
| 10 | Self-test box | Proves the arithmetic | 17 assertions, printed on page |

## 4. The data table (columns and sources)

| Column | What it holds | Source (date) |
|---|---|---|
| What happened | one-line description | — |
| Number | the figure (or —) | as cited in source |
| Date | publication date | — |
| Source | publication + link | see below |

Rows (all verified 31 Dec 2026):

| Fact | Figure | Date | Source |
|---|---|---|---|
| MoRTH advisory on fake e-challan SMS | — | 30 Dec 2026 | PIB PRID 2357160 — https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2357160&lang=1&reg=3 |
| Genuine SMS arrive only via authorised sender ID such as VAAHAN | rule | 30 Dec 2026 | PIB PRID 2357160 |
| Official portals: echallan.parivahan.gov.in and echallan.parivahan.nic.in | 2 | 30 Dec 2026 | PIB PRID 2357160 |
| Fake traffic-challan APK circulated | ~30,000 people | 30 Dec 2026 | PTI — https://www.ptinews.com/story/national/fake-traffic-challan-apk-scam-busted-uttarakhand-stf-arrests-youth-from-jharkhand/4410786 |
| Affected in Uttarakhand | ~130 | 30 Dec 2026 | PTI (same) |
| NCRP complaints | 13 | 30 Dec 2026 | PTI / ThePrint Hindi — https://hindi.theprint.in/india/uttarakhand-cyber-fraud-network-busted-for-sending-fake-apk-files-in-the-name-of-traffic-challans-2/1114119/ |
| One Dehradun case | ₹1.50 lakh | 30 Dec 2026 | ThePrint Hindi (PTI) |
| Karnataka Cyber Command fake m-Parivahan APK | 3 arrested | 7 Dec 2026 | The Hindu — https://www.thehindu.com/news/national/karnataka/minors-used-to-run-fake-mparivahan-cyber-fraud-network-three-arrested/article71786855.ece |
| Deoghar arrests over fake govt apps | 9 arrested, 13 SIMs | 5 Dec 2026 | The420 — https://the420.in/nine-arrested-in-deoghar-as-fake-government-apps-fuel-nationwide-cyber-fraud/ |
| Advisory explained | — | 30 Dec 2026 | Indian Express — https://indianexpress.com/article/explained/e-challan-sms-fake-road-ministry-advisory-11027279/ |
| Advisory reported | — | 30 Dec 2026 | Economic Times — https://economictimes.indiatimes.com/industry/transportation/roadways/road-transport-ministry-warns-motorists-against-fake-traffic-challans-heres-how-to-identify-fraudulent-sms-payment-links/articleshow/137176138.cms |

**Do not use:** the arrested individual's name (sources do not name him); any figure not on this table; any claim that the portfolio can look up a real challan.

## 5. The formula and weights (for the prototype and the Dev rebuild)

Risk score out of 100 = sum of five check points. Each check is a radio group; the option chosen adds its points.

| # | Check | Weight | Options → points |
|---|---|---|---|
| 1 | Sender ID | 25 | VAAHAN / govt sender → 0 · ordinary 10-digit mobile → 25 · other / not sure → 15 |
| 2 | Link / domain | 25 | no link → 0 · official portal domain → 0 · shortened or lookalike → 25 · not sure → 15 |
| 3 | APK attachment | 25 | no attachment → 0 · APK file → 25 |
| 4 | What it asks for | 15 | payment on official portal → 0 · OTP / UPI PIN / card / password → 15 |
| 5 | Tone | 10 | neutral → 0 · threat or deadline → 10 |

Bands: **0–14** consistent with the advisory (still verify on the portal) · **15–44** suspicious, do not click · **45–100** treat as fraudulent, do not click or pay.

**Sample run:** sender = ordinary 10-digit mobile (25) + link = shortened/lookalike (25) + APK = yes (25) + asks for OTP/UPI PIN (15) + tone = threat/deadline (10) = **25 + 25 + 25 + 15 + 10 = 100 / 100 → "Treat as fraudulent"**.
Second sample: VAAHAN sender (0) + official portal link (0) + no attachment (0) + payment on official portal (0) + neutral (0) = **0 → "Consistent with the advisory"**.
Self-test: 17 of 17 assertions passed (31 Dec 2026).

## 6. Copy blocks

- **SEO title** (formula: `Target Keyword | Benefit or Searcher's Outcome`): `e-Challan SMS fake? 5 checks before you pay | 0–100 score`
- **H1:** Is this e-challan SMS real?
- **Subhead:** The Road Transport Ministry's advisory of 30 December 2026 names the two things a motorist can check before paying: the sender ID must be an authorised one such as VAAHAN, and the payment page must be the official e-Challan portal.
- **Quotable line (the one a journalist cites):** "MoRTH's advisory says genuine transport SMS arrive only from an authorised sender ID such as VAAHAN, and payments go only to echallan.parivahan.gov.in — so any other sender ID or link is the tell."
- **Call to action:** "Got a message? Run the five checks. If it already went wrong, call 1930."
- **Meta description:** MoRTH's 30 December 2026 advisory says genuine transport SMS come only from a sender ID such as VAAHAN, and payment goes only to echallan.parivahan.gov.in. Answer five questions and get a 0–100 risk score.

## 7. Schema (carry into the live page)

- `WebApplication` — name, applicationCategory "SecurityApplication", operatingSystem "Web", offers price 0, url of the live page.
- `FAQPage` — the five FAQ items from the draft (identical wording).
- `Article`/`BreadcrumbList` optional on the skmtools template.
- Include `dateModified: 2026-12-31` and cite the PIB release as `citation`.

## 8. Internal links (money pages)

- **Money page:** skmtools `/audit/` — the free verifier is the lead magnet; the paid visibility-audit enquiry is the conversion. CTA button after the checker and in the FAQ.
- Secondary: courtnearme — Lok Adalat follow-on for a genuine pending challan (existing card `42fd732a925f81a39af2c539a847e6df`).
- Related: any skmtools scam-checker page (bank SMS, KYC), and the skmtools homepage tool index.

## 9. Named outreach list

| Who | Why they would care |
|---|---|
| The Indian Express — explained desk (Dheeraj Mishra wrote the 30 Dec explainer) | Already explaining the advisory; a reader-check tool is the follow-up |
| PTI / ThePrint Hindi auto desk | Reported the Uttarakhand STF case; a tool quantifies the fraud pattern |
| Economic Times — ET Online auto | Ran the advisory explainer 30 Dec; a free checker is a shareable asset |
| CNBC TV18 auto | Ran the advisory story 30 Dec |
| Deccan Herald | Ran "MoRTH issues urgent advisory" 30 Dec |
| Firstpost auto | Ran the advisory story 30 Dec |
| The Hindu — Karnataka cyber crime desk | Covered the fake m-Parivahan APK network 7 Dec |
| The420.in | Covers fake-app cyber fraud; the 5 Dec Deoghar arrests |
| r/India, r/bangalore, r/india_cycling (vehicle-owner threads) | Reader-facing utility; post the checker, not the story |
| Small Indian auto/commuter blogs and WhatsApp-forward fact-checkers | Shareable one-screen tool with the two official URLs |
| Cybercrime awareness newsletters (police cyber cells) | A neutral, sourced teaching aid |

## 10. Promotion step (Dev)

Dev rebuilds it in skmtools' own stack at `/echallan-sms-verifier/`, carries the WebApplication + FAQPage schema from section 7, links it from `/audit/` and the skmtools tool index, drops the noindex tag. Owner promotes; the agent never marks it Shipped.

## 11. Risk line

Brand safety 5/5. Attribute the advisory to MoRTH and quote the sender-ID rule; never claim the portfolio can check a real challan — link out to the official portal only. Do not name or describe the arrested individual. No implication of any government affiliation. Never tell a reader their challan is fake from a screenshot.
