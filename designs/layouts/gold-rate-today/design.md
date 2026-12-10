# Invoice ledger (warm paper, serif headline, one cranberry for the loss)

Frozen reference copy of the design used in the gold round-trip build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/gold-rate-today/index.html`
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is to **price one transaction from both ends** — a bill and its refund, a quote and its rejection, a deposit and its forfeiture. The page is shaped like a shop document: a header with a ruled double line, a two-part hero that reads like a till receipt (what you pay on the left, what comes back on the right), then a panel of inputs above a two-column invoice whose second column is entirely subtraction.

Reach for this when the finding is a **gap**, and the gap is best shown as a bill with a red tail rather than a chart. It is warmer and more document-like than the `assay slip` design, which argues from a distribution; this one argues from a single invoice. Use it when there is one headline figure that only exists because two other figures were subtracted.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f7f1e4` | `#15120e` | page ground, under a faint 340 px gold wash at the top |
| `--slip` | `#fffdf7` | `#1c1813` | every panel, hero, table body |
| `--recess` | `#efe6d4` | `#241f18` | the right half of the hero, disclaimer block — one step down, never a new hue |
| `--ink` | `#171310` | `#f3ebdd` | body text, the ruled header line |
| `--ink2` | `#453b30` | `#cfc3ae` | standfirst and lede paragraphs |
| `--dim` | `#7a6d5c` | `#9b8e7b` | labels, timestamps, source lines |
| `--rule` | `#ddd0b8` | `#332b21` | hairlines, table rows |
| `--rule2` | `#c9b995` | `#4a3f31` | panel borders, input borders, the dashed hero divider |
| `--gold` | `#8a6414` | `#d5a44a` | the single structural accent: kicker, section numbers, `h1 em`, focus ring, blockquote rule |
| `--gold-soft` | `#f0e3c4` | `#2e2517` | method note fill, pill background |
| `--loss` | `#9c1f1f` | `#e88b80` | the money that does not come back — the hero figure, the loss rows, the alert note |
| `--keep` | `#2f6350` | `#8ec7ae` | the money that does come back, and only that |

Two rules that make it work: **gold is structure, cranberry is the finding**, and there is no third accent. Green appears exactly once, as the left-hand segment of the keep/loss bar, and nowhere else on the page.

## Type pairing

- **Display and hero numbers:** `"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif` at weight 400. Serif at large size, never bold — the invoice metaphor collapses if the headline shouts.
- **Body:** `"IBM Plex Sans","Segoe UI",system-ui,-apple-system,sans-serif` at 16/1.62.
- **Every figure, label and eyebrow:** `"IBM Plex Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace` with `font-variant-numeric: tabular-nums`, so the invoice columns line up when the numbers change.
- Scale: H1 `clamp(1.9rem,4.6vw,3.05rem)` at `-0.015em`, `max-width:24ch` so it breaks in two lines; hero figure `clamp(2.2rem,5vw,3.2rem)`; H2 `clamp(1.35rem,2.6vw,1.75rem)`; eyebrows 10.5 px with `.18em` tracking.

All three stacks are system fonts. No web font is loaded, which is what lets the page open offline and hold its shape in a screenshot.

## Structure that worked

1. **Kicker + H1 + standfirst + a ruled stamp line** carrying the capture time, the publisher and the fee date. The stamp is the credibility block and it belongs above the fold, not in a footer.
2. **Two-part hero, no gap between the halves.** Left: the published rate, plain. Right: the computed loss, in cranberry, with the break-even percentage underneath. The dashed vertical divider reads as a perforation.
3. **Inputs left, output table right**, both inside one panel, with the six-line bill on the left and the subtraction on the right. The keep/loss bar sits under the subtraction as a 9 px two-segment strip — enough to see, too small to become a chart.
4. **A board that recomputes with the reader's inputs.** Six cities, the loss column identical in every row. The sameness is the argument, and it only lands because the table re-renders when an input changes.
5. **A dated correction block** (`.note.alert`) for the one figure that moved. Cranberry, because it is a finding about someone else's stale number.
6. **Method as monospace algebra on the page**, not in a footnote.
7. **FAQ in `<details>`**, first one open, so the page has a scannable question shape without a wall of text.

## What not to do

- **Do not put a chart in the hero.** The whole point is that one figure is produced by subtraction; a chart invites the reader to read a trend that is not there.
- **Do not let the loss colour leak.** Cranberry on the hero figure, the loss rows, the alert note, and the right-hand bar segment. Nowhere else. The moment a second red element appears, the reader cannot tell which number is the finding.
- **Do not bold the serif display type.** Palatino/Iowan at 700 turns the invoice into a poster.
- **Do not hide the inputs below the output.** If the table renders before the reader can see what drives it, the page looks like a claim instead of a calculation.
- **Do not add a fifth panel of prose.** Six sections is already the ceiling; a seventh turns a tool into an article with a widget in it.
- **Do not use emoji or icon fonts for the loss.** A minus sign and a colour do the job.

## Source build

`builds/tools/gold-rate-today/` — spec in `spec.md`, publish-ready draft in `draft.md`, manifest in `meta.json`. Built 10 December 2026.
