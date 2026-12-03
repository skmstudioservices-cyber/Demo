# Design — Twin-scale instrument

**Source build:** `builds/tools/aqi-scale-checker/index.html` (staging, 3 December 2026)
**Preview:** `designs/layouts/aqi-scale-checker/preview.html` · **Theme:** `theme.css`

A look for pages where two official systems answer the same question and the visitor needs to see *where they diverge*. The page is laid out as a measuring instrument on graph paper: a warm bone ground with a 96 px grid, a serif headline that states the conflict, and two parallel band strips sharing one axis so the disagreement is a shape rather than a sentence.

## Palette

| Token | Light | Dark | Job |
|---|---|---|---|
| `--bg` | `#f4f2ec` | `#11161b` | page ground, carries the grid |
| `--surface` | `#fffefb` | `#1a2026` | panels, tables |
| `--surface-2` | `#efece3` | `#222a31` | inputs, table head, recessed blocks |
| `--ink` | `#16212b` | `#eef2f4` | body text |
| `--dim` | `#5d6a72` | `#95a1aa` | labels, units, secondary prose |
| `--rule` | `#d9d3c5` | `#2b343c` | borders, grid lines |
| `--rule-strong` | `#bdb5a3` | `#3d4852` | band-strip outline, input border |
| `--accent` | `#a55f0e` | `#e29a52` | the gap number, section labels, links |
| `--slate` | `#1e3240` | `#c9d6de` | selected toggle, GRAP tag |
| `--good` → `--sev` | `#2f7d32` `#6f9c1c` `#b58900` `#c2570a` `#a52020` `#6d1414` | lightened | the six AQI bands |

The band colours are a *data* palette, not decoration: they follow the official CPCB and EPA band order (green → yellow → orange → red → maroon) and they always mean the same band. They are desaturated from the official primaries so white micro-labels stay legible on top.

## Type pairing

| Role | Stack | Use |
|---|---|---|
| Display | `"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif` | H1, H2, summary lines |
| Body | same serif, 16px/1.62 | all prose — the whole page is one serif family |
| Data | `ui-monospace,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace` | every number, label, band name, arithmetic line |

Single-family serif with a mono data layer. No webfont is loaded, so the page is byte-identical offline and makes zero network requests. The mono layer is what separates a measurement from a paragraph: `font-variant-numeric:tabular-nums` on every number so digits do not shift as the value changes.

## Structure that worked

1. **Proof strip above the converter.** Two bordered cells with "same city / same hour" between them. The reader sees the conflict before they see the tool, so the tool arrives as the answer to a question already formed.
2. **Two band strips on one shared axis.** Both scales drawn at the same 0–500 µg/m³ scale, one above the other, with a single vertical marker crossing both. This is the whole idea in one object: the colours look alike, the boundaries do not line up. A single strip would have hidden the point.
3. **Band labels inside the bands, dimmed except the active one.** The active band stays at full opacity; the rest drop to 0.34. The eye reads position *and* state without a legend.
4. **The arithmetic printed under each answer.** `201 + (120 − 91) / (120 − 91) × (300 − 201) = 300.0 → 300`. A calculator that shows its working is trusted; one that does not is a black box.
5. **The gap is signed and coloured, not absolute.** `+61` or `−104`. The sign is the insight, so it is the largest number in the strip.
6. **Presets named after their meaning, not their value.** "60 · CPCB standard", "320 · Delhi, 3 Dec 6:41 am". A number alone makes the visitor guess why it matters.
7. **Method block with a 3 px accent left border.** Formula, then weights, then caveats. This is the pattern that makes a converter auditable.

## What not to do

- **Do not drop the grid.** The 96 px graph-paper ground is what makes the panel read as an instrument. On flat grey it is a form.
- **Do not put both scales on separate axes.** If each strip has its own scale, the divergence disappears and the page becomes two widgets.
- **Do not use red for "the bigger number".** Colour belongs to the bands. The accent ochre carries the gap so the two systems never appear to be scored against each other.
- **Do not centre the result cards.** Two equal columns with a shared 1 px divider is the point: they are peers, not a primary and a secondary.
- **Do not animate the marker with anything slower than 180 ms.** It must feel like a needle, not a reveal.
- **Do not put a CTA inside the converter panel.** The number has to arrive unsponsored.
- **Do not shrink the band labels below 9 px.** They are the only legend the strips have.

## Reuse

Any page where two systems, two rules or two years answer one question and the difference *is* the story: old vs new tax slab, pre- and post-revision fee, two carriers' baggage rules, two regulators' thresholds, two editions of a syllabus. Keep the twin-strip device and the printed arithmetic; swap the band palette for whatever the domain's official colour order is.
