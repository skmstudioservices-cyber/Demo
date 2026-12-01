# Build spec — Cashless at 70: the Tamil Nadu 70+ hospital bill splitter

**Slug:** `tn-70plus-cashless-hospital`
**Type:** tools (calculator)
**Target site:** hospitalsnearme
**Target path:** `/tamil-nadu/70-plus-cashless/`
**Card:** Newsjack Pipeline — "Cashless at 70 — Tamil Nadu's 70+ hospital board (hospitalsnearme)"
**Tier / window:** T0 breaking · 14 days · publish by 4 December 2026
**Built:** 2 December 2026 (upgraded from the 1 December staging build, which computed only an age gate)
**Prototype:** `index.html` — self-contained, no external requests, computes offline

---

## 1. The job of the page

A family in Chennai or Madurai has a parent over 70 and a hospital bill coming. They do not need a news story. They need to know three things in this order:

1. Does the scheme apply to my parent?
2. Which counter do I go to — assurance or insurance?
3. If the bill is ₹X, who pays what, and what is left for me?

The page answers all three on one screen. The calculator is the page; the prose is support.

---

## 2. Page structure, section by section

| # | Section | Content | Why it is there |
|---|---|---|---|
| 1 | Header | Kicker "Tamil Nadu · CMEHIS · launched 1 December 2026"; H1 with a live rupee figure; dek; four-cell stamp (live date, 2,054 procedures, 2,168 hospitals, ₹0 premium) | The H1 carries a computed number, so the page cannot be mistaken for a news summary |
| 2 | Stat strip | 38 lakh beneficiaries · ₹849 premium · ₹25 lakh ceiling · ₹23 lakh high-end corpus | Four numbers answer "is this real and is it big enough to matter" before the reader scrolls |
| 3 | Calculator | Inputs: age, residency, existing cover, procedure class, package cost. Output: verdict, three-line ledger, big out-of-pocket figure, three share bars, one contextual note | The purchase-intent core. Recalculates on every keystroke |
| 4 | The formula | Three-step table (gate → ceiling → split) with the arithmetic and the source for each line; one paragraph naming the 20/80 weights | Makes the page quotable and AI-citable; a journalist can check the method without asking |
| 5 | The ladder | Four rows: insurer liability, family ceiling, high-end corpus, premium — each with a source and a date | The reference table that earns links |
| 6 | Warning block | The 16 November order fixes no separate sum insured; confirm at the desk | The honesty block. Prevents the page from over-claiming |
| 7 | Enrolment | Six numbered steps with documents and registration points | The action path for the newly eligible |
| 8 | FAQ | Six `<details>` items, matching the draft's FAQ | Schema target and AI-answer fodder |
| 9 | Sources | Seven dated entries plus the estimate disclaimer | Trust, and the citation the outreach email points to |

---

## 3. Data table

Every figure used by the calculator or the copy, with its source and date. Re-verify before promotion; do not carry a number over from this file.

| Column | Value used | Source | Date | Note |
|---|---|---|---|---|
| Age threshold | 70 years | The Hindu, [launch report](https://www.thehindu.com/news/national/tamil-nadu/tamil-nadu-cm-vijay-launches-health-insurance-scheme-for-the-elderly/article71764419.ece) | 1 Dec 2026 | No income limit |
| Beneficiaries | ~38 lakh | Times of India, [launch report](https://timesofindia.indiatimes.com/city/trichy/cm-launches-health-insurance-for-all-above-70/articleshow/136342828.cms) | 1 Dec 2026 | Estimate by the state |
| Empanelled hospitals | 2,168 | The Hindu | 1 Dec 2026 | Government and private |
| Procedures covered | 2,054 inpatient packages | The Hindu | 1 Dec 2026 | Built on integrated CMCHIS–PMJAY packages |
| Premium per family | ₹849/year, state-paid | The Hindu, [order report](https://www.thehindu.com/news/national/tamil-nadu/order-issued-for-implementation-of-chief-ministers-elderly-health-insurance-scheme/article71743717.ece) | 28 Nov 2026 | Until the 2027 tender |
| Insurer liability | ₹5,00,000 per family per year | DT Next, [tender report](https://www.dtnext.in/news/tamilnadu/new-cmchis-offers-rs-25-lakh-cover-insurers-liability-capped-at-rs-5-lakh-tn-govt-to-pay-rest) | 31 Oct 2026 | Cap on the insurer; corpus pays above |
| Family ceiling | ₹25,00,000 per family per year | DT Next | 31 Oct 2026 | 2027 CMCHIS guidelines in the tender |
| High-end corpus | ₹23,00,000 | Times of India, [order report](https://timesofindia.indiatimes.com/city/chennai/tn-clears-health-cover-for-all-aged-70-and-above-without-income-ceiling/articleshow/136169269.cms) | 26 Nov 2026 | Transplants, cochlear implants |
| Old income ceiling | ₹1,20,000/year | Times of India, [launch report](https://timesofindia.indiatimes.com/city/trichy/no-income-limit-free-treatment-cm-vijay-launches-health-insurance-scheme-for-tamil-nadu-residents-aged-70-covers-cancer-care-heart-surgery-transplants/articleshow/136325538.cms) | 1 Dec 2026 | Does not apply to the 70+ scheme |
| Expected new enrolments | 10.71 lakh | Times of India | 26 Nov 2026 | People not already on CMCHIS |
| Pensioners' entry | FY 2027-28 | Times of India | 26 Nov 2026 | Government employees' health insurance first |
| Out-of-pocket, private insured | ₹78,883 average | Times of India, [analysis](https://timesofindia.indiatimes.com/city/chennai/tamil-nadu-raises-health-insurance-limit-but-patients-face-barriers-to-cashless-care/articleshow/136073729.cms) | 22 Nov 2026 | NSS 80th round; against ₹68,096 uninsured |
| Helpline | 1800 425 3993 | cmchistn.com | read 2 Dec 2026 | Official CMCHIS line |

---

## 4. Copy blocks

**Headline (H1, dynamic):** At 70, a ₹12 lakh bill costs you ₹0 — here is the arithmetic

**Subhead:** The Chief Minister's Elderly Health Insurance Scheme pays cashless treatment at 2,168 government and private hospitals, for every Tamil Nadu resident aged 70 or above, with no income test. This page splits any bill into the insurer's share, the state corpus share and yours.

**The quotable line (for a journalist, one sentence):** Tamil Nadu's 70+ scheme puts the first ₹5 lakh of every family's yearly bill on an insurer and the next ₹20 lakh on the state's own corpus, so a ₹12 lakh package at an empanelled hospital costs the family nothing.

**Second quotable line (the honest one):** The scheme is generous on paper — ₹25 lakh a family — but a 2025 national survey found insured patients in Tamil Nadu's private hospitals still paying ₹78,883 out of pocket on average.

**CTA (primary):** Check your parent's case — enter an age, a district and a bill.
**CTA (secondary):** Find an empanelled hospital near you → hospitalsnearme city page.
**CTA (tertiary):** Get the alert when the package list or ceiling changes → email capture.

---

## 5. SEO

**Title (≤60 chars target):** `TN 70+ Cashless Cover Calculator | What You Pay`
**Alternate, benefit-led:** `Tamil Nadu 70+ Health Scheme Calculator — Your Share of the Bill`
**H1:** At 70, a ₹12 lakh bill costs you ₹0 — here is the arithmetic

**Meta description (155 chars):**
`Tamil Nadu's 70+ scheme pays cashless at 2,168 hospitals. Enter an age and a bill to see the insurer share, the state corpus share and what you pay.`

**Compact keywords targeted (purchase intent first):**

| Keyword | Intent | Evidence |
|---|---|---|
| tamil nadu 70 plus health insurance hospital list | ready to choose a hospital | card keyword, no volume source this run |
| cmchis 70 plus eligibility | checking own case | card keyword |
| cashless hospital for 70 year old tamil nadu | choosing | card keyword |
| muthiyor kaappittu thittam | scheme name search | card keyword |
| cmchis empanelled hospital list | choosing | card keyword |
| tamil nadu elderly health insurance how to apply | action | launch coverage, 1 Dec 2026 |

No search-volume figure is claimed. The demand signal is the launch itself: 38 lakh eligible people, a scheme that went live on 1 December 2026, and national coverage on the day.

---

## 6. Schema markup

Emit three blocks. Keep `FAQPage` identical to the visible FAQ.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "Tamil Nadu 70+ Cashless Cover Calculator",
      "applicationCategory": "HealthApplication",
      "operatingSystem": "Any",
      "isAccessibleForFree": true,
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "about": {
        "@type": "GovernmentService",
        "name": "Chief Minister's Elderly Health Insurance Scheme (CMEHIS)",
        "serviceType": "Cashless inpatient health cover for residents aged 70 and above",
        "provider": { "@type": "GovernmentOrganization", "name": "Tamil Nadu Health Systems Project" },
        "areaServed": { "@type": "State", "name": "Tamil Nadu" }
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Is there an income limit for Tamil Nadu's 70+ health scheme?", "acceptedAnswer": { "@type": "Answer", "text": "No. Every Tamil Nadu resident aged 70 and above qualifies, with no income ceiling and no income certificate at enrolment." } },
        { "@type": "Question", "name": "Is the cover ₹5 lakh or ₹25 lakh?", "acceptedAnswer": { "@type": "Answer", "text": "The insurer's liability is capped at ₹5 lakh per family per year; the state corpus pays above that up to a ₹25 lakh family ceiling under the CMCHIS guidelines that apply from 2027." } },
        { "@type": "Question", "name": "How many hospitals accept the scheme?", "acceptedAnswer": { "@type": "Answer", "text": "2,168 empanelled government and private hospitals across Tamil Nadu, covering 2,054 inpatient procedures." } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Hospitals near me", "item": "https://hospitalsnearme.example/" },
        { "@type": "ListItem", "position": 2, "name": "Tamil Nadu", "item": "https://hospitalsnearme.example/tamil-nadu/" },
        { "@type": "ListItem", "position": 3, "name": "70+ cashless cover" }
      ]
    }
  ]
}
```

Replace the placeholder domain with the live hospitalsnearme origin at promotion. Never emit `GovernmentService` with a `url` you have not verified.

---

## 7. Internal links

| Link | Anchor text | Why |
|---|---|---|
| `/tamil-nadu/chennai/` | hospitals in Chennai | The money page: city list plus sponsored cards |
| `/tamil-nadu/coimbatore/` | hospitals in Coimbatore | Second-largest private-hospital cluster in the state |
| `/tamil-nadu/madurai/` | hospitals in Madurai | The sample case; strong existing impressions |
| `/tamil-nadu/tiruchirappalli/` | hospitals in Tiruchirappalli | Where the scheme launched |
| `/insurance/empanelled/` (to build) | check if a hospital is empanelled | The natural next click after the calculator |
| `/insurance/cmchis-vs-pmjay/` (to build) | CMCHIS or PM-JAY — which card do you hold | Assures the assurance/insurance distinction gets a landing page |

---

## 8. Named outreach list

| Who | What they would use | Why they care |
|---|---|---|
| **The Hindu — Tamil Nadu bureau** | The ₹5 lakh / ₹20 lakh split, with the arithmetic | Broke the launch on 1 December; a source-checkable splitter is a follow-up graphic |
| **Times of India — Chennai** | The ₹78,883 out-of-pocket figure against the new ceiling | Their 22 November analysis argued the ceiling is not the barrier; this page quantifies it |
| **DT Next** | The tender's insurer-cap structure, made interactive | They reported the ₹25 lakh / ₹5 lakh split on 31 October |
| **Moneycontrol personal finance** | "How to apply" walkthrough | Published the enrolment steps on launch day |
| **The News Minute** | Plain-language explainer for families | Strong Tamil Nadu social distribution, health-policy friendly |
| **Senior Citizens' associations in Chennai, Coimbatore, Madurai** | The printable checklist | Their members are the eligible population; they forward PDFs |
| **r/Chennai, r/TamilNadu** | The calculator as a comment answer | Recurring "is my mother covered" threads |
| **Chennai- and Madurai-based hospital-price bloggers** | The package-rate table | They track hospital pricing and need a scheme reference |

Outreach email: one paragraph, the ₹12 lakh sample, the source list link, no attachment.

---

## 9. Method, limits, and what would make this wrong

- The calculator assumes the CMCHIS ceiling applies to the elderly scheme. Officials say it will (TOI, 26 Nov 2026); the order fixes no separate sum insured. The page says so twice.
- Package-level rates are not modelled. The input is the package cost the hospital quotes.
- The high-end ceiling of ₹28 lakh is ₹5 lakh insurance plus ₹23 lakh corpus, presented separately because the corpus is a distinct fund, not an extension of the family limit.
- If the state publishes a separate sum insured for CMEHIS, the ceiling constants change and this page must be re-issued within 24 hours.

## 10. Promotion path

Copy `index.html` into hospitalsnearme as `/tamil-nadu/70-plus-cashless/` in the site's own Astro layout, keep the calculator JS verbatim, swap the palette for the site's tokens, add the schema, and link from the four city pages. Data Collector supplies the cmchistn.com empanelled-hospital extract so the city pages can filter to empanelled facilities only.
