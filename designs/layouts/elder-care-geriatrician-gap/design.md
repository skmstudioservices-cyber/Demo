# Design — Clinical ledger

**Source build:** `builds/tools/elder-care-geriatrician-gap/index.html` · built 13 Dec 2026
**Live preview:** `/designs/layouts/elder-care-geriatrician-gap/preview.html`
**Look:** a printed public-health report, not a dashboard. Cream paper, one deep-teal accent, serif headlines over a sans body, and every number set in tabular figures so columns line up.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f5f2ea` | `#101413` | Page. A warm paper, with a single radial wash of `--accent-soft` behind the header |
| `--surface` | `#fffdf7` | `#171d1b` | Panels, table bodies, stat tiles |
| `--surface-2` | `#faf6ec` | `#1c2422` | Recessed blocks: output cells, the printed-working panel, even table rows |
| `--ink` | `#14171a` | `#ece9e1` | Body text |
| `--dim` | `#5f6360` | `#9aa39d` | Captions, hints, column headers |
| `--rule` | `#ddd5c6` | `#2b332f` | Every border; also the 1px gap trick that draws the stat and output grids |
| `--accent` | `#0c5c50` | `#5ec4ad` | Kicker, section numbers, buttons, the left rule on the working block |
| `--accent-soft` | `#e2efe9` | `#122b26` | Badges, table row hover, the header wash |
| `--warn` | `#9a4b12` | `#d99155` | The numbers that are bad news: shortfall, years to close, caveat rules, the staging stamp |
| `--warn-soft` | `#f7e7d8` | `#2a1d12` | Warning badge fill |

Two accents only: teal for structure, burnt amber for "this is the alarming figure". Nothing else is coloured. The dark theme is a true inversion of the same roles, not a second design.

## Type pairing

- **Display:** `"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif` — H1 and every headline figure. A book face on a public-health page reads as a report, not a SaaS landing page.
- **Body:** `ui-sans-serif,"Segoe UI","Noto Sans","Helvetica Neue",sans-serif` — 16px / 1.62, measured to 66ch.
- **Mono:** `ui-monospace,"SFMono-Regular","JetBrains Mono",Menlo,Consolas,monospace` — kickers, field labels, table headers, and the entire printed working block. Uppercase, 0.1–0.2em tracking at 9.5–11px.

All three are system stacks. That is deliberate: the page must open offline with zero network requests, so no webfont is loaded. The serif/mono contrast carries the hierarchy instead of a custom face.

## Structure that worked

1. **Stat strip as a 1px-gap grid.** `display:grid; gap:1px` over a `--rule` background draws hairline dividers with no borders to double up. Four tiles: ratio, requirement, shortfall, years. Reuse this for any four-number summary.
2. **The printed working block.** A `<pre>` in mono, left-ruled in the accent, that prints all ten steps of the calculation with the actual numbers substituted. This is what makes the page citable — a reader can check every step, and an AI answer can lift a line.
3. **Output cells that carry their own note.** Each figure sits above a one-line caption naming the operation that produced it ("population ÷ benchmark, rounded up"). No number appears without its method.
4. **The disagreement table.** Four published counts of the same quantity, with the definition gap named in a footer row. This is the most reusable pattern in the build: any topic where sources conflict becomes trustworthy when the conflict is the table.
5. **Presets as buttons, not tabs.** "Reset to India", "If the count is 150, not 200", "Apply the 1-per-700 benchmark" — each rewrites the inputs so the reader sees the arithmetic move rather than reading three separate pages.
6. **`<details>` FAQ with a `+` / `–` pseudo-element.** No JavaScript, keyboard accessible, and the answers are in the HTML for crawlers.

## What not to do

- **Do not add a third accent.** Teal is structure, amber is alarm. A third colour makes the alarm ordinary.
- **Do not put the lead form above the arithmetic.** The reader came for a number; a form in the first screen kills the citation and the link.
- **Do not replace the printed working block with a result-only card.** The block is the entire argument for trusting the page.
- **Do not set the big numbers in the sans face.** They lose their authority at display size; the serif is doing real work.
- **Do not use lakh/crore grouping in a table that mixes Indian and international sources.** This build uses international grouping (`560,000`, `112,000,000`) so the ratio matches the headline and the quoted sources; Indian grouping made `5,60,000` read as a different number at a glance.
- **Do not animate the numbers.** No count-up, no pulse. A public-health ledger that moves looks like an advert.

## Reuse

The stat strip, the printed working block and the disagreement table are the three parts worth lifting into any other build. Copy `theme.css` whole and change `--accent` deliberately — one hue, one meaning.
