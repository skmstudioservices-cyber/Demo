# Build spec — Wedding tailoring deadline calculator

**Slug:** `wedding-tailoring-deadline` · **Type:** tools · **Site:** tailorshopnearme · **Tier:** T2 · **Score:** 40/45 · **Verdict:** SHIP NOW
**Built:** 2026-11-30 · **Publish by:** 2026-12-02 · **Hard stop:** 2026-12-12 (last vivah muhurat of 2026)
**Source trend:** CAIT wedding-economy release, 24 Nov 2026 — https://cait.in/%E2%82%B97-5-lakh-crore-wedding-economy-india-gears-up-for-its-biggest-wedding-business-boom-52-lakh-weddings-in-25-days-indias-consumption-engine-set-for-an-unprecedented-surge/
**Notion card:** https://app.notion.com/p/424d732a925f81afb139d45ebeed27fd

---

## 1. The one sentence

India is holding about 52 lakh weddings between 21 November and 15 December 2026, the last vivah muhurat of the year is 12 December, and this page answers the only question a family asks in the fortnight before one: *is there still time to get this stitched, and who near me can do it?*

## 2. Page structure, section by section

| # | Section | Job | Contains |
|---|---|---|---|
| 1 | Masthead | Trend first, product second | Kicker (site · staging), H1, lede with 52 lakh weddings / 7.5 lakh crore / 12 December / 15 January 2027, stamp row (built date, no login, works offline, 7 muhurats) |
| 2 | Hero verdict | Answer before the fold | Today's date, plus one computed sentence: which outfit tiers still fit 12 December and which are already shut |
| 3 | Calculator | The tool | Inputs: wedding date (default 12 Dec 2026), outfit tier, fittings (1–6), courier toggle. Outputs: last hand-over date, lead time broken into parts, slack, muhurat check, fallback route, and the arithmetic printed in full |
| 4 | Seven-date grid | The linkable table | Rows = the seven December muhurats with nakshatra and window; columns = six outfit tiers; each cell = hand-over date + green/red dot + days of slack. 12 December row outlined |
| 5 | Next season | Second wave of intent | Same six tiers against 15 January 2027, the first date after Kharmas. Shows the semi-stitched lehenga booking window closing on 1 December |
| 6 | The formula | Trust + AI quotability | The three-line formula, the parameter table (stitch_days, fittings, buffer, lead at default), the weights, the verdict bands |
| 7 | Sources | Every number dated | Ten sourced rows, each with publisher and date, including the caveats on CAIT projections and on regional panchang disagreement |
| 8 | FAQ | Long tail + FAQ schema | Six questions written the way they are typed in the fortnight |
| 9 | Confirm box | Risk line | Confirm the date with your family purohit; confirm the delivery date with the shop; no promise of capacity |
| 10 | Footer | Provenance | Staging note, link to tailorshopnearme, build date |

## 3. Data table

Columns held in the page as the `TIERS` object and in the muhurat array.

| Column | Values | Source | Date |
|---|---|---|---|
| `stitch_days` — alteration | 2 | Boutique fixes in a day or two; Bangalore stitching guide | 27 Oct 2026 |
| `stitch_days` — express plain blouse | 3 | 72-hour doorstep service, ₹199 surcharge | 27 Oct 2026 |
| `stitch_days` — plain blouse / suit | 12 | 10–12 days dispatch + 2–3 days delivery at a doorstep service | 27 Oct 2026 |
| `stitch_days` — aari / maggam blouse | 21 | 2–4 weeks of handwork; book 4–6 weeks ahead in a wedding | Saroj Jain 8 Oct 2026; Akira 10 Apr 2026 |
| `stitch_days` — semi-stitched lehenga | 30 | 3–6 weeks including fittings; 8–10 weeks in a busy season | Varnavi, 21 Oct 2026 |
| `stitch_days` — heavy bridal lehenga | 45 | 6–8 weeks ideal, 8–12 weeks for custom embroidery | Dune Aura 8 Jul 2026; Saroj Jain 11 Aug 2026 |
| `fittings` default | 1 / 1 / 2 / 2 / 3 / 4 | Bridal outfit needs 3–4 fittings; blouse needs one trial | Saroj Jain 11 Aug 2026; mytribe 27 Oct 2026 |
| `buffer` | 2 days (alteration, express), 5 days (made to order) | Final fitting 7–10 days before; collect 5–7 days before | Varnavi 21 Oct 2026; Saroj Jain 11 Aug 2026 |
| Fitting gap | 5 days | First trial 8–10 weeks, blouse fitting 5–6 weeks, drape 2–3 weeks — gaps of 2–3 weeks at the bridal end, 5 days at the local-tailor end (conservative) | Saroj Jain 11 Aug 2026 |
| Courier | +5 days | Transit plus inspection before the tailor starts | derived, stated on page |
| Muhurat dates | 2, 3, 4, 5, 6, 11, 12 Dec 2026, with nakshatra and window | Drik Panchang list for New Delhi, four independent reproductions | KismatAstro 5 Nov 2026; SanatanBodh 20 Oct 2026; MyKundli; Gulabi Card 24 Nov 2026 |
| Kharmas | 16 Dec 2026 – 14 Jan 2027; next date 15 Jan 2027 | Dhanu Sankranti to Makar Sankranti | Jagran 10 Nov 2026; MyKundli; SanatanBodh |
| Season size | 52 lakh weddings, ₹7.50 lakh crore, 21 Nov – 15 Dec 2026; Delhi-NCR 5 lakh weddings and ₹2.5 lakh crore; apparel ₹90,000 crore | CAIT report (projection, not audited) | 24 Nov 2026 |

## 4. The formula

```
lead_days = stitch_days + 5 × (fittings − 1) + buffer
hand_over = wedding_date − lead_days
slack     = hand_over − today
```

Weights: `stitch_days` carries the model (2–45 days). Each fitting past the first adds a flat 5 days. `buffer` is 2 or 5 days. Courier adds 5. Verdict bands: slack ≥ 7 comfortable · 1–6 tight · 0 today is the last day · < 0 missed.

Worked sample (as printed by the prototype): plain blouse, 2 fittings, wedding 12 Dec 2026.
`lead = 12 + 5×(2−1) + 5 = 22 days` → `hand_over = 12 Dec − 22 = 20 Nov 2026` → `slack = 20 Nov − 30 Nov = −10` → **Missed by 10 days**. Fallback computed on the same page: alteration only, hand over by 8 Dec.

## 5. Copy blocks

- **H1:** Seven wedding dates are left. *Is there still time to get it stitched?*
- **Subhead:** India is holding about 52 lakh weddings between 21 November and 15 December 2026. The last vivah muhurat of the year is 12 December; the next is 15 January 2027. This calculator takes your date and your outfit and returns the last day the cloth can reach a tailor.
- **The quotable line (for a journalist, one sentence):** Of the seven December wedding dates left in 2026, only alterations and a 3-day express blouse can still be made from today — every made-to-order tier on our lead-time model closed in November.
- **CTA primary:** Enter your wedding date and see the last day to hand over the cloth.
- **CTA money:** Find a tailor near you who takes alteration work this week → `/delhi/tailors` (city page).
- **Risk line, printed on page:** Confirm the date with your family purohit; confirm the delivery date with the shop and get it on a slip. This page does not promise that any tailor has capacity.

## 6. SEO

- **SEO title:** `Wedding Tailoring Deadline Calculator | Will Your Outfit Make 12 December?`
  (formula: Target Keyword `wedding tailoring deadline calculator` | searcher's outcome.)
- **Meta description:** `Seven wedding dates are left in 2026. Enter your date and outfit: this calculator returns the last day the cloth can reach the tailor, and which dates still work.` (158 chars)
- **H1/H2 plan:** one H1 as above; H2s carry the query variants — "Which of the seven dates each outfit can still make", "The 2027 season opener: 15 January", "How every date on this page is computed".
- **Compact keywords this page targets (no volume figure available — none is printed on the page):** tailor near me for wedding lehenga · urgent blouse stitching near me · alteration tailor near me open now · lehenga stitching near me price · wedding dress alteration near me · darzi near me for wedding. Demand evidence is the CAIT season count and the compression of seven dates into eleven days, not a keyword tool number.

## 7. Schema markup (JSON-LD, paste in `<head>`)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "Wedding tailoring deadline calculator",
      "url": "https://tailorshopnearme.pages.dev/wedding-tailoring-deadline/",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "browserRequirements": "JavaScript",
      "isAccessibleForFree": true,
      "datePublished": "2026-11-30",
      "dateModified": "2026-11-30",
      "description": "Returns the last day fabric can reach a tailor for a given wedding date and outfit, and shows which of the seven December 2026 vivah muhurats still work.",
      "about": { "@type": "Thing", "name": "Wedding tailoring lead times, India, December 2026" },
      "citation": [
        "https://cait.in/ (24 November 2026)",
        "https://kismatastro.com/blog/december-2026-vivah-muhurat (updated 5 November 2026)"
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Is 12 December 2026 really the last wedding date of the year?",
          "acceptedAnswer": { "@type": "Answer", "text": "On the Drik Panchang list for New Delhi, yes. Kharmas runs from 16 December 2026 to 14 January 2027 and the next vivah muhurat is 15 January 2027." } },
        { "@type": "Question", "name": "Can a lehenga still be stitched for a 12 December wedding?",
          "acceptedAnswer": { "@type": "Answer", "text": "Not from scratch. A heavy bridal lehenga needs about 65 days on this model and a semi-stitched one about 45. Alteration of a ready-made outfit is a 4-day job." } },
        { "@type": "Question", "name": "How many fittings does a bridal outfit need?",
          "acceptedAnswer": { "@type": "Answer", "text": "Three to four: first trial, blouse fitting, final drape check, and pick-up." } }
      ]
    }
  ]
}
```

Do not ship the staging `noindex` meta or the staging footer once promoted.

## 8. Internal links and the money page

| Link | Where | Why |
|---|---|---|
| `/delhi/tailors` | Under the result card, "Find a tailor who takes alteration work this week" | Primary money page — city tailor listing |
| `/lucknow/tailors`, `/mumbai/tailors`, `/bengaluru/tailors` | Same slot, city-switched | Same |
| `/` (tailorshopnearme home) | Footer | Site hub |
| mapsnearme listing upsell | Sold to the shops behind the city pages | Featured listing in the peak fortnight; lead-gen per enquiry as the second route |

Click path: calculator result → "find a tailor near me" → city tailor page → shop card with call/WhatsApp → enquiry (lead-gen) or featured-listing upsell.

## 9. Named outreach list

| Who | What they would care about | The ask |
|---|---|---|
| The Wedding Company (blog) | Publishes muhurat calendars every month; has no calculator | Link to the calculator from its December muhurat post |
| WedMeGood editorial | Wedding-planning checklists, tailoring timelines | Include the calculator in its "when to book your lehenga" piece |
| ShaadiWish | Same audience, shopping and vendor pages | Vendor-page link, exchange for a data credit |
| LBB Delhi / Mumbai / Bengaluru | City shopping guides with tailor round-ups | City-page link |
| The Better India | Features tailoring and craft businesses | Story angle: the fortnight when a tailor's order book closes |
| CAIT press desk | Published the 52 lakh / ₹7.5 lakh crore numbers | Tell them the page credits the release; ask for a mention in the next season note |
| SanatanBodh and KismatAstro | Both publish the December date list and are credited | Reciprocal link: "deadline calculator" in their muhurat pages |
| r/IndianWeddings, r/delhi, r/bangalore | Planning threads in the fortnight | Answer-only participation; link when the thread asks about timelines |

## 10. Promote

Move `index.html` into tailorshopnearme at `/wedding-tailoring-deadline/`, drop the `noindex` meta, add the JSON-LD above, create the four city tailor pages, then refresh on 15 January 2027 as "the season reopens: book by 1 December for a January lehenga" — that refresh is the same file with a new date.
