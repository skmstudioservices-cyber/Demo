# Design — The survey sheet

**Source build:** `builds/tools/local-search-click-share/index.html` (23 December 2026)
**Preview:** `designs/layouts/local-search-click-share/preview.html`
**Theme:** `designs/layouts/local-search-click-share/theme.css`

A page whose whole argument is a *split* needs one visual that carries it: a single horizontal bar, half solid, half hatched, redrawn as the reader types. Everything else on the page is a ledger around that bar — ruled rows, printed numerals, sources on every line. The look is a land-survey sheet: mineral paper, a faint two-axis grid, near-black ink rules, and three accent colours with exactly three meanings.

## Palette

| Token | Light | Dark | Meaning |
|---|---|---|---|
| `--ground` | `#eceee5` | `#111816` | The survey paper the grid is printed on |
| `--sheet` | `#fbfcf6` | `#182120` | Panels, tables, calculator body |
| `--sheet-2` | `#f2f4ea` | `#1f2a27` | Recessed side of a panel, table headers |
| `--ink` | `#16211c` | `#e9eee5` | Body text and the hard rules |
| `--dim` | `#5c6a61` | `#a0ada4` | Sources, hints, captions |
| `--rule` | `#cfd6c6` | `#2c3833` | Row rules |
| `--rule-hard` | `#a9b3a3` | `#42514a` | Panel borders, section rules |
| `--signal` | `#9e2f26` | `#e08a7c` | **Exposed.** The loss figure, the hatched segment, section numbers |
| `--hold` | `#2f6b46` | `#82c296` | **Protected.** The solid segment, the clicks kept |
| `--map` | `#1f5470` | `#7fb3cd` | Links, method block, slider |
| `--amber` | `#8a6512` | `#d5ab55` | Reserved for snapshot or flagged data (unused on this build, kept in the theme) |

Three accents, three meanings, no fourth. Red never decorates; it only marks something being lost.

## Type pairing

- **Display:** `Georgia, "Iowan Old Style", "Times New Roman", serif` — headlines only, tight tracking (`-.024em`), line-height 1.03. The serif is the surveyor's hand.
- **Body:** `"Segoe UI", "Helvetica Neue", Arial, sans-serif` at 16px/1.62.
- **Numbers:** `ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace` with `font-variant-numeric: tabular-nums` on every figure, every table cell and every input.

No web fonts, no CDN: the page must open from a filesystem with no network. The pairing survives that constraint because Georgia and the system sans are the two fonts every desktop already owns.

## Structure that worked

1. **Masthead, then the number.** A 2.5px ink rule under the masthead separates the claim from the evidence — the same job a hard rule does on a paper form.
2. **The split bar.** Two segments in a 64px rail with a 1.5px ink border. The protected segment is a flat tint; the exposed segment is a 135° hatch, so it reads as *texture* rather than *colour* — legible in greyscale and in both themes. Widths are set by `flex-basis` from JS, with a 0.35s transition so the reader sees the bar move when they change an input.
3. **One bordered calculator, two columns.** Inputs left with a hard divider, computed values right on the recessed surface. The border does the grouping; no nested cards, no shadows inside.
4. **Ruled output rows.** `display:flex` with `border-bottom: 1px dotted` — a form, not a dashboard. The single largest output (clicks at risk per month) gets 22px type and nothing else does.
5. **Proportional bars in the evidence table.** A 7px `span` at the measured percentage inside the cell. Five studies that disagree become one glance.
6. **Method as a code block with weights as a definition list.** The weight list is the trust mechanism: if the reader can see 9.71% / 14.11% / 76.18%, they can redo the sum.
7. **A dark CTA band using `--ink` as background.** The only inverted block on the page, so the money step is unambiguous.

## What not to do

- **Do not fill the split bar with a flat colour on both sides.** The hatch is what makes the exposed half feel like a defect rather than a category.
- **Do not add a fourth accent.** Amber is in the theme for future builds that need a "snapshot data" flag; this page never uses it.
- **Do not put the computed numbers in cards.** Cards make eight outputs look like eight separate facts. One ruled column makes them look like one calculation, which they are.
- **Do not centre the hero.** The exposure figure sits left, the bar sits right, and the asymmetry is the point — a centred hero would read as a marketing page.
- **Do not load a font from a CDN.** The build has to open offline; a failed font request shifts every layout.
- **Do not drop the band.** Printing a single exposure number instead of the 22.6–37.4% band would be the one dishonest simplification available on this page.

## Reuse

The split bar plus ruled-output calculator is a shape for any page that divides one quantity into a protected part and an exposed part: insured vs uninsured, covered vs excluded, sanctioned vs unsanctioned, organic vs paid. Take `theme.css` whole, keep the two `.split-seg` classes, and change only the labels.
