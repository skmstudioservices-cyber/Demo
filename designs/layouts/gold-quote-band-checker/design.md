# Assay slip (bone paper, dot grid, verdigris rule, a live band ruler)

Frozen reference copy of the design used in the gold quote band checker. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/gold-quote-band-checker/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is to place **one user-supplied number against a published range** — a quote against a band, a bid against a spread, a reading against a threshold. The spine is a horizontal ruler: every published observation is a tick, the range is a shaded zone, and the reader's own number is a red needle that moves as they type. The table underneath exists to prove the ticks are real, not to be read line by line.

It is deliberately cooler than `bullion-counter` (the brass-on-cream tracker) even though both are about gold. That is the point of having two: the tracker is a shop counter, this is a lab slip. Reach for the slip when the page makes an argument from a distribution; reach for the counter when the page is the distribution.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bone` | `#f2f2ed` | `#131413` | page ground, under a 22 px dot grid drawn with `radial-gradient` — paper, not a void |
| `--slip` | `#fdfdf9` | `#1a1b1a` | every panel, table body, calculator shell |
| `--recess` | `#e9e9e2` | `#212322` | panel heads, table headers, KPI tiles — one step down, never a colour |
| `--ink` | `#17181a` | `#eceae3` | body text |
| `--ink-2` | `#3f4348` | `#c3c2ba` | standfirst, secondary prose |
| `--dim` | `#6d7176` | `#8f938f` | labels, timestamps, captions |
| `--rule` | `#d6d6cc` | `#2e312f` | hairlines between everything |
| `--rule-2` | `#bfbfb2` | `#3d403d` | input borders, ruler track |
| `--verd` | `#2f6f63` | `#7cb8a8` | the single structural accent: kicker, focus rings, band zone border, pull-quote rule |
| `--verd-soft` | `#dfeae6` | `#1e2b28` | the band zone fill, mid-band verdict |
| `--clay` | `#a5432a` | `#e08a72` | the needle, above-band verdict — the only warm colour, and only for "your number" |
| `--sage` | `#4a7a52` | `#8fbe95` | below-band verdict |

Two rules that make it work: **verdigris is structure, clay is the reader**, and there is no third accent. If a new element needs a colour, it is almost certainly a state of the reader's number, not a new category.

## Type pairing

- **Prose:** `"Optima","Candara","Segoe UI",sans-serif` — a humanist stack that ships on macOS, Windows and most Linux desktops, so the page holds its shape offline with no web font.
- **Every number, label and eyebrow:** `ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace` with `font-variant-numeric: tabular-nums`.
- Scale: H1 `clamp(1.65rem,4.4vw,2.6rem)` at weight 600 and `-0.02em`; body 16/1.65; table 0.86rem; ledger 0.9rem; eyebrows 10 px with `.1em`–`.2em` tracking and uppercase.

The pairing does the work that a second colour would otherwise do: anything monospaced is data, anything humanist is explanation.

## Structure that worked

1. **Datestamp chips directly under the standfirst** — capture date, publisher count, the band's two ends, "runs offline". They answer "is this stale" before the reader asks.
2. **The ruler above the table.** Ticks first, rows second. The reader sees the spread in half a second and only then reads who published what.
3. **The needle lives in the same visual object as the ticks.** One element, two jobs: it shows the band and it shows where the user's quote lands. No second chart, no gauge, no dial.
4. **A six-line ledger, not a single total.** Metal / wastage / making / GST 3% / GST 5% / hallmark, then a heavy rule and the total. Each line carries its formula in a dimmed sub-row, so the page documents itself.
5. **A verdict box with five named states and a sentence each**, colour-coded by where the number sits — not a score out of 100, which would imply a judgement the page cannot support.
6. **Section 03 exists to pre-empt the obvious objection** ("but MCX says a lower number"). Putting the second band on the page is what stops the reader concluding the page is wrong.
7. **Purity switching the band, and refusing to invent one for 18K** — the honest empty state became a trust signal, and it names the first job of the promoted version.

## What not to do

- **Do not add a "buy now" or "best time to buy" block.** This design's whole credibility is that it prints arithmetic and stops. The moment a green CTA appears next to a rate, the page reads as a shop with a calculator attached.
- **Do not let the needle animate on its own.** It moves on input only. A pulsing needle would imply a live feed the page does not have.
- **Do not put the band table in the hero.** Seven rows of numbers before the ruler buries the one thing the design is for.
- **Do not add a third accent for "warning".** Above-band is already clay; a second warm colour makes the page look like a dashboard rather than a slip.
- **Do not use a donut, gauge or speedometer for band position.** The ruler is the whole idea; a gauge loses the individual publisher ticks that prove the band is real.
- **Do not drop the "no 18K band" empty state** in favour of a derived 18K number. A derived band compared against a real quote is the exact error the page exists to expose.

## Reuse

The shell is generic: `band-tool` — hero ruler, six-line ledger, five-state verdict. Swap the data array and the ledger labels and it fits any "is my number inside the published range" page: a broker's brokerage quote against published slabs, an insurance premium against the insurer's own rate card, a lab report against a reference range, a salary offer against a published pay band.
