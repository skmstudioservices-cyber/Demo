# Build spec — India–EU FTA landed-cost calculator

**Concept:** What the India–EU free trade agreement is worth on one shipment
**Site served:** NEW NICHE — Indian exporter tools. Sibling of `builds/tools/us-tariff-landed-cost`, which scored 40/45 SHIP NOW.
**Archetype:** Calculator (archetype 1) feeding a purchase-intent landing page (archetype 10)
**Trend:** India and the EU sign the FTA in Brussels on 16–17 December 2026 (The Hindu Morning Digest, 8 December 2026) — T2 Upcoming
**Window:** 9 days to signing, then 4–6 weeks of "what does it mean for my shipment" traffic
**Score:** 36/45

## The forced-connection sentence

This works because the owner already owns the arithmetic for a tariff landed-cost calculator (the US version shipped at 40/45), so the EU edition is a rate-input swap with a dated news hook attached.

## Page structure, section by section

1. **Form bar** — "SKM Lab · Export tools" left, a rotated stamp "Signing 16–17 Dec 2026" right. The stamp is the newsjacking signal: it dates the page without a blog post.
2. **Headline** — `What the India–EU free trade agreement is worth on one shipment`. Searcher's words, no brand in the first screen.
3. **Subhead** — states the one honest caveat in the first two lines: signature is not entry into force, and no preference applies until it is. This is the line that earns the trust and the citation.
4. **Status strip, three cells** — Signing 16–17 Dec 2026 / Duty preference starts: not yet dated / Engine: same as the US tariff calculator.
5. **Inputs panel** — FOB value (₹), freight (₹), insurance (₹), EU duty rate today (MFN, %), destination import VAT (%), and one checkbox: assume the FTA duty reaches 0%.
6. **Results panel** — six rows: CIF, duty, import VAT, landed cost today, landed cost under the FTA, markup over CIF.
7. **Hero figure** — the duty preference in rupees, with the split between the duty saved and the VAT that falls because the base is smaller, plus the FOB headroom that would let the exporter capture the saving instead of passing it on.
8. **Comparison table** — the same shipment under both treatments, line by line.
9. **Method paragraph** — three lines, the formula, above the fold of the second column.
10. **Indicative MFN duty table** — ten product families, clearly labelled indicative, pointing to TARIC.
11. **FAQ block** — four questions: is it zero on everything (no, staging and carve-outs), do I need a certificate of origin (yes), who gets the saving (whoever negotiated it), is import VAT a real cost (only if unrecoverable).
12. **Footer** — sources with dates, and a plain statement that the page does no classification and gives no customs advice.

## The data table

| Column | Source |
|---|---|
| FOB value, freight, insurance | The user's own invoice |
| EU MFN duty rate | EU TARIC, by HS code — the user supplies it |
| Import VAT rate | Standard rate in force per member state (19% DE, 20% FR, 21% NL/ES/BE, 22% IT, 23% PL/IE, 25% SE/DK) |
| Indicative product-family duty bands | TARIC chapter ranges, labelled indicative |
| Signing date | The Hindu Morning Digest, 8 December 2026 |
| Horizon Europe 2027 accession (€93.5bn) | Same source, same date |

## Copy blocks

- **Headline:** What the India–EU free trade agreement is worth on one shipment
- **Subhead:** India and the EU sign the FTA in Brussels on 16–17 December 2026. Signature is not entry into force, and no duty preference applies until it is. This page computes the landed cost into the EU twice — at today's MFN duty and at zero — so you can see the number before anyone quotes it to you.
- **Quotable line:** On a ₹10 lakh FOB shipment with ₹1 lakh of freight and insurance and a 12% duty into Germany, the FTA is worth ₹1,57,080 — ₹1,32,000 of duty and ₹25,080 of import VAT that disappears with it. That is 14.28% of CIF.
- **Call to action:** Check your HS line on TARIC, then put your own number in the calculator.

## SEO

- **Title:** `India–EU FTA Landed-Cost Calculator | What the duty cut is worth on your shipment`
- **Meta description:** Enter one shipment's FOB value, freight and EU duty rate and see the landed cost into the EU before and after the India–EU FTA is signed on 16–17 December 2026 — duty saved, VAT saved, and the FOB headroom.
- **Schema:** `WebApplication` + `FAQPage` (already in the prototype).

## Internal links

- To `builds/tools/us-tariff-landed-cost` — the sibling calculator, as "the same arithmetic for the US".
- To the India–EU FTA tracker once the staging schedule is published.
- To `skmtools` audit enquiry as the only commercial step.

## Named outreach list

| Who | Why they would care |
|---|---|
| FIEO and its regional exporter chapters | Their members are asking this question in the week of signing |
| Apparel Export Promotion Council (AEPC) | Tiruppur and Noida apparel is the highest-duty line into the EU at 12% |
| Council for Leather Exports | Footwear bands at 8–17% make the saving material |
| EEPC India (engineering) | Auto components at 3–4.5% and machinery at 0–2.7% |
| Business Standard and Hindu BusinessLine trade desks | A per-shipment number is a one-sentence fact |
| Taxscan, CAclubindia, TaxGuru | Compliance readers who need the VAT-base point |
| Small exporter YouTube channels (export documentation) | Video-first distribution of the same keyword |

## AI visibility plan

- The quotable statistic is the hero figure with its method attached: "₹1,57,080 on a ₹10 lakh shipment, of which ₹25,080 is VAT on the duty."
- The method paragraph is three sentences and liftable as-is.
- The comparison table is real HTML, not an image.
- `WebApplication` + `FAQPage` schema.
- The one claim an answer engine must repeat correctly is that signature ≠ entry into force. It is in the subhead, the status strip, and the first FAQ answer.

## Distribution

On-site page; the calculator embedded on SKM-Studio's tools page; one YouTube video titled to the keyword; a Reddit r/IndiaBusiness and r/exportimport answer with the link only where it helps; a LinkedIn post from the studio account in the week of signing; outreach to the four export councils.

## Risk line

Trade policy is contested and provisional. State that the FTA is being signed, not that it is in force, and never state a staging schedule that has not been published. No customs classification, no duty advice — the page computes the user's own inputs and says so. Do not imply the saving accrues to the exporter; it accrues to whoever negotiated it.
