# Station board

Frozen reference copy of the design used in the Fog Train Risk Clock build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/fog-train-risk-clock/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is to **tell someone whether a scheduled thing will happen**, where the answer is a score and the deadline is a time. Timetables, cancellation boards, deadline checkers, anything where the reader is deciding whether to leave the house.

The look borrows from an Indian Railways departure board: ruled rows, mono numerals with tabular figures, a paper ground with a faint 24px rule pattern, and exactly one accent that changes meaning with the answer. It reads as official without impersonating an official document.

It is a sibling of `paper-ink-calculator` (single-moment answer, serif) and `fee clock ledger` (countdown cards, terracotta). This one is all-mono on the numbers and green-first, because the good news on this page is a *low* score.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f6f2e9` | `#12130f` | page ground; a 24px horizontal rule pattern gives it the feel of a ruled board |
| `--card` | `#fffdf7` | `#1a1c17` | calculator shell, tables |
| `--sunk` | `#efe9db` | `#20231c` | the result panel and table headers — the "output" surface |
| `--ink` | `#17181a` | `#eceade` | body text, 2px section rules |
| `--dim` / `--faint` | `#5f6058` / `#8b8a7e` | `#a3a396` / `#7d7e72` | secondary text, labels, source lines |
| `--rule` / `--rule-2` | `#d9d2c3` / `#bfb5a1` | `#2e322a` / `#434838` | hairlines, then the heavier rule on inputs and headers |
| `--green` | `#14532d` | `#7cc295` | railway green: low risk, positive states, the freshness kicker |
| `--amber` | `#a8620d` | `#e0b264` | moderate risk only |
| `--signal` | `#b3351f` | `#e0856c` | high and very-high risk, and the "no fog" strike in the warning table |

Two rules: **the accent is the answer, not decoration** — the score numeral and its bars take the band colour, nothing else does; and **green is a result, never a brand colour** — a low score is the only thing allowed to be green on a page about cancellations.

## Type

- **Numbers, labels, all table figures:** a mono stack — `ui-monospace, "SF Mono", "DejaVu Sans Mono", "JetBrains Mono", Menlo, Consolas`. The score is set at 5rem with `font-variant-numeric: tabular-nums` and `letter-spacing:-.05em` so it reads as a board digit, not a headline.
- **Headings and body:** a humanist sans stack — `"Segoe UI", Candara, Optima, "Helvetica Neue", sans-serif`. No serif anywhere: this page is a notice, not an essay.
- **Labels:** mono, uppercase, 9.5–10.5px, letter-spaced 0.12–0.2em.
- No web fonts are loaded. The page keeps its character offline, in a printout, and inside a WordPress block.

## Structure that worked

1. **Masthead with a two-source freshness stamp.** "Railway orders read 28 Nov 2026 · IMD warning issued 28 Nov 2026" sits under the subhead, not in the footer. Two sources, two dates — that is the page's credibility in one line.
2. **A four-tile stat strip closed by 2px rules, not cards.** 25 / 58 / 2–8 h / days left. The strip reads as a board header, and the fourth tile is a live number, which is what makes people screenshot it.
3. **Calculator split left/right with a shared border.** Inputs on paper, result on the sunken surface. On mobile the result stacks *below* the inputs and keeps its tint.
4. **The weight breakdown inside the result panel.** Four rows, each with its own 4px bar and a `points/max` figure. The arithmetic is visible, which is the whole promise of the page.
5. **The act-by line pinned to the bottom of the panel** with `margin-top:auto`, so the panel always ends on a decision, not a score.
6. **The weights table immediately after the calculator.** This is the section a journalist lifts; putting it above the calculator would bury the tool.
7. **The band cards in a 4-up grid, border-left coloured, no icons.**
8. **Sources last, as a plain list with publication and date on every line.**

## What not to do

- Do not turn the score into a gauge, dial or speedometer. A number plus a band is faster to read and does not imply precision the model does not have.
- Do not animate the score. A counting-up numeral on a cancellation risk reads as a marketing toy.
- Do not colour the whole result panel by band. Tint one numeral and one bar row; a red panel for a *risk estimate* overstates the claim.
- Do not drop the "this is a model, not a railway notice" callout, or the NTES / 139 line in the footer. They are the reason the page can carry a number at all.
- Do not put the cancelled-trains table above the calculator. The list is the reference; the score is the product.
- Do not let the stat tiles wrap to two columns at desktop width — four across is the point. `repeat(auto-fit,minmax(190px,1fr))` handles the rest.
- Do not ship without both source dates in the masthead. An undated cancellation table is a liability, not a design choice.
