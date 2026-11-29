# Build spec — Six times the toll (MLFF penalty calculator)

**Slug:** `mlff-penalty-calculator` · **Type:** tool (calculator) · **Target site:** tollplazanearme
**Target path:** `/mlff-toll-penalty/` · **Built:** 29 November 2026 · **Publish by:** 4 December 2026 · **Hard stop:** 11 December 2026
**Notion card:** https://app.notion.com/p/426d732a925f8115ad3de63e9ade33ad · **Score:** 40/45 · **Tier:** T0 · **Window:** 12 days

---

## 1. The one-line pitch

Five times the user fee, on top of the fee: what a masked number plate costs at India's nine barrier-less toll plazas, in rupees, at your plaza.

## 2. Page structure, section by section

| # | Section | Job | Notes |
|---|---|---|---|
| 1 | Hero — "Six times the toll" | State the decision and the number in one screen | Hazard-stripe bar, three-cell status strip: decision 27 Nov 2026 / 9 plazas / window closes 11 Dec |
| 2 | Calculator | Convert the rule into the reader's own number | Plaza select fills the fee; fee, crossings, intent toggle, 72-hour toggle; receipt with fee line, penalty line, total, extra over honest; three scaled bars |
| 3 | The nine live plazas | Give the searcher the plaza table they came for | Plaza, state, highway, MLFF live date, car fee, 6× for a car, net revenue delta; conflict and stale flags inline |
| 4 | Method | Make the arithmetic checkable, which is what makes it quotable | Formula block + "what the decision does and does not say" |
| 5 | FAQ | Capture the "am I liable?" queries | Five details/summary blocks, mirrored in draft.md |
| 6 | Sources footer | Every figure dated | Six numbered source lines |

**Above the fold:** headline, the 27 November date, the 5× rule, the ₹750 worked example. No image needed; the numbers are the design.

## 3. The data table

| Column | Content | Source | Date |
|---|---|---|---|
| Plaza name | Choryasi, Mundka, Daulatpura, Gharaunda, Manoharpura, Shahjahanpur, Paranur, Nemili, Chenasamudram | PIB 2340415 | 23 Nov 2026 |
| State | Gujarat, Delhi, Rajasthan ×3, Haryana, Tamil Nadu ×3 | Indian Express | 27 Nov 2026 |
| Highway | NH-48, NH-344M, NH-48, NH-44, NH-48, NH-48, NH-32, —, — | NHTIS / Goodreturns plaza pages | 2026 |
| MLFF live | 1 May, 11 May, 19 Jun, 25 Jun, 1 Jul, 1 Aug, 1 Oct, 12 Nov, 21 Nov 2026 | PIB 2340415 | 23 Nov 2026 |
| Car fee, one crossing | ₹125, ₹230, ₹80, ₹200, ₹95*, ₹205, ₹75, —, — | see §3.1 | FY 2026–27 |
| 6 × for a car | computed = 6 × fee | this build | 29 Nov 2026 |
| Net revenue vs pre-MLFF | +23.06, +23.55, +15.66, +17.39, +24.51, +16.57, +26.95 % | PIB 2340415 | 23 Nov 2026 |
| Portfolio total | +19.84% (₹538.95 cr vs ₹449.72 cr, +₹89.23 cr); ~60% of e-notice value realised | PIB 2340415 | 23 Nov 2026 |

### 3.1 Fee sources, per plaza

| Plaza | Fee | Source | Effective | Confidence |
|---|---|---|---|---|
| Choryasi | ₹125 | DeshGujarat; NHTIS plaza page | 1 Apr 2026 | High |
| Mundka (Mundka–Bakkarwala) | ₹230 | Goodreturns plaza page | 1 Apr 2026 | High |
| Daulatpura | ₹80 | Goodreturns plaza page | 20 Jul 2026 | High |
| Gharaunda | ₹200 | Goodreturns | 14 Jul 2026 | **Conflict** — Bajaj Finserv published ₹185 on 20 Jul 2026. Flagged in the table. |
| Shahjahanpur | ₹205 | IndiaTolls, mirrored from NHAI TIS | 20 Jul 2026 | Medium — third-party mirror |
| Paranur | ₹75 | DT Next; Business Toll Plaza | 22 Jul 2026 | High |
| Manoharpura | ₹95 | IndiaTolls | Jul 2025 | **Stale** — 2026 revision not found; flagged |
| Nemili / Sri Perumbudur | — | not found | — | Open — Data Collector |
| Chenasamudram | — | not found | — | Open — Data Collector |

**Rule for the published page:** a fee with a flag stays flagged. Do not silently pick one side of the Gharaunda conflict.

## 4. Copy blocks

**Headline:** Six times the toll.
**Subhead:** On 27 November 2026 the transport ministry decided that a deliberately masked plate at a barrier-less plaza costs five times the user fee as a penalty, on top of the fee. Put your plaza's fee in below and see the number.
**The quotable line:** *A ₹125 crossing at Choryasi now costs ₹750 if intent to evade is established — five times the fee as a penalty, plus the fee.*
**The honesty line:** *A failed FASTag is an e-notice, not this penalty: one time the toll inside 72 hours, twice after.*
**CTA (primary):** Calculate your plaza → the calculator.
**CTA (secondary):** See the nine plazas where MLFF is live → the plaza table.
**Footer CTA:** Find fuel, food and rest stops near your plaza → restareanearme / mapsnearme.

## 5. SEO

**Title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`MLFF Toll Penalty Calculator | What 6× the Toll Costs at Your Plaza`
(58 characters)

**Meta description (155 chars):**
`Five times the user fee as penalty, plus the fee — six times the toll. Calculate what a masked plate costs at India's nine MLFF plazas, with dated fees.`

**H1:** Six times the toll — the MLFF penalty calculator
**URL:** `/mlff-toll-penalty/`
**Compact keywords** (from the card, with demand evidence):

| Keyword | Demand evidence | Source |
|---|---|---|
| mlff toll plaza list | Story live across TOI, Hindu, IE, Outlook, Zee — 27/28 Nov 2026 | search-result set, 29 Nov 2026 |
| toll plaza near me | Site's own head term, served by tollplazanearme | portfolio |
| fastag penalty 5 times | The rule itself, in every headline | Hindu/IE 27 Nov 2026 |
| toll evasion penalty india | Same | IE 27 Nov 2026 |
| barrier less toll plaza | Explained-piece term, IE 1 May 2026 | IE |
| toll plaza on [highway] | Template query for the nine plaza pages | site pattern |

No search-volume figure is claimed: none was retrieved this run. Add one from Search Console once the page has 28 days of impressions.

## 6. Schema (paste into `<head>`)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "MLFF Toll Penalty Calculator",
      "url": "https://tollplazanearme.com/mlff-toll-penalty/",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "isAccessibleForFree": true,
      "offers": {"@type": "Offer", "price": "0", "priceCurrency": "INR"},
      "description": "Calculates the penalty for deliberately masking a number plate at an MLFF toll plaza: five times the user fee, plus the fee."
    },
    {
      "@type": "Dataset",
      "name": "MLFF fee plazas in India, 2026",
      "description": "Nine fee plazas with Multi-Lane Free Flow tolling live, with go-live dates, car single-journey fees and net revenue change versus the pre-MLFF baseline.",
      "creator": {"@type": "Organization", "name": "tollplazanearme"},
      "datePublished": "2026-11-29",
      "temporalCoverage": "2026-05-01/2026-11-27",
      "license": "https://creativecommons.org/licenses/by/4.0/"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type": "Question", "name": "Is the MLFF penalty five times the toll or six times?",
         "acceptedAnswer": {"@type": "Answer", "text": "The penalty is five times the user fee and the fee itself is still recovered, so the total paid is six times the fee. At Choryasi a car pays 625 rupees penalty plus 125 rupees fee, 750 rupees in total."}},
        {"@type": "Question", "name": "Does the 5x penalty apply if my FASTag failed to read?",
         "acceptedAnswer": {"@type": "Answer", "text": "Not on the ministry's wording of 27 November 2026. The penalty applies only where intent to evade is established. A failed transaction or low balance produces an e-notice: pay the normal fee within 72 hours, or twice the rate after that."}},
        {"@type": "Question", "name": "Which toll plazas does the MLFF penalty apply to?",
         "acceptedAnswer": {"@type": "Answer", "text": "All nine plazas where MLFF is live as of 27 November 2026 - Choryasi, Mundka, Daulatpura, Gharaunda, Manoharpura, Shahjahanpur, Paranur, Nemili and Chenasamudram - and every plaza where MLFF is introduced later."}}
      ]
    }
  ]
}
```

## 7. Internal links (money path)

| Link | Anchor | Where | Why |
|---|---|---|---|
| `/toll-plaza/choryasi/` | Choryasi toll plaza — fee, location, FASTag | Plaza table row | The site's own plaza page; the fee lives there |
| `/toll-plaza/` (hub) | All toll plazas near you | After the table | Keeps the searcher on the site |
| `/fastag-not-detected/` | FASTag not detected — the 72-hour e-notice | Method section | Sibling page from card #3 of the same trend |
| restareanearme `/rest-area-on/<highway>/` | Rest stops on this highway | Footer CTA | Sponsorable inventory |
| mapsnearme listing search | Fuel and food near this plaza | Calculator result | Lead-gen path |

**Click path:** search "toll plaza on NH48" → plaza page → fee + penalty calculator → nearest fuel/rest listing (mapsnearme) or a rest-stop sponsorship slot.

## 8. Named outreach list

| Who | What they cover | Why this page | Angle |
|---|---|---|---|
| The Indian Express transport desk (Dheeraj Mishra) | Broke the "unidentified vehicles" story on 10 Nov and the penalty on 27 Nov | The only calculator that turns their story into a number | "Your 27 Nov story in one line: ₹750 instead of ₹125 at Choryasi" |
| The Hindu national desk | Ran the PTI penalty story 27 Nov | Same | Offer the table as a free-to-cite dataset |
| Team-BHP forum (Highways & Toll section) | India's largest car forum, toll threads run for years | Drivers asking "what if my plate is covered by a bike carrier" | Post the calculator in the MLFF thread, not a new thread |
| Rajmargyatra / FASTag user communities on X | Where e-notice complaints surface | Practical, immediate | Reply-level usefulness, not broadcast |
| r/india, r/CarsIndia, r/IndianRoads | Toll evasion threads | "Will I be fined 5x?" is the top comment shape | Answer with the intent test, link the calculator |
| IndiaTolls | Independent toll estimator with a Delhi–Jaipur NH48 guide | Complementary, not competing | Offer the fee table; they already flag stale mirrors |
| The Better India / Zee Zindagi-type explainers | Consumer explainer format | Rule-of-the-week slot | Provide the four-door table as a graphic |
| Teamlease / transport trade newsletters | Fleet operators who eat 6× per truck | B2B angle: 6× on a ₹1,050 truck crossing is ₹6,300 | Sponsored calculator embed |

## 9. AI visibility plan

- **The quotable statistic:** "₹750 instead of ₹125" — one plaza, one class, one crossing. Every AI answer about this rule needs exactly that.
- **Method paragraph:** the formula block in §3 of the page, with 5 / 1 / 2 / n weights spelled out. AI answers lift the method when it is a paragraph, not an image.
- **Table:** a real `<table>` with `<thead>`, so it is parseable, plus Dataset schema.
- **llms.txt:** add the page with a one-line description and the fee table URL.
- **Structure:** no JS-rendered-only content — the nine-plaza table and the FAQ are in the HTML source, the calculator degrades to the worked example.

## 10. Risks and guardrails

- Attribute the penalty and every revenue figure to MoRTH / PIB with the date.
- Never call a driver an evader. The ministry's own wording is "established intent".
- No plate-level, vehicle-level or personal data anywhere on the page.
- Flag fee conflicts rather than resolving them silently.
- Do not state the penalty as universal: the intent test is in the first paragraph and the first FAQ answer.

## 11. Promote

Port sections 2–6 into tollplazanearme's Astro layout as `/mlff-toll-penalty/`, keep the hazard-stripe tokens, add the reciprocal link from the nine plaza pages, add the JSON-LD, add the page to llms.txt and sitemap, strip `noindex` on the production copy only. Fee refresh: re-verify every April and after any mid-year revision notice.
