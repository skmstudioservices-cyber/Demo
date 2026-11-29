# Ration counter form

Frozen reference copy of the design used in the Ration e-KYC Shop Throughput Check build. Kept so the look survives after the build moves onto rationcardofficernearme.

- **Source build:** `builds/tools/ration-ekyc-throughput/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose answer is **a queue against a clock** — a government or utility deadline where the honest question is "can the system absorb me before the date". The design assumes the reader has a number to enter and a number to receive, and that the number may be bad news.

Do not use it for a page with no arithmetic. The look leans hard on tabular figures and on the four result tiles; without numbers it reads as an empty form.

Sibling of `paper-ink-calculator` (single-moment answer) and `aadhaar-fee-clock` (answer with a countdown). This one is the first of the three where the **verdict can be a failure** — the palette had to carry a red that is not the accent.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f2ecdd` | `#141a16` | page background; a 28px repeating hairline gives it the feel of ruled government stationery |
| `--paper-2` | `#e8e0cc` | `#1b231d` | panel headers, capacity bar track, the "what this page will not say" block |
| `--card` | `#fbf7ec` | `#1e2620` | panel bodies |
| `--ink` | `#17231b` | `#eee8da` | body text, and the 2px panel borders |
| `--dim` | `#5f6455` | `#a0a394` | labels, notes, table meta |
| `--rule` / `--rule-2` | `#cdc3ab` / `#b3a88e` | `#2f3830` / `#414c42` | cell rules, then panel borders |
| `--green` | `#1d4b36` | `#8fc39c` | bottle green — the clock number, "feasible", links |
| `--green-soft` | `#d9e3d4` | `#243027` | the clock panel's left half, table row hover |
| `--rust` | `#a8431c` | `#e08a63` | the over-capacity band, the stamp, section numbers |
| `--amber` | `#8a6512` | `#dcb45f` | the "tight" band — feasible but no slack |

Three rules that make it work: **green is reserved for a good outcome**, never decoration; **rust is a verdict, not an accent**, so it appears on the stamp and on failure and nowhere else; **the capacity bar's dashed marker is drawn in ink, not in a status colour**, so the threshold stays visible whatever the fill does.

## Type

- **Headline and every number:** JetBrains Mono, falling back to IBM Plex Mono and the system mono. The H1 is uppercase at weight 700 with `letter-spacing:-.035em` — a stamped form header rather than a magazine headline. All figures use `font-variant-numeric: tabular-nums`.
- **Body:** Georgia, falling back to Iowan Old Style. Serif body against a monospace form is the whole identity; swapping the body to a sans flattens it into a dashboard.
- **Labels:** the same mono at 9–10px, uppercase, `letter-spacing:.14–.20em`.
- No web fonts are loaded. Both stacks degrade cleanly, so the page keeps its character offline and in print.

## Structure that worked

1. **A rotated stamp, not a badge.** A 1.5px rust border at `rotate(-1.2deg)` above the H1 says "official notice" without a single illustration.
2. **A two-cell clock band with a 2px border.** Days left in 4rem green on the left, the sourced quote on the right. The number does the urgency; the quote does the credibility.
3. **Numbered panels (`01`–`05`) in rust-outlined squares.** Numbering five panels is what makes a long tool page scannable without a table of contents.
4. **Four result tiles with no gaps, sharing 1px rules.** Reads as a printed result slip. Give the tiles no radius and no shadow; the rules do the work.
5. **A capacity bar with a dashed threshold.** Fill width is `min(load,1)`; the label above carries the true percentage. The reader sees "full" and reads "163%".
6. **A tick strip, one tick per shop.** This is the piece worth stealing: when the queue exceeds capacity, colouring every tick rust turns an abstract ratio into a visible wall. Cap it at ~320 ticks and bucket above that.
7. **The arithmetic behind `<details>`.** Publishing the formula under a summary keeps the page honest without putting algebra in the reader's way.

## What not to do

- Do not use the rust for headings or borders. It is the failure colour; used everywhere it stops meaning anything.
- Do not put the load percentage inside the bar once it passes 100% — the fill is already capped at 100 and the two numbers contradict each other.
- Do not round a per-shop figure to zero. At 0.14 verifications per shop per day `Math.round` gives 0 and the page reads as broken; show "under 1" instead.
- Do not let the tick strip render an unbounded number of ticks. 20,532 shops at 7px each is a 144-metre strip.
- Do not colour the table's pending column. Empty cells are the honest state of the data; a red "no data" flag on thirty of thirty-six rows is noise.
- Do not add a second accent for the "tight" band if the design already carries green, amber and rust. Three statuses is the ceiling.
