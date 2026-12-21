# Design — Fog leave-by clock

**Slug:** `fog-leave-by-clock` · **Source build:** `builds/tools/fog-leave-by-clock/index.html`
**Live preview:** `/designs/layouts/fog-leave-by-clock/preview.html`
**Frozen:** 2026-12-22 · **Zero external requests** — every font is a local stack, so the preview opens offline.

## The idea in one line

A winter instrument on warm paper: cream ground with two faint washes (burnt amber at the top left, deep green at the top right), a serif answer that reads like a departure board, and a single amber accent that only ever marks the thing you change. The subject is a clock, so the page is built around one enormous time.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | `#f6f2ea` | `#131311` | Page ground — cream, with a 900px amber wash top-left and a 700px green wash top-right, both under 10% opacity |
| `--surface` | `#fffdf8` | `#1b1a17` | Panels |
| `--surface-2` | `#efe9dc` | `#242320` | Inputs, the formula block |
| `--ink` | `#1c1b18` | `#f1ece1` | Body type, near-black with a warm cast |
| `--dim` | `#6d6659` | `#a49b8b` | Labels, captions, source lines |
| `--rule` | `#e0d7c6` | `#332f28` | Every hairline and panel border |
| `--amber` | `#b45309` | `#e39a4a` | The accent: kicker, slider, active preset, focused panel border, links. Burnt amber, never orange-yellow |
| `--clear` | `#0f6b5c` | `#5fc3ad` | No-fog and shallow-fog band pills only |
| `--stop` | `#8a1c1c` | `#e0837f` | Dense and very-dense band pills, and the warning strip |

**Rule:** amber marks what you control (the input you change, the panel that answers). Green and oxblood mark only the band. A band pill is never amber, because amber already means "adjust me here".

## Type pairing

| Role | Stack | Why |
|---|---|---|
| Display (h1, the leave-by time, h2) | `"Instrument Serif","Iowan Old Style",Charter,Georgia,serif` | A high-contrast serif at 3.4rem for a four-digit clock reads like a station board. Falls back to Georgia offline with no visual collapse |
| Body | `"IBM Plex Sans","Segoe UI",-apple-system,sans-serif` | Neutral humanist sans carries the explanation without competing with the serif |
| Labels, figures, formula | `"IBM Plex Mono",ui-monospace,Menlo,Consolas,monospace` with `tabular-nums` | Every number that changes on a slider must hold its column |

## Structure that worked

1. **Two panels, input left, answer right, answer always elevated.** The answer panel carries an amber border and the only large type on the page. On mobile it stacks second, which is right: the sliders are the toy, the number is the product.
2. **The leave-by time is the H1 of the output**, not a KPI card. `04:41` at 3.4rem serif with a mono caption underneath. It is the one thing a reader screenshots.
3. **A band pill above the number, colour-coded by IMD band.** It answers "what did IMD call this" before the arithmetic, which is the order a reader thinks in.
4. **The verdict line in mono under the number.** "Normal speed 58.7 km/h · fog cap 40.0 km/h · you drive at 40.0 km/h. Arrives 19 min early." Three speeds on one line is the whole model in a sentence.
5. **The three-band table uses the same departure time as the sliders.** Change the departure and all three rows move. That is what makes it a tool and not a static table.
6. **The formula block is monospace, amber-ruled on the left, and prints the weights underneath in prose.** A calculator that prints its own coefficients gets quoted; one that hides them gets doubted.
7. **Warnings are conditional and escalate.** Nothing under 200 m, a soft strip from 50–199 m, an oxblood strip below 50 m that says the page will not call a road safe. The escalation is the brand-safety rule made visible.
8. **Presets are mono chips, not tabs.** Three, one row, `aria-pressed` for state. "Your own route" clears the distance so the reader types their own numbers.

## What not to do

- **Do not turn the clock into a gauge or a dial.** A dial implies a measurement of the sky; this is arithmetic on a number the reader supplies.
- **Do not use amber for the dense-fog band.** Amber is the interactive accent here. The first draft used it for the band pill and the slider stopped reading as the thing to grab.
- **Do not colour the whole answer panel by band.** Two attempts at a red-washed panel made a utility look like an emergency alert, which is exactly the framing the risk line forbids.
- **Do not put the sources in a footnote.** They are a table with a date column, on the page, above the FAQ. The page's credibility is the table.
- **Do not add a second accent for "clear".** Green appears only inside band pills; as a page accent it split the reader's attention between two "good" colours.
