# Build spec — Elder care: the 1-in-560,000 gap calculator

**Build:** `builds/tools/elder-care-geriatrician-gap/` · **Type:** tools (a calculator that prints its own arithmetic)
**Concept (Notion):** Elder care near me — the 1-in-560,000 board · **Score:** 38/45 · **Verdict:** SHIP NOW
**Tier:** T0 · **Window:** 365 days · **Built:** 13 Dec 2026 · **Publish by:** 20 Dec 2026 · **Hard stop:** 30 Jun 2027 (the card's own revisit date)
**Source trend:** https://economictimes.indiatimes.com/news/india/india-faces-shortage-of-geriatricians-as-elderly-population-surges-to-340-million-by-2050/articleshow/136688962.cms — The Economic Times, 12 Dec 2026 (Lijee Philip)
**Target site:** NEW NICHE (an elder-care directory) — first promotion to `skmtools` as a free calculator, because it exists today and the directory does not.

---

## 1. What the page is for

A family looking for a care home for a parent, and a journalist writing about India's ageing population, arrive with the same question: **how short is the country, really?** Nobody publishes a page where you can change the assumption and watch the answer move. Every article prints "1 per 560,000" as a fixed fact. It is not fixed — it is 112 million divided by a count nobody agrees on.

The page's job: make the arithmetic visible, then hand the reader to the directory that answers "which home, at what price, near me".

**The quotable line** (one sentence a journalist can lift):

> India has one geriatrician for every 560,000 people aged 65 and over; at the international benchmark of one per 8,000 it needs about 14,000, and at 50–75 trained a year the gap takes 184 to 276 years to close.

---

## 2. Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 1 | Header | Kicker, H1 (the ratio as a sentence), standfirst with the four headline numbers, source line naming ET, 12 Dec 2026 and both quoted specialists | Answers the query in the first 60 words; names the source before the reader has to ask |
| 2 | Stat strip | Four tiles: 560,000 per specialist · 14,000 needed · 13,800 short · 221 years to close | The whole story above the fold, in numbers rather than prose |
| 3 | The calculator | Six inputs (65+ population, practising specialists, benchmark, trained a year, retirement %, projected 65+ at target year); six outputs; a printed ten-step working block; four preset buttons | The reason the page exists; the working block is what makes it citable |
| 4 | Benchmarks table | 1 per 8,000 (ET), 1 per 6,000 (IAG), 1 per 700 (AGS) — each with its source, the requirement it implies and the years it implies | Proves the shortfall is a fact about the benchmark, not about India |
| 5 | Sensitivity table | Three benchmarks × three training rates (50 / 62.5 / 75 a year) | Lets a reader see how brittle the headline is without touching an input |
| 6 | The counts disagree | Four published counts, four sources, and the definition gap between them | Brand-safety and accuracy in one table: it stops the page asserting a single false-precise number |
| 7 | Limits | Five caveats: no care recommendation; 200 is an upper bound; 340 m is the 60+ cohort; distribution invisible; retirements are a guess | The honest-scope block; also the block an editor checks before linking |
| 8 | FAQ | Five questions, `<details>` elements, mirrored in FAQPage schema | Long-tail capture and AI-answer eligibility |
| 9 | Sources | Four dated sources with full URLs and the exact figures taken from each | Linkable, checkable, and it is the evidence a journalist needs |
| 10 | Money block (to add on promotion) | "Looking for a home, not a ratio?" → city directory + enquiry form | The only commercial element on the page; placed after the payoff, never before |

**Placement rule:** no commercial block above section 8. The reader came for the arithmetic; a lead form in the first screen kills the citation.

---

## 3. The data table (columns and sources)

| Column | Value used in the build | Source | Date |
|---|---|---|---|
| Population aged 65+ | 112,000,000 | ET, quoting Prasun Chatterjee (president, Indian Academy of Geriatrics) | 12 Dec 2026 |
| Practising MD geriatricians | 200 (page says "fewer than 200", so 200 is the upper bound) | ET, same | 12 Dec 2026 |
| Resulting ratio | 560,000 per specialist | ET's own arithmetic, reproduced | 12 Dec 2026 |
| Workforce benchmark | 1 per 8,000 | ET, "international workforce planning benchmark" | 12 Dec 2026 |
| Requirement at that benchmark | ~14,000 | ET | 12 Dec 2026 |
| Training output | 50–75 a year, across ~25 colleges | ET, quoting Prem Narasimhan (Apollo Hospitals, Gurugram) | 12 Dec 2026 |
| 60+ projection | ~340,000,000 by 2050 | ET | 12 Dec 2026 |
| Alternative count | fewer than 500 practising; IAG benchmark 1 per 6,000 → 27,000+ | Hindustan Times, Barkha Deva | 21 Aug 2026 |
| Alternative count | 300–350 practising; 31 MD seats across nine colleges in 2024; AGS 1 per 700 → 59,000+ by 2050 | Express Healthcare, Dr Namita Mittal | 1 Jul 2025 |
| Alternative count | fewer than 500 graduates a year receive structured geriatric training; 1 per 6,000 → 28,000+ | Journal of the Indian Academy of Geriatrics | 2025 |
| Price of a care home | ₹25,000 a month regarded as a luxury; 5–10% can afford premium senior living | BusinessLine (as recorded on the Notion card) | 8 Dec 2026 |
| State assistance vs cost | ₹3,000 a month assistance against ₹5,000–7,000 of expenses | BusinessLine (as recorded on the card) | 8 Dec 2026 |

**Not in the build, and why:** no facility list, no city counts, no prices per home. OSM `social_facility` extracts and state welfare registries are the Data Collector's job (see §9). The calculator ships without them because it needs none of them.

---

## 4. Copy blocks

**H1:** One geriatrician for every 560,000 people over 65

**Standfirst (58 words):** India has fewer than 200 post-graduate geriatricians for an estimated 112 million people aged 65 and above. At the international workforce benchmark of one specialist per 8,000 older people, the country needs about 14,000. About 25 colleges produce 50 to 75 a year.

**Sub-head, section 1:** Enter the population you care about.

**Sub-head, section 2:** Three published ratios, three different countries.

**Sub-head, section 3:** What happens if the training rate moves.

**Sub-head, section 4:** Which number is a page quoting?

**Quotable line:** see §1.

**Primary CTA (on promotion):** Find a care home near you — city, price band, registration status.
**Secondary CTA:** Read the method — every input, every source, every caveat.

**Tone rules for the writer:** no "crisis", no "timebomb", no "silver tsunami". The numbers are startling without adjectives. No claim about the quality of any provider. Never print a single geriatrician count without naming which count it is.

---

## 5. SEO

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`Geriatrician Shortage in India | The Ratio, the Shortfall and the Years to Close` (72 chars)

**Meta description (154 chars):**
`Fewer than 200 geriatricians for 112 million people over 65. Enter your own population, benchmark and training rate — the page prints every step of the sum.`

**H1:** as above. **Slug on the target site:** `/geriatrician-shortage-india/`

**Keyword set for this page (the tool's own demand, not the directory's):**

| Phrase | Intent | Demand evidence |
|---|---|---|
| geriatrician shortage india | informational, the entry point | No measured volume obtained. Not in the portfolio's Search Console window (1 Nov – 2 Dec 2026). Treated as a create-demand page. |
| how many geriatricians in india | informational, high citation value | No measured volume. |
| geriatrician ratio india / doctor patient ratio elderly india | informational | No measured volume. |
| geriatrician near me | commercial, the money phrase | No measured volume; the near-me template's own pattern is the only evidence (toiletsnearme: 33,294 impressions, 31 Oct – 27 Nov 2026 audit, 30 Nov 2026) |
| old age home near me / old age home charges per month | commercial, highest ticket | No measured volume obtained |
| assisted living india cost / home nursing service near me | commercial | No measured volume obtained |

**Honesty note:** none of these has a measured volume from a named source. The card said so on 12 Dec 2026 and it is still true. Do not invent a figure; get one from Search Console once the page is live, or from a named keyword tool with its date.

**Schema (JSON-LD, one graph):**

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://example.org/geriatrician-shortage-india/#app",
      "name": "Elder-care gap calculator",
      "applicationCategory": "HealthApplication",
      "operatingSystem": "Any",
      "isAccessibleForFree": true,
      "description": "Calculates the ratio of people aged 65 and over to practising geriatricians, the shortfall against a chosen workforce benchmark, and the years needed to close it at a given training rate.",
      "featureList": "Ratio, requirement at benchmark, shortfall, net annual additions, years to close, target-year scenario",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" }
    },
    {
      "@type": "FAQPage",
      "@id": "https://example.org/geriatrician-shortage-india/#faq",
      "mainEntity": [
        { "@type": "Question", "name": "How many geriatricians does India actually have?", "acceptedAnswer": { "@type": "Answer", "text": "Published counts range from under 200 MD geriatricians (Economic Times, 12 December 2026) to 300-350 practising specialists (Express Healthcare, 1 July 2025) and fewer than 500 (Hindustan Times, 21 August 2026). The gap is a definition gap, and any page quoting one number should say which." } },
        { "@type": "Question", "name": "What is the 1-per-8,000 benchmark?", "acceptedAnswer": { "@type": "Answer", "text": "An international workforce-planning ratio of one geriatrician per 8,000 people aged 65 and over, applied to India by the Economic Times on 12 December 2026 to give a requirement of about 14,000 specialists." } },
        { "@type": "Question", "name": "How long would it take to close the gap?", "acceptedAnswer": { "@type": "Answer", "text": "At 50 to 75 new specialists a year with no retirements, closing a 13,800 gap takes 184 to 276 years: 221 years at the 62.5 midpoint. Closing it by 2050 would need about 575 a year." } }
      ]
    },
    {
      "@type": "Dataset",
      "@id": "https://example.org/geriatrician-shortage-india/#data",
      "name": "India geriatric workforce counts, 2025-2026",
      "description": "Published counts of practising geriatricians in India with their definitions, benchmarks and sources.",
      "isAccessibleForFree": true,
      "creator": { "@type": "Organization", "name": "SKM Studio" },
      "temporalCoverage": "2025/2026",
      "citation": [
        "https://economictimes.indiatimes.com/news/india/india-faces-shortage-of-geriatricians-as-elderly-population-surges-to-340-million-by-2050/articleshow/136688962.cms",
        "https://www.hindustantimes.com/opinion/all-of-us-should-have-the-right-to-age-with-dignity-101787242797756.html",
        "https://www.expresshealthcare.in/news/1-in-5-indians-will-be-over-60-by-2050-do-we-have-enough-doctors-specialised-in-geriatric-care/449656/"
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://example.org/" },
        { "@type": "ListItem", "position": 2, "name": "Elder care", "item": "https://example.org/elder-care/" },
        { "@type": "ListItem", "position": 3, "name": "Geriatrician shortage" }
      ]
    }
  ]
}
```

Replace `example.org` with the live host on promotion. Keep the `Dataset` block: it is what makes the counts table quotable by an AI answer or a data journalist.

---

## 6. AI-visibility plan

- **The one quotable statistic:** 13,800 short, and 221 years to close at 62.5 a year. Both are arithmetic, not opinion, so a model can repeat them safely.
- **The method paragraph:** section 1 plus the ten-step working block. It is the text an AI answer will lift, so it must be readable without the widget.
- **The table:** the four-count conflict table is the differentiator. Every other page prints one number; this one prints the disagreement.
- **Structure:** all numbers exist in the HTML as text, not only as JS output, so a crawler that does not run scripts still sees the headline figures. Check on promotion.
- **No `llms.txt` needed** for one page; if the elder-care directory ships, add one at its root.

---

## 7. Internal links (on promotion)

| Link | Anchor | Why |
|---|---|---|
| `skmtools` tools index | Free calculators | The hub the tool lives in |
| `skmtools` AI-visibility audit | Is your business cited by AI search? | Same audience, same "get a number, not an essay" promise |
| `mapsnearme` category pages | Care services directory | The listing side of the same lead |
| `hospitalsnearme` | Hospitals near me | The adjacent facility query a family actually types |
| `bharatlive` | India data wall | Where the population figures sit next to the workforce figures |
| Elder-care directory (to build) | Old age homes near me | The money page this tool feeds |

---

## 8. Named outreach list

| Who | What they publish | Why they would care | The ask |
|---|---|---|---|
| The Economic Times (Lijee Philip) | The 12 Dec 2026 story this build extends | The tool turns their one-off number into a repeatable figure; a link costs them nothing and strengthens the piece | "We built the calculator behind your 560,000 figure — change the count and the years move" |
| Hindustan Times opinion (Barkha Deva) | The 1-per-6,000 IAG benchmark, 21 Aug 2026 | Their stricter benchmark is a row in our table; it is the only page that shows all three side by side | Send the benchmark table |
| Express Healthcare (Dr Namita Mittal) | The 1-per-700 AGS benchmark, 1 Jul 2025 | Same reason, opposite direction: our table shows their number implies 160,000 specialists | Send the AGS row |
| Journal of the Indian Academy of Geriatrics | Workforce commentary, 2025 | Academic readers need a citable, dated count table | Offer the Dataset schema block as a citable source |
| Indian Academy of Geriatrics | Professional body, the source of the 1-per-6,000 benchmark | Their benchmark is now visible against two others | Ask for their current practising count; offer to publish it with their attribution |
| How India Lives (howindialives.com) | Data journalism on Indian public data | A ratio that moves with an assumption is exactly their format | Pitch as a data note |
| Data For India (dataforindia.com) | Long-form data explainers | Same | Pitch as a data note |
| The India Forum | Policy essays on ageing and care | The 575-a-year figure is a policy argument in one number | Pitch as a chart for an ageing piece |
| HelpAge India | NGO publishing elder statistics and State of Elderly reports | Their reports need a workforce denominator | Offer the calculator as an embeddable widget |
| Agewell Foundation | NGO research on older persons | Same | Same |
| r/india and r/AskIndia | Community discussion | The 221-years figure travels as a screenshot; only if the subreddit's self-promotion rules allow, otherwise post the number and let others link | Post the figure, not the link, where rules forbid |
| r/IndianMedSchool / r/doctors? | Medical-student communities | The 50–75-a-year training number is their own pipeline | Share the sensitivity table |

---

## 9. Handoff — what is still missing

| Job | Owner | What exactly |
|---|---|---|
| Missing numbers | **Data Collector** | (a) A current practising-geriatrician count from the Indian Academy of Geriatrics or NMC, with a date, to replace "fewer than 200". (b) District-level 65+ population from Census 2011 projections or NFHS-5. (c) OSM `social_facility=group_home` / `nursing_home` extracts per city, plus state Social Welfare Department registries, for the directory layer. (d) A retirement rate for the specialty, or a stated assumption. |
| Visual | **Design** | Turn the four-count table into a small chart and give the calculator a mobile-first single-column state; the design is frozen at `designs/layouts/elder-care-geriatrician-gap/` |
| Publishing | **Dev** | Promote to `skmtools` at `/geriatrician-shortage-india/`, swap the staging `noindex` for the site policy, inject the JSON-LD graph, add to the tools index and sitemap, and wire the enquiry form. Then rebuild for the elder-care directory when the domain decision is made. |

---

## 10. Promotion note

The hub file is a specification, not the production artefact. Rebuild in `skmtools`'s own stack, keep the printed working block (it is the citation hook), keep the four-count table, and do not add a lead form above section 8.
