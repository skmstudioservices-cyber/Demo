# Pass-through clock — a dated event priced in rupees per litre

**Source build:** `builds/tools/pump-pass-through-clock/index.html` (12 Dec 2026)
**Preview:** `preview.html` · **Tokens:** `theme.css`
**Use it for:** a page where something happened on a known date — a price moved, a rule changed, a rate was set — and the reader needs the consequence in their own unit. It is the *event* variant of the rate card family: the rate card lists what a price is, this one prices what a change is worth.

## What it is

The same newspaper bones as `cng-price-ladder` — warm paper, a double rule under the masthead, serif for argument and monospace for evidence — reorganised around one dated moment instead of a ladder of published rates.

Three moves make it a different layout rather than a recolour:

1. **The hero carries a gap, not a rate.** A single monospace figure ("₹3.77 per litre") with the arithmetic that produced it in the dek underneath, so the number is checkable before the reader scrolls.
2. **A clock sits in the hero rail.** One of the three side panels is not a rupee figure but a day count ("Day 1 of 15"). It gives the page a shelf life it can state out loud, and it is the only panel that changes without the reader touching anything.
3. **Two bars instead of one.** The composition bar splits crude against tax-and-commission, which is the argument the page is making. In the rate card the bars compared two fuels; here they decompose one litre.

## Palette

| Token | Light (default) | Dark | Role |
|---|---|---|---|
| `--paper` | `#fbf8f1` | `#14120f` | the sheet; one faint rust radial top-left |
| `--card` | `#fffdf8` | `#1b1815` | panels, table body, calculator wells |
| `--ink` | `#1c1a16` | `#f1eade` | body text |
| `--dim` | `#6b6357` | `#9d9384` | labels, captions, source dates, hints |
| `--rule` | `#e2dacb` | `#332d26` | hairlines, table row dividers |
| `--rule-strong` | `#c9bda7` | `#4b4238` | input borders, the masthead double rule |
| `--rust` | `#a33a1f` | `#e2794f` | the loss or the rise; section numbers; the hero's top rule |
| `--rust-soft` | `#f6e6dd` | `#38221a` | arithmetic strip, hover rows, "No" tags |
| `--olive` | `#4f6340` | `#96b87e` | the gain; the hero's left rule; the crude bar; the clock |
| `--olive-soft` | `#e9eddf` | `#222a1c` | "no change" tags |
| `--amber` | `#9a6d13` | `#d9ae55` | the single "this is arithmetic, not a forecast" note |
| `--amber-soft` | `#f7ecd4` | `#332a15` | that note's background |

Rust and olive carry opposite meanings and are never used decoratively. Amber appears exactly once per page — the disclaimer. If amber appears twice, neither instance reads as a warning.

## Type pairing

- **Display and body:** `"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif` at 17px/1.62. Headline 600, `letter-spacing:-.024em`, `line-height:1.02`, capped at `24ch` so it breaks into three lines like a printed headline.
- **Figures, kickers, labels:** `ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,monospace`, always with `font-variant-numeric:tabular-nums`. Every rupee figure on the page is monospace — that is the rule that makes the page read as a record rather than as an article.
- **Sans** only in `.hint` micro-copy and table sub-labels.
- **No webfonts.** Zero external requests; the page opens offline. Character comes from the serif/mono split and the tracking, not a download. Keep it that way for anything a phone may open on a bad connection.

## Structure that worked

1. Masthead: kicker, headline, dek, dateline with sources.
2. `01` The answer before the calculator — hero figure + three mini panels.
3. `02` Calculator — inputs left (one panel), outputs right (hero result, 8-cell grid, 2-bar composition, printed arithmetic strip).
4. `03` The mechanism table — the same input through four different tax rates.
5. `04` The raw data table — city prices with a "changed today?" column.
6. `05` Method — formula block beside prose; weights stated as sentences, not bullet fragments.
7. `06` What would break the page.
8. `07` FAQ in `<details>`, first one open.
9. Sources footer, one line per figure, each with publication and date.

The arithmetic strip under the results is the part worth stealing. It prints the substituted formula — inputs, operator, result — line by line, so a sceptical reader can verify without trusting the code. Every calculator in this portfolio should have one.

## What not to do

- **Do not use this layout for a trend with no date.** The whole design leans on "this happened, here is what it is worth". Without a dated event the clock panel is a lie.
- **Do not let the calculator be the first thing.** The hero figure is what gets read, quoted and screenshotted; the calculator is for the minority who scroll.
- **Do not add a third accent colour.** Two meanings, one warning. A third turns the palette into decoration.
- **Do not put the disclaimer in small grey print.** It sits in the amber note at full body size, because the page's credibility depends on the reader seeing that it is arithmetic and not a forecast.
- **Do not ship without the source dates visible on the page.** This design reads as authority; without dates it is authority it has not earned.
