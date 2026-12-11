# Gold tape ledger

Frozen reference copy of the design used in the gold drawdown clock build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/trackers/gold-drawdown-clock/index.html`
- **Preview:** `preview.html` (the whole page, working calculator included)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose whole job is **one figure that moves**, with a table underneath that proves it. Market prices, drawdowns, spreads, index levels, a rate that is quoted daily by somebody else and recomputed by you.

It is built for the case where the reader does not trust the number yet. The structure answers that in order: the figure, the arithmetic behind it, the dated sources, and a calculator so the reader can produce the figure themselves. Use it when a single subtraction is the asset.

Do not use it for a fee table or a deadline — `Fee clock ledger` (aadhaar-fee-clock) already owns that, and its clock cards do a job this one does not attempt.

## Palette

| Token | Dark (default) | Light | Use |
|---|---|---|---|
| `--bg` | `#12100d` | `#f6f2e8` | warm near-black paper; a 32px hairline repeat plus one gold radial at the top right |
| `--surface` | `#1a1713` | `#fffdf7` | hero panel, calculator shell, table body, sparkline frame |
| `--surface-2` | `#221e18` | `#efe9db` | input column and the output panel — the recessed side of the calculator |
| `--ink` | `#f2ece0` | `#1a1713` | body and figures |
| `--dim` | `#a39682` | `#6d655a` | labels, captions, table meta |
| `--rule` / `--rule-2` | `rgba(255,255,255,.09)` / `.16` | `rgba(26,23,19,.12)` / `.22` | hairlines, then the heavier rule on panels and inputs |
| `--gold` | `#d4a73a` | `#8a6410` | the metal, the kicker, the section numbers, the tape line — and the only accent on the page's own name |
| `--gold-soft` | `rgba(212,167,58,.12)` | `rgba(138,100,16,.10)` | the top-right radial and the dashed callout |
| `--fall` | `#d2603a` | `#a8412a` | every number that is a loss. The hero drawdown is set in this, not in gold |
| `--rise` | `#6f9e7a` | `#3d6b4a` | the recovery distance, and only that |

The rule that makes the palette work: **gold is the material, terracotta is the loss.** The drawdown figure is never gold — gold would make a 26% fall look like an ornament. And green appears exactly once per screen, on the rise needed to get back, because that is the only genuinely forward-looking number and it must not be mistaken for a forecast.

## Type

- **Display and totals:** Iowan Old Style → Palatino Linotype → Palatino → Book Antiqua → Georgia. The hero figure is `clamp(3.6rem,10vw,5.6rem)` at `line-height:.9`, `letter-spacing:-.03em`, `tabular-nums` so digits do not shift as the input changes.
- **Body:** Charter → Bitstream Charter → Cambria → Sitka Text → Georgia. A serif body, not a sans: this is a financial page that reads like a page, not like a dashboard.
- **Labels, figures, sources:** system mono (`ui-monospace`, SF Mono, Cascadia, Roboto Mono, Menlo, Consolas), 9.5–12.5px, letter-spaced `.10–.20em`, uppercase for labels and sentence case for data.
- No web fonts are loaded. The page makes zero external requests, so it opens offline and prints as a document. The stack degrades to Palatino and the system mono and loses nothing but the exact serif.

## Structure that worked

1. **Masthead carries three facts before the H1's second line:** peak date, last board read, purity basis. On a price page the as-of date is part of the claim.
2. **Hero is the number, not the headline.** 26.73% at 5.6rem with a single sentence beside it holding three rupee figures — per gram, per sovereign, per order. That sentence is what gets quoted.
3. **A peak-to-now bar under the hero**, 52px tall, filled to `today/peak`, with a single tick at the boundary. It costs twelve lines of CSS and it makes the fall spatial before it is numeric.
4. **Four-stat strip on a 1px grid** (`gap:1px` on a ruled background) — no card shadows, no rounded corners beyond 3px. The strip reads as a table that happens to be a row.
5. **Calculator is one bordered box with a split interior**, inputs left on `--surface`, output right on `--surface-2`, and the rise-needed line pinned to the bottom with `margin-top:auto` so the panel always ends on the same note.
6. **The karat ladder is a table with a `<small>` derivation under each row** (`× 0.9167`), so the reader sees the scaling rather than being told about it.
7. **The board-disagreement table names a vendor and a time in every row**, and puts the futures settle in its own row with "futures, not spot" in the cell. The honesty is structural, not a paragraph of caveat.
8. **Sparkline is hand-written SVG** with a gradient fill, dashed peak rule and inline value labels — 40 lines, no library, no external request.
9. **FAQ is `<details open>` on the first item only.** Six questions, one expanded, so the block reads as a section and still functions as a snippet surface.

## What not to do

- Do not set the drawdown in gold. It is a loss; it gets the loss colour, and the palette has exactly one of those.
- Do not animate the hero figure. A number that counts itself up reads as a marketing device on a page whose whole argument is "check my arithmetic".
- Do not put a newsletter box, an ad slot or a "book a call" strip above the calculator. The reader came for a subtraction.
- Do not drop the as-of date from the masthead on a refresh. An undated price is worse than no price.
- Do not blend two vendors into one row to make a tidier table. The mixed-source cell is the one thing that would destroy the page's credibility in a screenshot.
- Do not add a second accent. Two greens, or a blue for "neutral", and the loss-versus-recovery reading collapses.
- Do not let the calculator's output panel scroll independently. It is the answer; it stays in the same frame as the question.
- Do not use the light theme as the default for a market page. The dark ledger is the register; the light theme is the printout.
