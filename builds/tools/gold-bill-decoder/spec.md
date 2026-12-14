# Build spec — Gold bill decoder

**Slug:** `gold-bill-decoder` · **Site:** skmtools (fallback surface: SKM-Studio tools page)
**Target path:** `/gold-bill-decoder/` · **Tier:** T4 structural with a T1 live hook
**Score:** 40/45 · **Verdict:** SHIP NOW · **Window:** no expiry; first two weeks matter for the December wedding-season hook
**Built:** 15 December 2026

## The one sentence

On 14 December 2026, seven Indian gold-rate boards published the same 24K rate between ₹12,683 and ₹13,005 a gram — and the calculator that turns whichever number you were quoted into the full bill, including what you lose the day you buy, does not exist anywhere in the portfolio.

## Why this page exists

- Google's India Year in Search 2026 (published 9 December 2026) puts **"Gold rate today" at #1 in the overall list** — the single highest-spike search of the year in India.
- The published rate is not the price. Making charge, wastage and GST sit between the board and the bill, and none of them is returned on resale.
- Every existing gold page in the market shows a rate. None shows the spread between publishers, and none prints the day-one loss.

## Page structure, section by section

1. **H1 + standfirst.** The spread claim in the first 40 words: seven boards, one day, ₹3,219 between the lowest and highest 24K quote per 10 g.
2. **Stamp line.** "Rates collected 14 December 2026, 08:00–23:00 IST · arithmetic only, no advice". Never imply live data.
3. **Section 1 — the spread table.** Publisher, what it quotes (city / national / time), 24K per 10 g, per gram. Seven rows. Closing note: ₹3,219 spread = 2.5% before you enter a shop.
4. **The callout — the quotable line.** "If a jeweller quotes you today's rate, ask which board." This is the sentence a personal-finance desk can lift.
5. **Section 2 — the calculator.** Six inputs, all editable, all with a visible default and a one-line hint. Output panel shows metal value, making charge, wastage, GST, total, effective cost per gram, resale value, day-one loss in rupees and percent.
6. **The worked example, printed in full.** ₹11,900/g × 10 g → ₹1,19,000 metal; 12% making ₹14,280; 0% wastage ₹0; subtotal ₹1,33,280; 3% GST ₹3,998.40; **total ₹1,37,278.40**; effective ₹13,727.84/g; 3% buyback → ₹1,15,430 back; **₹21,848.40 lost, 15.92% of the bill**.
7. **Section 3 — why the gap is that large.** Three-line table: making charge, wastage, GST — what each is and what it does to the bill. Then the resale paragraph.
8. **Section 4 — FAQ, five questions.** Not advice; why 22K ≠ 24K × 22÷24; is the making charge taxed; what a normal buyback discount is; are the rates live.
9. **Section 5 — sources with dates.** One table, one row per figure used on the page.
10. **Footer.** Arithmetic-only disclaimer, the collection date, the "rates differ between boards" line.

## The data table

| Column | Source | Date |
|---|---|---|
| 24K ₹12,801/g · 22K ₹11,900/g · Delhi 24K ₹1,23,480/10 g | ET Markets, Gold Rate Today in India | 14 Dec 2026 |
| 24K ₹1,29,520/10 g · 22K ₹1,18,740/10 g (New Delhi) | India Today | 14 Dec 2026 |
| Mumbai 24K ₹1,26,890 · Delhi 24K ₹1,26,830 · silver ₹1,52,480/kg | Mint | 14 Dec 2026 |
| 24K ₹1,29,120 national · ₹1,29,250 Delhi · silver ₹1,53,425/kg | GoldPricesIndia.com | 14 Dec 2026 |
| 24K ₹1,28,460 · 22K ₹1,17,750 · 18K ₹96,340 per 10 g, 08:00 | Bajaj Broking | 14 Dec 2026 |
| 24K ₹1,30,049 · 22K ₹1,19,723.50 per 10 g | Paytm gold rates | 14 Dec 2026 |
| "Gold rate today" = #1 overall Google search of 2026 | Google, India's Year in Search 2026 | 9 Dec 2026 |
| 30-day band: ₹1,21,300 low / ₹1,37,390 high per 10 g 24K | GoldPricesIndia.com | 14 Dec 2026 |

GST % and buyback % are **inputs with editable defaults, not published statistics**. The page says so in the field hint, in the FAQ, and in the footer. Do not convert them into claims.

## The formula (printed on the page)

```
metal      = rate_per_gram × weight
making     = metal × making_pct
wastage    = metal × wastage_pct
subtotal   = metal + making + wastage
gst        = subtotal × gst_pct
total      = subtotal + gst
effective  = total ÷ weight
resale     = metal × (1 − buyback_pct)
day1_loss  = total − resale
```

## Copy blocks

- **SEO title:** `Gold Bill Decoder | What a ₹11,900/g Rate Actually Costs You`
- **Meta description (154 chars):** `Seven Indian sites published seven different 24K gold rates on 14 Dec 2026. See the spread, then the full bill — making charge, GST, and the loss on day one.`
- **Headline:** The gold bill decoder
- **Subhead:** Seven boards, one day, ₹3,219 apart — and what the rate you were quoted actually costs.
- **Quotable line:** On a ₹1,37,278 bill for a 10 g 22K piece, ₹21,848 is gone the day you buy, at an unchanged gold price.
- **CTA:** Run your own invoice through it.

## Schema

`WebApplication` (free, INR 0, FinanceApplication) + `FAQPage` with the three sharpest questions. Both already in the prototype as a single `@graph`. Add `BreadcrumbList` on publish.

## Internal links

- → the gold-loan LTV calculator (same audience, different question: collateral, not purchase)
- → skmtools business-visibility audit (the paid enquiry page)
- → the EMI repricing clock (the other arithmetic-on-a-rate tool)
- ← from the Year in Search card once that ships

## AI visibility plan

- **The quotable statistic:** "₹3,219 per 10 g — the gap between the cheapest and dearest published 24K rate on 14 December 2026." One number, one date, one unit.
- **Method paragraph** above the table, stating collection window and that the boards differ by city and time of day. Models quote pages that explain their own method.
- **The table** is the extractable unit: publisher × quote type × per-10 g × per gram.
- **Schema:** FAQPage gives an answer-shaped block for the three questions that get asked verbatim.
- **`llms.txt`:** add skmtools to it listing `/gold-bill-decoder/` with a one-line description. Structure is already clean — static HTML, no client-side rendering for the content sections.

## Outreach list

| Who | Why they would care |
|---|---|
| Mint / ET Markets personal-finance desks | They publish the rate every morning; the spread between their own number and a rival's is a story they cannot write themselves. |
| BusinessLine gold-rate page editors | Same, and they carry a historical table already. |
| r/IndiaInvestments, r/personalfinanceindia | Recurring "why did I lose money on gold jewellery" threads; the answer is the making charge, and the page prints it. |
| Consumer-protection voices on X covering jewellery billing | A receipt-shaped calculator is a shareable reply. |
| Small jewellery retailers' associations | They can use it as a transparency widget — a link, not a citation. |

## Distribution

- On-site page at `/gold-bill-decoder/`.
- One YouTube short: "the ₹21,848 you lose the day you buy gold" — screen-record the calculator with a real bill.
- A Reddit answer, not a post: reply to live threads with the arithmetic, link only where the thread is about billing.
- Newsletter mention in the next issue.
- Directory: skmtools tools index, and the Demo hub's `/builds/tools/`.

## Follow-ups that keep it alive

1. **Rate-spread tracker** — add one row per week to the spread table. Turns a one-off page into a series with a date spine.
2. **Annual refresh** each December with the new Year in Search number.
3. **City pages** — "gold rate in [city] making charges" once the national page ranks, because city × purity is the long tail.

## Risk line

Arithmetic only. No forecast, no recommendation, no purity advice. Every published figure carries a source and a date. GST and buyback defaults are labelled as editable inputs, never as market rates. Rates are a fixed snapshot and the page says so in three places. No named jeweller is accused of anything; the spread between publishers is stated as a fact about publishing times and cities, not as overcharging.
