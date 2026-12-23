# Design — The register sheet

**Source build:** `builds/tools/ai-search-click-loss/index.html` (23 December 2026)
**Preview:** `designs/layouts/ai-search-click-loss/preview.html`
**Theme:** `designs/layouts/ai-search-click-loss/theme.css`

A page whose job is to make eight disagreeing studies comparable had one visual problem: the reader must be able to see that the numbers are *on a grid* and that the grid is honest. So the page is a register sheet — chart paper, ruled columns, tabular numerals everywhere, and a single hard rule under the masthead that separates the claim from the evidence.

## Palette

| Token | Light | Dark | Meaning |
|---|---|---|---|
| `--paper` | `#eef2f6` | `#0d1620` | The chart paper the register is drawn on |
| `--sheet` | `#fbfcfd` | `#131f2b` | Panels and tables lifted off the paper |
| `--ink` | `#0f2233` | `#e7eef4` | Body and rules — a navy, not a black |
| `--ink-dim` | `#4a6172` | `#93a8b8` | Source lines, hints, captions |
| `--rule` | `#ccd8e2` | `#263746` | Every table and panel border |
| `--loss` | `#9b2c2c` | `#e0705f` | Money leaving. The hero figure, every lost-click cell |
| `--band` | `#b0701a` | `#d69a3f` | The measured band, the section numbers, the slider |
| `--keep` | `#1f6f4a` | `#5fb98d` | Money staying. The clicks-kept cell only |
| `--grid` | `rgba(15,34,51,.055)` | `rgba(231,238,244,.045)` | The 26px two-axis background grid |

Three accents, three meanings, and no fourth: crimson is loss, amber is range and control, green is what survives. If a future section needs a colour it does not have a meaning yet, so it gets an existing one or none.

## Type pairing

| Role | Stack | Why |
|---|---|---|
| Display and body | `"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif` | A benchmark table read by a journalist should feel like a printed register, not a dashboard. Old-style serif also survives at small sizes on chart paper |
| Every number, label and source | `ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace` with `font-variant-numeric:tabular-nums` | Digits must align down a column or the comparison is unreadable. The `n` column, the weight column and the rupee cells all share one width |

**Zero webfonts, zero external requests.** Both stacks are system-only, so the page opens offline from a file, which is what the hub requires and what makes the arithmetic checkable on a plane.

## Structure that worked

1. **Masthead with a four-cell stamp strip.** Studies in register / normalised / window range / Google's statement date — the four facts a sceptic checks first, above the fold, before any argument.
2. **A hard 2px rule under the masthead.** It reads as the line between the claim and the register. One rule, no shadow, no card.
3. **The calculator as a two-panel split**, 330px recessed input panel against a fluid result panel, collapsing at 860px. The input panel sits on the darker paper with an inset shadow; the result panel is outlined in full ink weight and carries an inverted header bar. The asymmetry is the hierarchy.
4. **The hero figure at clamp(2.1rem, 5.4vw, 3.3rem) in mono crimson** with a one-line caption underneath, not beside. It is the only element that size on the page.
5. **An 8-cell output grid with hairline dividers** and a third line of 10px mono under every value saying what the value is *not* ("gross, before credit", "after recovery credit"). The note under each number did more for trust than any caveat paragraph.
6. **A working strip in recessed paper** that reprints every substitution line by line. It is the receipt. When the reader changes an input, the receipt changes.
7. **The register table with a sticky inverted header** and a `flag` component (yes / no / partial) that carries its reason in a small mono line inside the same cell. A "No" with no reason looks like an omission; a "No" with a reason looks like a method.
8. **Section labels as a numbered mono rule**: `01` in amber, the label in dim, a 1px ink rule spanning the width. Cheap, and it makes a long page scannable without cards.

## What not to do

- **Do not use straight sample weighting in the visual language.** The page says weights are √n and shows 75.9% for the largest study; a bar chart drawn at raw n would show 76.3% and look identical while being wrong. Any bar drawn from this data must be drawn from the weights actually used.
- **Do not let the hero figure be the only number.** A single rupee figure with no band invites the reader to quote it as a study result. The 1.34–7.20% band cell is not decoration; it is the honesty of the page.
- **Do not put the composite in the same table style as the studies.** It is our arithmetic, not a study. That is why it lives in the calculator panel and the studies live in the register — separate surfaces, separate type weight.
- **Do not add a fourth accent for "neutral".** The first draft reached for a grey-blue chip for the "partial" flag and it read as a fifth meaning. `--band` amber already means "range, not point".
- **Do not centre the calculator.** A centred form on a register sheet reads as a marketing page. Left-aligned inputs with a hard-edged result panel reads as an instrument.
- **Do not use a dark hero band.** The inverted header bar on the result panel is enough contrast; a full-bleed dark hero would have made the crimson figure disappear in dark mode.

## Reuse

The pattern transfers to any page that has to compare published studies with different samples and windows: the stamp strip, the flag-with-reason cell, the receipt strip under a computed figure, and the band cell beside the point estimate. Drop the calculator and it is a benchmark register in six sections. Keep the calculator and it is a tool. The sheet survives either way.
