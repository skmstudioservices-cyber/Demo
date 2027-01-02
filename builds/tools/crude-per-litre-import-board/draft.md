# ₹53.16 of every litre: what Brent at $90.33 and a ₹93.56 rupee put into your petrol

*Publish-ready draft. Every figure carries its source and date. Staging copy for the SKM Lab hub; publish after Data Collector's morning refresh.*

---

Brent crude settled at **$90.33 a barrel on 31 December 2026**, up 7.13% on the day (Associated Press, via FuelPrice, 2 January 2027; Reuters put the close near $90.20, 1 January 2027). The rupee closed the first trading session of 2027 at **₹93.56 to the dollar**, ten paise weaker than 31 December's ₹93.46 (PTI, 1 January 2027). Delhi's petrol price did not move: **₹102.12 a litre, diesel ₹95.20** on 1 January 2027 (PPAC listing, via FuelPrice, 2 January 2027).

Four numbers, three of them new this week. What none of the coverage does is put them in the same sentence. So here is the sentence:

> A barrel is 158.987 litres. At $90.33 and ₹93.56, a barrel of crude costs ₹8,451. **One litre of crude is ₹53.16 — 52.1% of the petrol you buy in Delhi.**

## Why that number matters now

India imported **5.06 million barrels of crude a day in December 2026**, 2.1% more than November's 4.95 million (Indian Express, 2 January 2027); the 2026 average was 5.03 million barrels a day (Kpler, via Financial Express, 1 January 2027). At $90.33 and ₹93.56, that is **₹4,276 crore a day** — ₹15.61 lakh crore a year if the price holds.

India spent **$126.4 billion on crude in the first eight months of FY27**, more than the $125.8 billion of the whole of FY26 (Financial Express, 30 December 2026). The volume rose 1.6% and the bill rose 54%. That gap is the price, not the barrels.

And the companies that would have to absorb it are already stretched. State-run oil marketing companies **lost ₹88,153 crore on petrol and diesel from April to November 2026** (News Lane, 31 December 2026), and they have not changed retail prices since **25 May 2026** (same source). A ₹53.16 crude litre does not mean a ₹53.16 problem for them — it means the next move is theirs, not the market's.

## What it does not mean

**No petrol or diesel price increase had been announced on 1 or 2 January 2027.** Delhi petrol was ₹102.12 a litre and diesel ₹95.20 on 1 January, unchanged (PPAC). Brent is an input cost, not a pump-price notice. Indian retail prices are set by the oil marketing companies, and the petroleum ministry told the Lok Sabha on 24 December 2026 that they are market-determined (as reported by FuelPrice, 2 January 2027).

The ₹53.16 is also a floor, not a breakdown. It is the crude only. Refining, freight, excise, VAT and dealer margin make up the other 47.9% of Delhi's ₹102.12. Anyone who tells you the "real" share without those lines is guessing.

## The board

We built the arithmetic into a page you can drive yourself: **[the crude-per-litre and import-cost board](https://skm-lab.pages.dev/builds/tools/crude-per-litre-import-board/)**.

Type in a Brent price, a rupee rate, India's import volume and a pump price. It prints:

- the **crude cost of one litre**, and its share of the pump price as a two-part bar;
- the **import bill per day and per year** at that price;
- the cost of a **$1 a barrel move** — ₹0.59 a litre, ₹47.34 crore a day, ₹17,280 crore a year at today's numbers;
- a six-row **sensitivity ladder** from $80 to $110 a barrel.

At $100 a barrel and today's rupee, crude is ₹58.85 a litre and the daily import bill is ₹4,734 crore. At $110 it is ₹64.73 and ₹5,208 crore. At $85 — where Brent sat on 30 December — it is ₹50.02 and ₹4,024 crore. The whole ladder is on the page.

The formula is not a model. It is one conversion:

```
crude ₹ per litre   = Brent × USD/INR ÷ 158.987
share of the pump   = crude ÷ Delhi petrol price × 100
import bill ₹ crore = imports (million bbl/day) × 1,000,000 × Brent × USD/INR ÷ 10,000,000
```

Every input has weight 1.0. Nothing is blended, indexed or smoothed. The page runs twelve checks on load and prints how many passed.

## What to watch next

Oil markets reopen on **Monday 4 January 2027** (BusinessToday, 2 January 2027). Two numbers decide whether ₹53.16 becomes a pump-price story:

1. **Does Brent hold above $90?** A single session can be thin holiday trading — 31 December was (Reuters, via isportant, 2 January 2027).
2. **Does the rupee stay above 93.5?** Traders quoted by Reuters on 1 January said a leg higher in energy prices could push the rupee toward 94 to the dollar, likely drawing RBI intervention (Hindu BusinessLine, 1 January 2027).

If both move the wrong way, the crude share of a Delhi litre goes up without anyone touching a pump. If neither does, this is a board to keep open, not a headline.

## FAQ

**How much crude oil is in one litre of petrol?**
A barrel holds 158.987 litres. At $90.33 and ₹93.56 a barrel costs ₹8,451.27, so one litre of crude costs ₹53.16. That is the crude only — not refining, freight, excise, VAT or dealer margin.

**What share of the Delhi petrol price is crude?**
₹53.16 of ₹102.12 is 52.1%. The rest is taxes, refining, transport and dealer margin. Delhi petrol was ₹102.12 a litre on 1 January 2027 (PPAC, 1 January 2027).

**What does a $1 a barrel move cost India?**
At 5.06 million barrels a day of imports and ₹93.56, $1 a barrel is ₹47.34 crore a day, or ₹17,280 crore a year. Per litre it is ₹0.59.

**Will petrol and diesel get dearer after Brent crossed $90?**
No increase had been announced on 1 or 2 January 2027. Delhi petrol was ₹102.12 and diesel ₹95.20 on 1 January, unchanged (PPAC). The state-run companies last changed retail prices on 25 May 2026 (News Lane, 31 December 2026).

**Why does the import bill look so much larger than the pump price?**
Because the country buys about five million barrels a day. ₹53.16 a litre across 5.06 million barrels a day is ₹4,276 crore every day, before a rupee of refining or tax is added.

---

**Sources (all dated):** AP via FuelPrice, 2 Jan 2027 · Reuters via isportant, 2 Jan 2027 · PTI, 1 Jan 2027 · The Hindu BusinessLine, 1 Jan 2027 · PPAC listing via FuelPrice, 2 Jan 2027 · Indian Express, 2 Jan 2027 · Kpler via Financial Express, 1 Jan 2027 · Financial Express, 30 Dec 2026 · News Lane, 31 Dec 2026 · BusinessToday, 2 Jan 2027 · PPAC Ready Reckoner FY 2025-26.

**Risk note for the editor:** the crude move is tied to the US–Israel strikes on Iran. Use the price, never the casualties; no conflict imagery, no "war profiteering" framing. Say on every version that no hike has been announced.
