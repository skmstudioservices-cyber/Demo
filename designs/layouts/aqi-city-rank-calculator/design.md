# Design — Rank ladder

**Source build:** `builds/tools/aqi-city-rank-calculator/index.html` (staging, 29 December 2026)
**Preview:** `designs/layouts/aqi-city-rank-calculator/preview.html` · **Theme:** `theme.css`

A look for pages whose whole point is *where a number sits among other numbers*. Cold mist ground, navy ink, one crimson accent that belongs to rank 1, and a ladder table where every row carries a proportional bar in its band colour. The reader's own value is slotted into the ladder live and highlighted, so the answer is a position rather than a sentence.

## Palette

| Token | Light | Dark | Job |
|---|---|---|---|
| `--bg` | `#eef1f4` | `#10161c` | page ground, cool mist |
| `--surface` | `#ffffff` | `#171f27` | panels, ladder, method block |
| `--surface-2` | `#e3e9ee` | `#1f2831` | inputs, output cells, bar tracks |
| `--ink` | `#131d26` | `#e8eef3` | body text |
| `--dim` | `#5a6b79` | `#93a3b0` | labels, units, secondary prose |
| `--rule` | `#cfd8e0` | `#2a3540` | borders, table rules |
| `--rule-strong` | `#aebcc8` | `#3d4b58` | input border, stacked-bar outline |
| `--accent` | `#b3301f` | `#e2604c` | rank 1, the "your city" row, verdict rule |
| `--accent-soft` | `#f7e2dd` | `#2e1a16` | verdict box, highlighted row |
| `--teal` | `#1c6b86` | `#6fc0d8` | method block, slider, self-check line |
| `--teal-soft` | `#dbeaf1` | `#152a33` | unused tint, kept for cards |
| `--good` → `--sev` | `#2f7d32` `#6f9c1c` `#b58900` `#c2570a` `#a52020` `#6d1414` | lightened | the six CPCB bands |

The band colours are a **data palette**, not decoration: they follow CPCB's own band order (Good → Satisfactory → Moderate → Poor → Very poor → Severe) and always mean the same band, in the bar, the legend and the station list.

## Type pairing

| Role | Stack | Use |
|---|---|---|
| Display and body | `"Charter","Bitstream Charter","Sitka Text",Cambria,Georgia,serif` | H1, H2, all prose |
| Data | `ui-monospace,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace` | every number, label, band name, arithmetic line |

No webfont is loaded, so the page is byte-identical offline and makes zero network requests. `font-variant-numeric: tabular-nums` on the mono layer so digits do not shift as the value changes. Deliberately a different serif from the `aqi-scale-checker` twin-scale instrument (Iowan/Palatino) so the two AQI tools never read as the same product.

## Structure that worked

1. **Proof strip above the calculator.** Three cells — 269 cities measured, Delhi 333 rank 1, Sasaram 332 rank 2. The reader gets the conflict before the tool, so the tool arrives as the answer to a question already formed.
2. **Four output cells in one row, each with its rule printed under the number.** Band / place of ten / gap to Delhi / drop to the next band. The note line under each value restates the arithmetic in words ("72 points cleaner than Delhi", "points to reach Moderate").
3. **The ladder is the answer.** A real `<table>` with a proportional 0–500 bar in each row, the reader's value inserted as a highlighted `tr.you` row sorted into place. Ties share a rank — the rank column recomputes from the sort, it is not a row index.
4. **A stacked bar for the inside of the average.** Delhi's 59 stations as one horizontal strip; the band matching the reader's input stays at full opacity and the rest drop to 0.28. The legend repeats count and share of 59 per band.
5. **Presets named after the news, not the number.** "Delhi 333", "Sasaram 332", "Noida 261", "Faridabad 208", "120 · Moderate".
6. **The method block prints the formulas and a live self-check.** 24 assertions on load, printed as "24 / 24 checks pass" in the teal mono line.
7. **Snapshot age computed on the page** from a fixed timestamp — the page cannot be mistaken for a live feed.

## What not to do

- **Do not drop the mono layer.** The serif carries the argument, the mono carries the measurement; blurring them turns the ladder into a list.
- **Do not use the accent colour for "the biggest number".** Crimson belongs to rank 1 and to the reader's own row. Everything else is band colour.
- **Do not turn the ladder into cards.** The vertical alignment of bars is the comparison; cards break it.
- **Do not add a fifth output cell.** Four is what a person can hold; a fifth pushes the verdict below the fold on mobile.
- **Do not hide the bar column below 560 px by shrinking it.** Remove it and let the AQI number carry the row — a 4 px bar is noise.
- **Do not animate the inserted row.** It re-renders on every keystroke; any transition makes the ladder feel laggy.
- **Do not put the CTA inside the calculator panel.** The number arrives unsponsored.
- **Do not invent a rank out of 269.** The page ranks only the nine cities the source named and says so; a 269-rank would be a fabricated number.

## Reuse

Any page where the story is *position*: a league table of cities, states, banks or colleges; a percentile check; a salary-band lookup; a fee comparison ladder. Keep the proof strip, the four output cells with printed rules, the ladder table with the reader's row inserted, and the stacked share bar for "what the average is made of". Swap the band palette for the domain's official colour order and swap the nine named rows for the source's own named rows.
