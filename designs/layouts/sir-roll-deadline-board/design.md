# Design — Civic register on ruled paper

**Source build** `builds/trackers/sir-roll-deadline-board/index.html` · built 16 Dec 2026
**Preview** `designs/layouts/sir-roll-deadline-board/preview.html` · **Theme** `theme.css`

## Palette

Light-first, warm paper; the dark scheme is a lamp-lit reading of the same page.

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | `#f6f1e7` | `#16140f` | Page, under a 28px rule grid at 5.5% ink |
| `--surface` | `#fffdf7` | `#1e1b15` | Cards, table body, calculator output |
| `--surface-2` | `#fbf6ea` | `#191712` | Table head, hero side panel, method boxes |
| `--ink` | `#211d18` | `#f2ece0` | Text, 2px masthead rule, 1.5px hero frame |
| `--dim` | `#6d6355` | `#a2988a` | Standfirst, hints, secondary rows |
| `--rule` | `#ded3c0` | `#332e25` | Every hairline |
| `--accent` | `#a63d1f` | `#e07a4d` | Terracotta: kicker, section numbers, closed state, CTA rule |
| `--teal` | `#1f5f5b` | `#6fb3ac` | Open state, proximity bar |
| `--amber` | `#8a5a12` | `#d8a552` | "Date not published" state, buffer bar |

Three accents, each with a job: terracotta means *closing or closed*, teal means *open*, amber means *unknown*. Colour is never decoration.

## Type pairing

- **Display** — `"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif`. Old-style serif, no webfont, so the page opens offline and prints like a register.
- **Body** — `Charter,"Bitstream Charter",Georgia,serif`. Reading serif at 16.5px/1.62, which is why the long method section survives.
- **Numerals** — `ui-monospace,"SF Mono","DejaVu Sans Mono",Menlo,Consolas`. Every date, day-count and index sits in mono with `font-variant-numeric: tabular-nums`, so a column of dates aligns without a table.

No webfont request anywhere: the offline promise is the type decision.

## Structure that worked

1. **Masthead over a 2px rule** — kicker, 22ch H1, standfirst, then a three-item stamp line (board date, group count, next milestone). Reads as a register, not a blog.
2. **Hero as a two-cell framed box** — the big day-count on the left (5.6rem mono, `-.045em`), the next six milestones as a dotted-leader ticker on the right. One frame, two weights, no shadow.
3. **Calculator as a bordered split** — 300px input column on `--surface-2`, output on `--surface`. The `<select>` is restyled with two CSS gradients for the arrow, so it stays a real select.
4. **Bars as a three-column grid** (`118px 1fr 78px`) — label, track, value, with the weight printed inside the label (`Proximity ×0.5`). The weights are visible before the number is read.
5. **Table with sticky head and click-to-load rows** — a row is a control: clicking it loads the group into the calculator and scrolls up. `data-key` carries the group.
6. **Method in three equal boxes, then a full-width worked sample** — the formula in a bordered mono block, then a two-column list where the arithmetic sits right-aligned in accent colour on the last line.
7. **Correction notice as a terracotta-bordered block** — the brand-safety fence is part of the design, not a footnote.

## What not to do

- **Do not put a countdown in a coloured pill.** The number is the hero; a pill shrinks it to a badge.
- **Do not add a second accent to the status chips.** Terracotta/teal/amber is a three-state vocabulary; a fourth colour breaks it.
- **Do not drop the rule grid.** The 28px repeating gradient is what makes it read as paper; without it the cream goes flat.
- **Do not use a webfont.** The page must open from disk with no network. Georgia and DejaVu carry it.
- **Do not animate the day-count.** A ticking number reads as a gimmick and re-renders on scroll; it recomputes on load and stops.
- **Do not let the table shrink below 760px.** Horizontal scroll inside `.tbl-wrap` is the mobile answer; a wrapped date column destroys the scan.
- **Do not state a date a source does not carry.** Empty cells with a dashed "Not published" chip are the honest design for the five pending groups.
