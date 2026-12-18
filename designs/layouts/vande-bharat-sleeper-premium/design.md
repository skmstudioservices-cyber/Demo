# Reservation chart on ticket stock

Frozen reference copy of the design used in the Vande Bharat Sleeper berth-and-premium build. Kept so the look survives after the build moves to railwaystationnearme.

- **Source build:** `builds/tools/vande-bharat-sleeper-premium/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose subject is **a published number that everybody read wrong** — a load factor, an average, an index, a percentage that looks impossible until you see the denominator. The design borrows the visual grammar of an Indian railway reservation chart: cool chart paper, a dotted perforation strip under a double-rule masthead, mono tabular numbers, and a single vermilion mark reserved for the figure that is over the limit.

It carries authority without looking institutional, which is the right register for a utility page that has to correct a number rather than report a scandal.

Do not use it for a page that sells a product. The perforation and the double rule read as a printed document; a shop wearing them looks like a forged ticket.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#eef1ee` | `#0f1615` | page ground; a 22px dot grid gives it the feel of chart paper, not a void |
| `--paper-2` | `#e5eae5` | `#16201e` | table head, result panel, calculator header, row hover |
| `--card` | `#fbfcfb` | `#131d1b` | tables, calculator shell |
| `--ink` | `#14211f` | `#e7ede9` | body text |
| `--dim` | `#586761` | `#95a59e` | labels, source lines, ledes |
| `--rule` / `--rule-2` | `#d2dad4` / `#b9c4bc` | `#25322e` / `#384843` | hairlines, then the heavier rule for the masthead and inputs |
| `--chart` | `#0d5c57` | `#63c2b7` | the working colour: kicker, section numbers, score bar, links, the good band |
| `--stamp` | `#a8341f` | `#e8856c` | vermilion. Only ever on the figure that is over the limit (122%) — used three times |
| `--amber` | `#8a5a00` | `#e2b268` | the disclosure callout about our own instrument |

Two rules hold it together: **the stamp colour never marks a normal number** — it appears only where a value has passed 100% — and **teal is the only colour allowed to mean "this is the answer"**, so a reader scanning the page sees one working colour and one alarm.

## Type

- **Display:** Rockwell → Roboto Slab → Bookman Old Style → Century Schoolbook → Georgia. Headline at `clamp(1.9rem,5.2vw,3rem)`, weight 700, `letter-spacing:-.02em`, capped at 24ch. Section heads are the same slab at 1.28rem with a mono number line above.
- **Body:** Trebuchet MS → Lucida Grande → Gill Sans → Segoe UI. 16px / 1.6.
- **Every number, label and date:** `ui-monospace` with `font-variant-numeric: tabular-nums`. The stat strip, the tables' numeric columns, the printed arithmetic and the score are all mono and tabular, so columns of rupees line up without a table.
- No web fonts. The slab degrades to Georgia and the mono to Consolas, so the page keeps its character offline — which matters because the hub is opened from a file.

## Structure that worked

1. **Masthead then perforation, before the headline.** `railwaystationnearme · berth maths` on the left, the build date on the right, a 3px double rule, then a dotted tear-strip. It dates the page before it makes a claim and signals "document, not article" in one line.
2. **Headline that denies the number, not the story.** "112% occupancy is not a full train" — the reader who bounces has still been corrected, and the correction is the shareable line.
3. **Standfirst carrying the mechanism, with three highlighted phrases.** The Kalaburagi example is what makes the arithmetic obvious; highlighting three fragments rather than a whole sentence keeps it readable.
4. **Four-stat strip as a single bordered grid with 1px gutters.** Two stats in teal (the good, concrete ones: berths, passengers) and two in vermilion (the over-100% figures). The colour does the sorting.
5. **The chart table with a "what it means at the counter" column.** Every row ends in a sentence a passenger can use, so the table is not just evidence — it is the answer for that route.
6. **Two-panel calculator, inputs left, result right, printed working underneath as its own bordered unit.** The working is not behind a disclosure: it sits in the same visual block as the answer, which is what makes the score checkable.
7. **Instrument disclosure as an amber callout between the calculator and the tables.** Saying "this is our own index, here are the weights, disagree and recompute" costs one block and buys the whole page's credibility.
8. **Fare ladder with a computed percentage column.** The last column is ours, and it is the column that explains the load factor — 49% of the fare buys the Kalaburagi berth that becomes the second-use boarding.
9. **FAQ as `<details>`, first one open.** The most important correction stays visible; the rest collapse.

## What not to do

- **Do not put the score in the stamp colour.** The score is the reader's own number. Vermilion on it reads as a warning about the reader, not about the train.
- **Do not colour every band.** Only the good band gets teal; borderline and bad stay ink. A page where all three verdicts are coloured has no verdict.
- **Do not use the dot grid at full strength.** At 14% alpha it reads as chart paper; at 30% it reads as a texture pack and the tables stop separating from the ground.
- **Do not round the printed arithmetic.** The working shows four decimals (`0.9717`, `0.0006`) because that is what makes the score reproducible. Rounding the working is how a "verified" claim stops being checkable.
- **Do not animate the score bar on load.** One 250ms width transition on input is feedback; an entrance animation on a number is theatre.
- **Do not add a second accent for links.** Links are teal and underlined with a soft teal rule. A third colour breaks the "one working colour" rule.
- **Do not drop the source line under each table.** The dates are what make the table citable, and the table is the reason a journalist links here.
