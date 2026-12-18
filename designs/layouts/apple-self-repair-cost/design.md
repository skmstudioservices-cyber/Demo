# Manila job card with a typewriter masthead

Frozen reference copy of a design used in a staging build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/apple-self-repair-cost/index.html` (18 December 2026)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page that puts a published price list against a real bill. The design is a workshop job card: manila card stock, a ruled baseline, a typewriter masthead and a monospace ledger for every rupee. It reads as a parts invoice taped to a bench, which is the register a repair-cost page needs.

It suits any page where a sticker price is being compared with a total cost — repair versus replace, DIY versus service contract, quoted versus landed. It does not suit anything celebratory, anything editorial, and anything where the reader is a consumer being soothed rather than priced.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--manila` | `#efe7d4` | `#191712` | page ground; warm card stock, never white |
| `--manila-2` | `#e6dcc4` | `#211e18` | the input panel, recessed onto darker card |
| `--card` | `#fbf7ec` | `#232019` | result panel, tables |
| `--card-2` | `#f4eddd` | `#1d1a14` | table heads, the working strip |
| `--ink` | `#221f18` | `#f1e9d8` | headings, values, rules |
| `--ink-2` | `#3d382d` | `#d3c9b4` | body copy |
| `--dim` | `#6e6552` | `#9b917b` | labels, captions, hints |
| `--rule` | `#d3c7ab` | `#39332a` | hairlines |
| `--rule-2` | `#b8a985` | `#4e463a` | panel borders |
| `--desk` | `#1d3a4d` | `#8fb4c9` | structure: links, the part-cost bar |
| `--mustard` | `#a2741a` | `#d9ac52` | the number the reader came for; section numerals |
| `--ox` | `#9a2f1c` | `#e08a6c` | money leaving the reader |
| `--forest` | `#2f6248` | `#8ec2a5` | money staying, verified checks |

Three accents, three meanings. Mustard is the premium, oxblood is a cost above the benchmark, forest is a saving or a passed check. Nothing else gets colour.

## Type pairing

- **Display:** `"Courier New", Courier, "Nimbus Mono PS", monospace`, bold, uppercase, letter-spacing `-0.01em`, `text-wrap: balance`. Typewriter on a job card. Zero webfonts, so the page opens offline and looks identical everywhere.
- **Body:** `Verdana, Tahoma, Geneva, sans-serif`. Wide, plain, legible at 16px on a phone held at arm's length in a shop.
- **Data:** `ui-monospace, "SF Mono", Menlo, Consolas, monospace` with `font-variant-numeric: tabular-nums` on every rupee, percentage and weight.

The one italic in the whole page is the standfirst's emphasis — a single `<em>` on the word *more*, coloured oxblood. Nothing else is emphasised by style.

## Structure that worked

1. **A three-fact staging strip welded above the masthead** — staging, the exact read time of the prices, and no affiliation. On a price page the read time is not boilerplate; it is the licence to print the numbers at all.
2. **A verdict box that answers the query in one paragraph** before any input appears, on a mustard left rule.
3. **The news payload as a table with a computed column.** Six outlets printed the part and fitted columns; the third column, part minus fitted, is the story. A table with one column nobody else printed is the cheapest differentiation available.
4. **A green self-test block directly under the table** that recomputes the page's own headline claim across every row on load and prints `6 + 3 + 0 = 9`. It costs forty lines of JavaScript and it is the single most persuasive element on the page.
5. **A 352px recessed input panel against a fluid result panel**, collapsing to one column at 860px. The asymmetry matters: the result is the page, the inputs are the machinery.
6. **A hero figure at up to 3.3rem** in oxblood, with the percentage and the five counted costs in the sub-line, so the reader sees the answer and the method in the same glance.
7. **A four-cell KPI strip divided by hairlines** — DIY total, Apple fitted, break-even jobs, genuine floor. The last two are derived numbers no competitor has, and they sit at the same weight as the two published ones.
8. **Weight bars, not a pie.** Five horizontal bars, each with rupees and a share, each in its own accent. A pie chart at five slices is unreadable at phone width; bars survive.
9. **A monospace working strip** that reprints every substitution and can be copied in one click. This is the element a journalist quotes and an AI answer lifts.
10. **A three-way comparison card grid** where the cheapest option gets a forest top rule and the others do not. One winner, visually, no table needed.
11. **A collapsible FAQ with the first item open**, matching the `FAQPage` schema.
12. **A numbered sources list with dates inside each entry**, not a footer of bare domains.

## What not to do

- **Do not add a webfont.** The whole page is designed around system faces that exist on the reader's machine. Adding one breaks the offline promise and the typewriter register at the same time.
- **Do not colour a bar without a meaning.** Five bars in five accents works only because each accent is defined in the palette table above. A sixth colour turns the chart into decoration.
- **Do not let the hero number go green by default.** Oxblood is the honest default here; green only when the arithmetic actually saves money.
- **Do not print a price without its read date on the same screen.** The strip exists for this. A price page without a read time is a page that will be wrong and will not say so.
- **Do not put the inputs above the news table.** The reader arrives from a news story and needs the published rows first; the calculator is the payoff, not the entry.
- **Do not use the mustard as a background fill for large areas.** It is a rule, a numeral and a bar. Filled broadly it turns the card stock muddy.
- **Do not copy the oxblood-and-manila pairing onto a health, money-advice or exam page.** It reads as a bill. On those pages a bill is the wrong feeling.

## Reuse

The two pieces worth lifting on their own:

- **The self-test block** (`.selftest`) — a green panel that recomputes the page's own claim on load. Drop it under any table whose headline is a claim about the table.
- **The weight bars** (`.wt` / `.bar`) — five labelled bars with rupees and a share, for any calculation where the point is where the money goes rather than what the total is.
