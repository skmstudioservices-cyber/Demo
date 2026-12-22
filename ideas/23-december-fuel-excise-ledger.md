# The ₹3.33 lakh crore fuel-excise ledger — what a litre is taxed, while Brent ran to $93 and the pump price did not move

**Verdict:** WEAK · **Original score:** 31/45 · **Revival:** 5/10 · **Tier:** T1 · **Window:** 20 days
**Notion card:** https://app.notion.com/p/43ed732a925f8116a0d0d92e29a3d040
**Source trend:** https://www.thehindu.com/latest-news/?page=7 (The Hindu, 22–23 December 2026)

## Where it would live

`petrolpumpsnearme`, as a `/fuel-tax/` reference page — not a near-me map page. The forced-connection sentence strains: the site can credibly claim "the pump", not "the tax", which is a Union excise and state VAT question rather than a place.

## What it is

The Centre collected **₹3.33 lakh crore of excise on fuel in FY26** (The Hindu, 22–23 December 2026), in the same fortnight that Brent went to **$93.45** and the rupee to **92.79** while state-run retailers held pump prices unchanged since May 2026. The page is a per-city table: retail petrol and diesel price, central excise component, state VAT component, dealer commission, and the balance as refiner share — plus one dated context line carrying the crude and rupee numbers.

## How to build it

1) Pull the 14-city pump prices for one stated date (Livemint via GoodReturns, 21 December 2026). 2) Pull central excise per litre from the Finance Act and state VAT rates from each state's VAT schedule. 3) Subtract to get the refiner and dealer share and show the arithmetic rather than asserting it. 4) Add the dated context line: Brent $93.45 at 7.10 pm IST on 22 December 2026, +3.13% on the day, fifth daily gain; rupee 92.79, down 39 paise; no pump-price revision notified.

**Effort:** 6 hours, of which 3 are reading state VAT schedules.

## How it earns

petrolpumpsnearme city pages — the tax page is a reference entry that feeds the city pump page. No affiliate, no lead-gen, no listing enquiry.

## Pros

The ₹3.33 lakh crore figure is official, dated and quotable in one sentence. The gap it explains — crude up 49 dollars a barrel this year, pump price flat — is the single most-asked fuel question in India. The arithmetic is verifiable line by line.

## Cons

Angle fit 2/5. Three separate problems: the tax rates change with every Budget and every state finance act, so the table needs a refresh the owner has no pipeline for; the excise figure is a Union number while the near-me cluster's whole authority is local data; and retail prices are a daily feed the owner would have to license or scrape. `petrolpumpsnearme` also has no measurable Search Console footprint on file.

## The fix

Do not publish prices at all. Publish the **tax structure only** — a static table of central excise and state VAT rates by state, dated to the Finance Act that set them — and let the reader type their own pump price to see the split. That version never goes stale between Budgets, needs no feed, and is a reference table nobody maintains.

## Reuse as

A small free tool on skmtools: "what is in your litre" — the reader types a pump price and a state and gets the excise, VAT, dealer and refiner split back, with the rate source and its date printed under the result. That is arithmetic with a source, which is the shape the tools cluster is built for, and it needs no daily data at all.

## Revisit after

**2027-02-15** — three days before the Union Budget, which is the moment the rates change and the moment the tool is worth having. If the Budget does not move fuel excise, push to 2027-07-15.

## Keywords

petrol price breakdown excise vat | petrol tax per litre by state | why petrol price not falling when crude falls | petrol price in delhi today breakup | fuel excise duty india 2026

**Demand evidence:** no search-volume figure was obtained for this run — no keyword tool is authorised in this workspace. The demand case rests on the story's ubiquity, not on measured query volume.

## Data needed

₹3.33 lakh crore FY26 fuel excise (The Hindu, 22–23 December 2026); Brent $93.45 at 7.10 pm IST on 22 December 2026, +3.13%, fifth daily gain, and the rupee at 92.79 (News Lane, 22 December 2026); 14-city pump prices on 21 December 2026 (Livemint/GoodReturns, via IndiaWorldEye); the ₹18,000 crore-per-$1 import-bill sensitivity (Mint, cited 22 December 2026); central excise and state VAT rates from the Finance Act and each state's VAT schedule.

## Risk

Low. Never imply a price rise is coming or advise stocking up. State plainly that no pump-price revision had been notified as of 22 December 2026. Attribute the import-bill sensitivity to Mint. Never print a per-city price without its date.

## Revival score

**5/10** — the story is a strong, dated, quotable number and the fix converts it into a tool that never goes stale; but there is no host site with measured demand, the page as first conceived needs a data refresh the owner cannot maintain, and the whole thing is one Budget away from needing rework. Worth building once, as the skmtools split calculator, not as a petrolpumpsnearme page.
