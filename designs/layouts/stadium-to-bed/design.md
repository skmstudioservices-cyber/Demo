# Departure board

Frozen reference copy of the design used in the Stadium to bed build. Kept so the look survives after the build moves to hotelnearme.

- **Source build:** `builds/tools/stadium-to-bed/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A tool whose answer is **a time you have to be somewhere**, not a price. The page opens like a printed departure board — a rail label, a serif headline that names the distance, and a table that answers the whole question before the reader touches a control. Use it when the reader's real question is "when do I have to leave" and the money question comes second.

It is a sibling of the fee-clock and paper-ledger designs, and deliberately not a copy: those lead with a countdown card, this one leads with a **measured table**. The distinction matters — a countdown says "this is running out"; a distance table says "this is how far you are from it".

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f4efe3` | `#12161b` | page background; 27px horizontal rules give it the feel of a printed timetable |
| `--paper-2` | `#eae3d2` | `#181d23` | table head, calculator header, verdict panel |
| `--card` | `#fffdf6` | `#1c222a` | table body, input fields, clock cards |
| `--ink` | `#16202c` | `#eee8db` | body text; a navy-black, not a pure black |
| `--dim` | `#6b6455` | `#9a9285` | labels, notes, secondary text |
| `--rule` / `--rule-2` | `#d8cfba` / `#c2b699` | `#2b333d` / `#3a444f` | hairlines, then the heavier rule for headers |
| `--navy` | `#1d3348` | `#a8c2d8` | reserved for future link text; kept out of the accent path |
| `--gold` | `#9a7418` | `#d5ab52` | the single accent: rail label, italic headline word, focus ring, score bars |
| `--gold-soft` | `#f0e4c4` | `#2a2417` | row hover, badges, inline code |
| `--go` | `#2f6046` | `#87bf9b` | "drive it" verdict and the two cool bars |
| `--stop` | `#8c3520` | `#e08a6f` | "book the bed" verdict, a late home time, the two hot bars |

Two rules carry the palette: **gold is the brand, green and rust are the verdict**, and the verdict colour appears on exactly one element at a time. A page where the verdict colour is everywhere is a page with no verdict.

## Type

- **Display and every clock:** Iowan Old Style → Palatino → Charter → Georgia. Tabular numerals on all times so digits do not jump as inputs change.
- **Body:** Candara → Segoe UI → Calibri.
- **Labels, weights, sources:** `ui-monospace`, uppercase, letter-spaced 0.12–0.22em at 9–10px.
- **No web fonts.** The stack degrades to Georgia and the system mono, so the page keeps its character offline, in a printout, and on a district 3G connection — which is the actual reading environment for this page.

## Structure that worked

1. **Rail label + serif headline with one italic word** — the italic carries the number ("no bed booked"), which is the only emphasis the page needs.
2. **The board before the calculator.** The five-row table answers "which venue is nearest" for readers who will never touch an input. It also does the SEO work: five venue names, five distances, five date ranges, all in text.
3. **Two columns, inputs left, answer right.** On mobile they stack with inputs first, so the verdict arrives after the last field rather than above it.
4. **The verdict is a bordered panel, not a number.** The score sits at the bottom of the panel in small type; the sentence is the deliverable.
5. **Four labelled bars, each with its own weight printed beside it.** This is the part that earns trust: a reader can see that night driving is doing 40 of the 100 and argue with that, rather than argue with a single unexplained number.
6. **The formula printed verbatim** in a monospace block, followed by one worked example with real arithmetic. It is the block an AI answer or a journalist will quote.

## What not to do

- **Do not put the verdict above the inputs.** It reads as a result before the reader has given you anything, and on a phone it pushes the fields below the fold.
- **Do not colour the score bars by value.** They are coloured by meaning — rust for the two risk terms, green for the two cost terms — so the reader can see which kind of argument won.
- **Do not add a map.** The distance is the point; a map invites the reader to argue with the route instead of the decision.
- **Do not use the gold for money.** Money is ink, verdicts are rust and green.
- **Do not animate the clocks.** A timetable that ticks is a gimmick; a timetable that is legible at a glance is a tool.

## Reuse

Any **"should I travel or stay"** page: exam centres, hospital appointments, wedding venues, temple festivals, one-day cricket. Swap the venue array and the buffer constants; the four weights (risk, hours, cost, party size) hold for all of them.
