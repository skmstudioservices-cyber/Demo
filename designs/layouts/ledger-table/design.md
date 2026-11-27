# Ledger table

Frozen reference copy of a design used in a shipped build. Kept so the look survives after the build moves to its real site.

- **Source:** `ideas/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A library or index: many records, each with a score and a one-line reason, where the reader scans and filters rather than reads. Good for ideas, audits, changelogs, comparisons.

## Palette

Darker, cooler and more institutional than the calculator: `--accent: #1f5c4a` (deep green) with `--warn: #a35a12` for parked items. The green reads as "reference", the amber as "not now".

## Type

System sans for the table, `ui-monospace` for every number, score and label. No serif — this page is a tool, not an essay.

## Structure that worked

1. Header with a stat strip: total, parked, weak, worth reviving.
2. Controls row: search input, segmented verdict filter, sort select, live count.
3. Sticky `<thead>`, alternating row tint, hover highlight in the accent tint.
4. Each row: title link, verdict pill, score, revival, hours, and the fix line in dim text.
5. The data is embedded as a JS array — no fetch, no build step, works offline.

## Do not

- Paginate it. Filtering 60 rows client-side is instant and the scroll position is part of the mental model.
- Hide the fix line on mobile; it is the reason the row exists.
