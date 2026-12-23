# Design — The printed timetable sheet

**Source build:** `builds/tools/grounded-flight-rail-recovery/index.html` (23 December 2026)
**Preview:** `designs/layouts/grounded-flight-rail-recovery/preview.html`
**Theme:** `designs/layouts/grounded-flight-rail-recovery/theme.css`

A page that asks a stranded passenger to accept a worse journey had one visual problem: it must look like a railway document, not a marketing page. So it is a printed timetable — warm cream stock, a faint ruled line every 28px, a double rule under the masthead, serif headline, monospaced figures, and exactly one red.

## Palette

| Token | Light | Dark | Meaning |
|---|---|---|---|
| `--paper` | `#f6f1e6` | `#15120f` | Cream timetable stock, with a 28px ruled line at 4.5% |
| `--sheet` | `#fffdf7` | `#1d1915` | Panels and the table, lifted off the paper |
| `--well` | `#efe7d6` | `#100e0c` | The recessed input column and the receipt |
| `--ink` | `#241f19` | `#f2ead9` | Body, rules and the inverted header bar |
| `--ink-dim` | `#6f6558` | `#a49a89` | Source lines, hints, captions, stamp labels |
| `--rule` | `#ddd2bf` | `#3a342b` | Every cell and panel border |
| `--flight` | `#a52a1a` | `#e0705c` | The grounded flight: the hero index, the extra hours, the section numbers, the kicker |
| `--rail` | `#1d6b4f` | `#63b98f` | The train: money saved, time gained, anything positive |
| `--signal` | `#a8730f` | `#d6a44a` | Control only — fieldset legends, focus rings, the verdict rule |

Three accents, three meanings, and the red never appears as decoration. If a fourth colour is ever needed, it has no meaning yet, so it gets one of these three or none.

## Type pairing

| Role | Stack | Why |
|---|---|---|
| Display (H1, H2, the four stamps) | `Cambria,"Iowan Old Style",Charter,Georgia,serif` | Cambria first gives a slightly squarer, more institutional face than the old-style serif used on the register build — it reads as a printed notice rather than a magazine |
| Body | `"Avenir Next","Segoe UI",system-ui,-apple-system,sans-serif` | Humanist sans keeps the long explanatory paragraphs light against the heavy figures |
| Every figure, label, legend and source | `ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace` with `font-variant-numeric:tabular-nums` | Times and rupees must align down a column. `tabular-nums` is the whole reason the eight-cell grid works |

**Zero webfonts, zero external requests.** The page opens from `file://` and matches `external_requests: []`, which is what lets a reader check the arithmetic on a plane.

## Structure that worked

1. **A four-cell stamp strip under the H1**, divided by hairlines and closed by a 3px rule on top: 5 Dec / 31 Dec / 46 / 6. Four numbers, each with a two-word label, that state the entire news peg before the reader scrolls. This is the single highest-value element on the page and it cost fifteen lines of CSS.
2. **A ruled paper background instead of a card stack.** `repeating-linear-gradient` at 28px, 4.5% ink, gives the page the feel of a printed sheet and makes every section boundary legible without a single shadow.
3. **Numbered section rules** — `01` in red, the label in serif, a 1px rule spanning the width, a right-aligned mono tag ("sourced, dated", "your times, your fares"). Cheap, scannable, and it replaces headings-plus-decorative-icons entirely.
4. **The calculator as a 352px recessed column against a bordered result panel.** The input side sits on `--well` with an inset shadow; the result side is outlined 2px in full ink with an inverted header bar. The asymmetry is the hierarchy — the reader never wonders which side is theirs.
5. **The hero figure is the index, not a rupee amount.** `clamp(2.4rem,6.4vw,3.5rem)` in mono red, with the full substitution printed under it in a caption, so the score is never a black box.
6. **An eight-cell output grid, each cell carrying a one-line "what this is not"** — "access + report + block + exit", "₹ per extra hour — what your hours must be worth". Those third lines did more for trust than any caveat paragraph.
7. **The receipt strip.** Every substitution reprinted on each keystroke, in mono, dimmed labels on the left. It converts the page from a calculator into a page a sceptic can audit.
8. **The limits block as a 2×2 grid with no gaps**, every heading in red, because each cell is a cost. A four-card grid with equal padding would have read as marketing.
9. **The self-test well** — an ink panel with green passes and red failures, running eight assertions through the page's own `compute()` on load. It caught a real bug during this build: the deadline sub-score had been written as `1 − slack/60`, which rewarded arriving exactly at the deadline; it is now `slack/60`, so an hour to spare scores 1.

## What not to do

- **Do not put the result above the inputs on desktop.** The receipt only works when the reader can see the field and the consequence side by side; at 880px the grid collapses and the result must follow the inputs, not precede them.
- **Do not add a fourth accent.** The page already uses red for loss, green for gain and amber for control. A blue "info" accent would break the one-to-one mapping that makes the grid readable at a glance.
- **Do not replace the ruled paper with a gradient.** The 28px rule is the identity; a mesh or a glow turns a timetable into a dashboard and the passenger stops trusting the numbers.
- **Do not let the index grow a second meaning.** It is a weighted comparison of three stated things. If a fourth factor is added, its weight must be printed in the caption, or the hero figure becomes an opinion.
- **Do not print the sample departures as if they were a timetable.** They are labelled illustrations in three places on purpose. Any future variant that fetches real times must say where the times came from, with a timestamp.
