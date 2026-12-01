# Build spec — Public Toilet Gap Index (toiletsnearme)

**Concept:** Public Toilet Gap Index — one functional toilet for every 63,636 people
**Site:** toiletsnearme · **Tier:** T0 · **Score:** 37/45 · **Verdict:** SHIP NOW
**Due live:** 4 December 2026 · **Hard stop:** 14 December 2026
**Source trend:** https://timesofindia.indiatimes.com/city/nagpur/35-lakh-people-just-55-functional-public-toilets-nagpurs-sanitation-infrastructure-woefully-inadequate/articleshow/136275346.cms

---

## 1. The pitch a journalist can quote

Nagpur's municipal corporation told an RTI applicant it runs 55 functional pay-and-use toilet complexes for a city of 35 lakh people — one complex for every 63,636 residents — and that only 36% of the seats are for women. This page turns every published answer like it into one comparable index, and lets a reader run the same arithmetic on their own city.

## 2. Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 1 | Hero | The 63,636 figure as the H1, one-paragraph lede, a source line naming RTI + TOI date | The number is the link. A journalist quotes the H1, not the intro. |
| 2 | Stat strip | Four figures: 63,636 per complex; 36.1% women's seats; 55 of 58 running; 4,751 ULBs in Swachh Survekshan | Gives a screenshot-ready summary above the fold on mobile |
| 3 | The index | City table: population, functional complexes, seats, women's seats, people per complex, women's share, source + date | The linkable table |
| 4 | Calculator | Five inputs, five outputs, three city presets | Turns a table into a tool people share |
| 5 | Method | Five numbered steps, the formula, one worked example | The paragraph AI answers quote |
| 6 | Sources | Every figure with its publication and date | The credibility block |
| 7 | Footer | "Arithmetic page, not an accusation" | Brand-safety line, visible |

## 3. The data table

Columns: `City | State | Population (incl. floating where stated) | Functional complexes | Total seats | Women's seats | People per functional complex | Women's share % | Source | Date`

Rows now live: Nagpur, Mumbai, Bengaluru. Rows to add, in this order, as RTI replies arrive: Delhi (MCD), Chennai (GCC), Hyderabad (GHMC), Kolkata (KMC), Pune (PMC), Lucknow (LMC), Indore (IMC), Surat (SMC), Jaipur (JMC), Bhopal (BMC), Patna (PMC), Ahmedabad (AMC).

Every row needs a source and a date. A city with no published count is left out, not estimated.

## 4. Copy blocks

**SEO title (≤60 chars):** `Public Toilet Near Me | How Many Your City Actually Has`

**Meta description (≤155 chars):** `Nagpur has one functional public toilet complex for every 63,636 people. Check your city's published count, its women's seat share, and the gap to the norm.`

**Headline:** One functional public toilet for every 63,636 people

**Subhead:** Nagpur's RTI reply, and every other city that has published a count, in one comparable table — plus a calculator that runs the same arithmetic on your city.

**The quotable line:** "Nagpur has one functional public toilet complex for every 63,636 people, and 36% of the seats are reserved for women."

**Call to action (primary):** Run your city through the calculator
**Call to action (secondary):** Download the RTI template — the exact wording that produced the Nagpur reply

## 5. Schema

- `Dataset` with `name`, `description`, `creator`, `datePublished`, `spatialCoverage` (India), `license`.
- `Table` inside the page for the index.
- `FAQPage` for the four questions in the draft.
- `WebApplication` for the calculator, `applicationCategory: UtilitiesApplication`, `offers.price: 0`.
- No `HowTo` — the method is prose, not steps a user performs.

## 6. Internal links

- Every city row links to `toiletsnearme/<city>/` — the existing city page is the money page.
- The calculator result card links to `toiletsnearme/<city>/` for the three preset cities.
- A cross-link to `restareanearme` under "on a highway, the next facility is a rest area" — that is the one place the two sites genuinely overlap.
- Link out to `airqualitynearme` nowhere. Different question, no shared intent.

## 7. Outreach list

| Who | Why they would care | Ask |
|---|---|---|
| The Times of India Nagpur bureau | They broke the RTI; the index is the national version of their story | Credit and a link |
| Citizen Matters (Bengaluru, Mumbai, Chennai editions) | Civic-data desk that publishes exactly this shape | A city-column pitch |
| Janaagraha | Published the Bengaluru toilet-quality work this page builds on | Data partnership, not a link |
| The Quint / Scroll civic desks | National frame on a municipal dataset | One-sentence pitch with the 63,636 number |
| r/india, r/india_speaks, r/bangalore, r/mumbai | RTI threads travel | Post the table, answer questions, do not drop links |
| Praja Foundation | Their Mumbai toilet report is already in the public argument | Compare methods |
| Sanitation workers' unions and NGOs | The seat split is their issue | Offer the dataset free |

## 8. Money layer

- **Money page:** `toiletsnearme/<city>/`, display plus local lead capture. Click path: index → city row → nearest-working-toilet block → map pin → ad slot.
- **Gating:** the table and calculator are free. The RTI template is email-gated — it is the only gate on the page.
- **Sponsor:** a sanitaryware or portable-toilet brand is the natural fit and would damage trust least if placed beside the calculator, not inside it.
- **Two adjacent businesses:** a paid "facility audit" for a municipal contractor; a per-city data licence to a civic-tech or CSR buyer.
- **Follow-ups:** refresh on the next Swachh Survekshan (expected Nov 2027); a quarterly "new RTI replies" post; a 2027 state-of-the-index page.

## 9. Build effort

8 hours. 3h data table and city rows, 2h calculator, 2h method and sources, 1h schema and internal links.
