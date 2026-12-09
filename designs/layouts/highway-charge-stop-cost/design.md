# The NH kilometre-stone — a highway-milestone plate design

**Source build:** `builds/tools/highway-charge-stop-cost/index.html` (9 Dec 2026)
**Preview:** `preview.html` · **Tokens:** `theme.css`
**Use it for:** any page where a journey, a queue, a build or a delivery is measured in distance and time — a trip planner, a corridor comparison, a shipping or freight estimate, a waiting-time board. Also works for any single-number argument where the inputs are physical (km, kWh, litres, minutes) and the reader wants to check the arithmetic themselves.

## What it is

An Indian national-highway kilometre stone, turned into a page. The ground is pale concrete with faint vertical lane rules running behind everything. The key numbers sit on **yellow milestone plates** — the same yellow-and-black as the km stones on the shoulder of every NH — with a black border and a heavy black base band, so a plate reads as an object on a road rather than a card in a grid.

Everything numeric is monospace with tabular figures, because the whole page is arithmetic a reader might want to audit. Everything else is a humanist sans, so the page does not feel like a spreadsheet.

Two accents, two jobs: **NH green is the corridor and the on-plan case**, **road-works red is the penalty** — the sub-30 kW charger, the detour, the wrong answer. Yellow is reserved for the plates and for the third, middle case. No fourth colour anywhere.

## Palette

| Token | Light (default) | Dark | Role |
|---|---|---|---|
| `--bg` | `#efede8` | `#14161a` | concrete ground |
| `--surface` | `#fbfaf7` | `#1b1e23` | panels, table body, CTA card |
| `--surface-2` | `#e6e2da` | `#23272d` | result column, alternating rows, KPI wells |
| `--well` | `#f4f2ed` | `#1f2328` | input fields |
| `--ink` | `#17191c` | `#ece8e0` | asphalt text, the corridor rail |
| `--dim` | `#6a6a66` | `#9a978f` | labels, captions, method notes |
| `--rule` | `#d5d0c6` | `#2e333a` | hairlines, dotted field separators |
| `--rule-strong` | `#b9b3a7` | `#414852` | panel outlines, input borders |
| `--yellow` | `#e8b21c` | `#f0c04a` | milestone plates, the CTA button, focus ring |
| `--green` | `#16624a` | `#4fb894` | corridor start marker, source links, the good case |
| `--red` | `#b23a2f` | `#e0796a` | the stop marker on the rail, the penalty case |

**The plate keeps its own colours in both themes.** `--plate-ink` is always `#141414`, and the plate is always yellow with dark text. A milestone stone does not have a dark mode; it is a physical object with a fixed livery. That single decision is what stops the page reading as a themed template.

## Type

- **Headings and body:** `"Avenir Next", Avenir, "Segoe UI", "Helvetica Neue", sans-serif`. Humanist, slightly condensed, holds up at the 3.3rem H1 without shouting.
- **Every number, label, kicker, table header and unit:** `ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, "Liberation Mono", monospace`, with `font-variant-numeric: tabular-nums` wherever numbers stack in a column.
- The hero number is set at `clamp(3rem, 9vw, 4.6rem)` with `letter-spacing: -.05em` — tight enough that "133.6" reads as one object.
- Kickers and section labels: 9.5–10.5px, `letter-spacing: .12–.22em`, uppercase. The wider the tracking, the smaller the type.

**Offline constraint.** This build ships with no external requests, so the fonts are system stacks. The intended web-font upgrade on promotion is **Bricolage Grotesque** for headings and **Fragment Mono** for numbers — both are closer to signage lettering than Avenir and JetBrains Mono are, and neither is on the forbidden list.

## Structure that worked

1. **A four-plate news strip above the calculator.** 271 / 5,500 km / ₹12,900 cr / 50 km, each plate carrying its own source and date in 10.5px at 72% opacity. The reader gets the story and its provenance in one glance, before any interaction. This is the single most reusable idea here: *put the news in the same component as the number that carries it.*
2. **Inputs left, answer right, one vertical rule between.** The split makes the page read as arithmetic being worked out rather than a form being submitted. Eleven fields is a lot; the two-column grid with a dotted rule between rows keeps it scannable.
3. **The hero is one number with a unit, and a verdict chip underneath.** `46.9 min` plus "A coffee stop". The chip does the interpretation so the reader does not have to hold two numbers in their head.
4. **A corridor ruler.** A horizontal rail with tick marks, a green start marker, a black end marker and a red stop marker with a label above it. It costs about 30 lines of CSS and no SVG, and it converts an abstract number into a position on a road.
5. **The step ledger.** Nine rows: step, formula, value — all live. A reader can audit the hero number without leaving the page, which is what makes the page quotable by a journalist or an AI answer.
6. **Three-card comparison with a coloured left edge, not a coloured card.** The left border does the categorising; the card stays paper-coloured. Cheap, and it keeps the page calm.
7. **Presets taken from the source's own data.** The three distance buttons are the three trial corridors the announcement itself lists. Presets that come from the story are better than presets that come from the designer.

## What not to do

- **Do not put the plate component on every number.** Four is the ceiling. A fifth and it stops being a milestone and becomes a badge.
- **Do not let the rail sit at a fixed height without a `min-width: 0` on its parent.** The stop marker is positioned in percentages and will overflow a flex child that cannot shrink.
- **Do not theme the plate.** Yellow with dark ink, in both modes. The moment it turns into a dark card with a yellow border, the whole conceit collapses.
- **Do not use the red for anything except a penalty.** It marks the stop on the rail and the worst-case tier. Use it for a heading and it stops meaning "this costs you".
- **Do not add a submit button.** Every field recomputes on `input`. A button signals that the arithmetic is expensive, and it is not.
- **Do not add a fifth accent for "neutral".** Use `--rule-strong` and `--dim`. The palette survives on three colours because everything else is grey.
- **Do not skip the guard note.** The empty `#o_guard` paragraph exists so that an impossible input (charge target below reserve) can say so in place instead of silently returning nonsense.

## Reuse notes

- The plate, rail and ledger are independent. Any one of them can be lifted into another page on its own.
- To reuse as a **tracker**, swap the calculator column for a live figure and keep the plates and the rail; the rail becomes a progress bar with a dated marker.
- To reuse as a **guide**, drop the calculator and keep the plates, the three-card comparison and the ledger with static values — the ledger is a perfectly good way to present a published calculation.
- The design assumes Indian highway context. For another market, change the plate livery to the local road-sign convention rather than recolouring this one; the whole point is that the plate looks like a real object.
