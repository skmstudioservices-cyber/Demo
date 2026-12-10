# Mandate ledger (oxblood on warm paper, serif with mono numerals)

Frozen reference copy of the design used in the inflation-mandate clock build. Kept so the look survives after the build moves to bharatlive's own stack.

- **Source build:** `builds/trackers/inflation-mandate-clock/index.html`
- **Preview:** `preview.html` (the whole page, working, opens offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is to **state one number against a limit** — a reading against a ceiling, a total against a threshold, a run of quarters against a band. The design's spine is a three-cell hero board where the lead cell is tinted with the alert colour and carries the derived figure at 3.5rem in mono, and the two supporting cells carry the consequence (days left, headroom left). The reader gets the verdict before reading a sentence.

It differs from its neighbours in one structural way: **the limit is a named, quoted rule, not a target**. Where `repo-rate-forecaster-scoreboard` compares forecasters against each other, this page compares reality against a threshold written into a statute, so the method block (section 05) is part of the design, not an appendix — the numbers are only persuasive because the rule is quoted with its date.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f4f0e6` | `#121311` | page background, with a faint oxblood wash top-left and a teal wash top-right so the page reads as a room |
| `--paper-2` | `#ebe4d3` | `#1b1c19` | table head, recessed strips, formula bar, row hover |
| `--card` | `#fffdf7` | `#1a1b18` | every panel, table body, calculator shell |
| `--ink` | `#16171a` | `#f2ecdf` | headings, body |
| `--ink-2` | `#43464b` | `#c8c2b4` | standfirst, paragraphs, method list |
| `--dim` | `#7b7566` | `#948d7d` | labels, timestamps, source lines |
| `--rule` | `#dbd2bd` | `#302f28` | every hairline; also the 1px grid gap in the hero board and the calculator |
| `--ox` | `#8c2f39` | `#e28a84` | the alert accent: kicker, the italic in the H1, the lead cell's number, breach badges, the next calendar dot |
| `--ox-soft` | `#f3dfe0` | `#33211f` | the lead hero cell's background, breach badge fill |
| `--teal` | `#0d5f57` | `#7cc4b6` | the pass accent: "inside the band", pass badges, actual-print badges |
| `--teal-soft` | `#dfeae6` | `#1a2b28` | pass badge fill, actual badge fill |

Two accents only, and they mean opposite things throughout: oxblood is *above the limit*, teal is *inside it*. Never use one for decoration.

## Type pairing

- **Body and display:** `'Iowan Old Style','Palatino Linotype',Palatino,'Book Antiqua',Georgia,serif` — a book serif at 17px/1.62. It reads as a document, which is the point: the page is a rule plus arithmetic, not a dashboard.
- **Numbers, labels, dates, formulas:** `'SFMono-Regular',ui-monospace,'DejaVu Sans Mono',Menlo,Consolas,monospace`, with `font-variant-numeric:tabular-nums` on every figure so a column of percentages aligns.
- No webfont is loaded. Both stacks are system-local, so the page opens and renders identically with no network. This is the design's one hard constraint: **if a future build needs a webfont, it is a different design.**

## Structure that worked

1. Three-cell hero board, 1.35fr / 1fr / 1fr, collapsing to one column under 760px. The lead cell is the only tinted surface on the page.
2. A verdict block on a 3px oxblood left border — the one place a paragraph is allowed to dominate.
3. A data table with the *basis* as a badge (actual vs projection) and the source-and-date as a plain column. The date lives in the table, not in a footnote.
4. A two-pane calculator: inputs left, outputs right, one hairline between them. Presets as three small buttons under the inputs, primary one filled.
5. A calendar as a left-ruled list where only the next future event gets a filled dot.
6. A numbered method block, then `<details>` FAQ, then a source list in dim small type.

## What not to do

- **Do not tint the two supporting hero cells.** The moment all three cells are coloured, the board stops saying "this one is the answer".
- **Do not use oxblood for links or buttons in their resting state.** It is reserved for breach; a link that is the same colour as a failure is a lie. Links are ink, and hover inverts.
- **Do not add a fourth hero cell.** The board's argument is "one number, two consequences".
- **Do not put the formula in a serif.** The formula line is mono, in a recessed strip; it is the receipt.
- **Do not animate the numbers.** No count-up on the hero average. A countdown that moves is fine; a threshold that counts up to its verdict reads as a slot machine.
- **Do not add a chart.** A three-point series does not need a line; the rolling-window table says more.
