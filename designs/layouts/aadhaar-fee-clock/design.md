# Fee clock ledger

Frozen reference copy of the design used in the Aadhaar Fee Clock build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/aadhaar-fee-clock/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A tool whose answer is **a number that changes over time** — a fee, a deadline, a countdown, a penalty that ratchets. The countdown cards at the top do the framing work that a headline cannot: they say "this is running out" before the reader has read a word. Use it when the page has one live figure to lead with and a reference table underneath it.

It is a sibling of `paper-ink-calculator`, not a replacement. That one is a single-moment answer (your index, your band). This one is an answer with a clock attached.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f7f3ec` | `#161513` | page background; faint horizontal rule lines at 26px give it the feel of a printed form |
| `--paper-2` | `#efe8dc` | `#1e1c19` | input column, result panel, table head |
| `--card` | `#fffdf8` | `#211f1c` | calculator shell, clock cards, table body |
| `--ink` | `#1a1815` | `#f2ece1` | body text |
| `--dim` | `#6d655a` | `#a2988a` | secondary text, labels, table meta |
| `--rule` / `--rule-2` | `#ddd3c2` / `#c9bda7` | `#332e28` / `#463f36` | hairlines, then the slightly heavier rule for headers and inputs |
| `--accent` | `#a83f22` | `#e07347` | terracotta — one accent, used on the clock's top border, the kicker and the section numbers |
| `--free` | `#3d6b4a` | `#8fbd94` | a zero. Never write "₹0" in the accent colour; a zero is good news and reads as such |
| `--warn` | `#9a6a10` | `#dfae54` | the "keep it separate" note |
| `--shut` | `#8b2a1a` | `#e0836d` | the cost of a mistake |

Two rules that make the palette work: **the accent is never used for a number that costs money**, and **green is reserved for zero**. A page where every figure is orange is a page where nothing is a warning.

## Type

- **Display and totals:** Instrument Serif, falling back to Iowan Old Style, Charter, Georgia. The total is set at 3.6rem with `font-variant-numeric: tabular-nums` so digits do not shift as the input changes.
- **Body:** IBM Plex Sans, falling back to Segoe UI and Candara.
- **Labels, fees, dates:** JetBrains Mono, uppercase, letter-spaced 0.13–0.2em, at 9.5–11px. All money in tables is mono and tabular.
- No web fonts are loaded. The stack degrades to Georgia and the system mono, so the page keeps its character offline and in a printout.

## Structure that worked

1. **Masthead with a freshness stamp.** "Fees checked 28 November 2026" sits beside the H1, not in the footer. On a money page the date of verification is part of the promise.
2. **Three countdown cards before the calculator.** Each card is one service, one closing date, one "then ₹X". This is the screenshot people share, and it does the persuasion the calculator cannot.
3. **Two-column calculator, inputs left, answer right, one shared border.** The result panel has a different surface (`--paper-2`) so the eye knows which side is the output. On mobile the panel stacks under the inputs and keeps its tinted background.
4. **A line-by-line bill under the total, with the standard fee struck through.** Showing the struck price next to the waived one is what makes the saving legible; a single "you save ₹225" would not.
5. **A "cost of waiting" line pinned to the bottom of the result panel.** The panel is a flex column and the line uses `margin-top: auto`, so the panel always ends on the same note.
6. **A dashed-rule callout for the rule that costs people money.** Dashed rules say "aside", not "section".
7. **The reference table last.** Anyone who only wants the table scrolls; anyone who wants their own number stops at the calculator.

## What not to do

- Do not put the centre finder, an ad unit or an appointment button above the calculator. The free answer is the trust event.
- Do not use the accent colour for a payable amount. It turns a bill into an alarm.
- Do not animate the countdown. A number that moves on its own reads as a marketing timer, and this is a government fee.
- Do not round the total or hide the arithmetic. Every rupee in the total must be visible as a line above it.
- Do not let the clock cards wrap to a single column at desktop widths; three across is the whole point of the section. `repeat(auto-fit, minmax(230px,1fr))` handles the rest.
- Do not ship the calculator without the "as of" date in the masthead. Undated fees on a money page are a liability, not a design choice.
