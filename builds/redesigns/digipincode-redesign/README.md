# DigiPINcode — lookup-first redesign

**Why this exists:** 155,451 pincode records earned **185 impressions and 5 clicks** in 28 days. The dataset is not the problem — the page is. Nobody lands on a pincode page and finds an answer.

## What changed

1. **The lookup is the page.** Six digits in, post office, taluk, district, state, delivery status and DigiPIN region out — above the fold, no scroll, no table of 155,000 rows.
2. **A district hub layer above the pincodes.** 768 district pages carry the internal links and the unique content (~700 words each) that make the tail crawlable. Without hubs, 155,000 pages are orphans.
3. **Two layers, not one.** District page ranks for "pincode list of <district>". Pincode page converts for "110001 post office". They do different jobs.
4. **No page for a pincode with no post office.** A 404 is better than a thin page — the current build publishes one anyway.

## The rule before anything ships

DigiPIN is India Post's addressing standard and the algorithm is theirs. Until the official specification is confirmed, the page shows DigiPIN as a **labelled field** and links to India Post. It must never generate a code it cannot verify. A fabricated postcode is the fastest way to lose the domain.

## Sample run of the gate

```
publishable pincode pages = pincodes with a post office AND a district hub above them
155,451 records, 19,101 delivery post offices, 768 district hubs
=> publish the hubs first; the tail only becomes crawlable after they exist
```

## Before publishing

- Ship the 768 district pages first and let them index for two weeks.
- Then release pincode pages in batches of 5,000 and watch indexed share. If a batch indexes under 40%, stop and fix before adding more.
- Add `AdministrativeArea` schema on district pages and a `Table` of pincodes.
- Keep the OpenStreetMap/Census attribution on every page that uses those fields.
