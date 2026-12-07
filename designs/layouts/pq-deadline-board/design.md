# Ledger teal deadline board

Frozen reference copy of the design used in the post-quantum deadline board. Kept so the look survives after the build moves to skmtools.

- **Source build:** `builds/trackers/pq-deadline-board/index.html`
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is to **hold a set of dated obligations side by side** and then let a reader find the one that applies to them. The reader arrives with a vague worry ("are we late?") and leaves with a number and a date. The page is a ledger: rows, weights, days remaining, arithmetic on the page.

It is the **dated-board** sibling of `india-pq-readiness` (graphite console, six weighted inputs, one score) and `p256-certificate-clock` (blueprint paper, two computations). Use this one when the *content* is a table of external deadlines with different levels of authority — binding, vendor behaviour, national roadmap, a company's promise — and the reader's own profile is what selects the rows.

## Palette

| Token | Value | Use |
|---|---|---|
| `--bg` | `#f4f2ec` | page ground — warm bone, light-first. This is the first light-ground build in the security cluster; the rest are dark |
| `--surface` / `--surface2` | `#fffdf7` / `#faf7ee` | panels, then the result tiles and the printed arithmetic, so the working reads as paper rather than as a code block |
| `--ink` / `--dim` / `--faint` | `#191c19` / `#6b6f66` / `#96998f` | body, secondary prose, mono labels |
| `--rule` / `--rule-strong` | `#ded8c9` / `#c9c1ad` | hairlines on every row, then panel and input outlines |
| `--teal` / `--teal-soft` / `--teal-deep` | `#0d5f5a` / `#dceae7` / `#08423e` | the structural colour: kicker square, active segment, roadmap chip, the big numbers. `--teal-deep` is reserved for figures so they read darker than the chrome |
| `--brick` / `--brick-soft` | `#a33a22` / `#f5e2dc` | only two jobs: the "unpublished" chip and the alert state on the certificate tile and verdict bar. Never decoration |
| `--ochre` / `--ochre-soft` | `#8a6a1c` / `#f3ead2` | the `voluntary` chip, and nothing else |
| `--indigo` / `--indigo-soft` | `#2b4a86` / `#e2e8f4` | the `browser` chip, and nothing else |

Four rules hold it together: **one structural colour (teal) and three status colours that each mean exactly one thing**; **every number is mono and tabular**, so two runs line up digit for digit; **the kind chips are the only place a status colour touches a row**, which is what keeps an eight-row table readable; and **the dark mode is a tint of the same warm ground**, not a separate theme — the tokens flip, the structure does not.

## Type

- **Sans:** system UI stack for prose and headings. Headings at `-0.027em` tracking, weight 600, `clamp()` between 1.75rem and 2.75rem. Max width 24ch on the H1 so it breaks into three lines rather than five.
- **Mono:** `ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace` for every number, every label, every chip, the printed arithmetic and the footer. `font-variant-numeric: tabular-nums` is set on every figure.
- **The pairing is the argument:** prose in sans reads as explanation, figures in mono read as record. A reader who skims sees only the mono column and still gets the story.

## Structure that worked

1. **The number in the headline, not the noun.** "…arrives 1,022 days before the date you were told about" beats any headline containing the phrase "post-quantum". The arithmetic in the H1 is what makes it quotable.
2. **Hero split 1.15 / 0.85.** Left: one giant count ("0 of 5") with its label. Right: six board facts as a dotted-rule list, each a number. Two different densities in one block, no cards.
3. **The rail as a grid, not a table.** `104px | 1fr | 74px | 62px` — date, description, days, chip. A real `<table>` would have forced column widths and a scroll bar on mobile; the grid collapses to two columns under 760px with the days and chip dropping under the text.
4. **Results as six equal tiles on a 1px gap background.** `display:grid` with `gap:1px` on a `--rule` ground gives hairline dividers with no borders to reconcile. Six is the right number: three across on desktop, two on mobile, never one.
5. **The working printed below the result, always visible.** `white-space: pre-wrap` in mono, with `<span class="hl">` on the answer in each line. This is the part that makes the page citable — a reader can screenshot one block and it is self-evident.
6. **Chips carry the epistemic status.** `browser` / `roadmap` / `voluntary` / `binding` / `unpublished` on every row means the reader can see at a glance that nothing here is a rule yet. The colour is doing argument work, not decoration.

## What not to do

- **Do not reuse this palette for a second security build.** `india-pq-readiness` is graphite and saffron, `p256-certificate-clock` is blueprint, this is bone and teal. Four dark consoles in a row is how a cluster starts looking like one page.
- **Do not put the weights in the interface without saying where they come from.** `0.9` for a browser behaviour and `0.6` for a roadmap milestone are this page's judgement, not anyone's standard. They are labelled in the panel header and must stay labelled.
- **Do not let the verdict bar shout.** It is a 3px left border and a tinted background, no icon, no uppercase, no exclamation. The page is about dates, and dates do not need exclamation marks.
- **Do not add a second accent for the CTA.** There is no button on this page, deliberately: the action is reading your own chain, not clicking a form. The only links are sources and the two sibling tools.
- **Do not use the brick red for a "bad" score.** It marks exactly one thing — a date nobody has published. If it starts appearing on ordinary rows it stops meaning that.
- **Do not animate the countdown.** A ticker would imply a live feed; the board is a dated record, refreshed by a human, and it should look like one.

## Reuse notes

The rail + six-tile result + printed-working pattern transfers to any dated-obligation page: tax instalment ladders, exam submission clocks, compliance deadlines, tender closing dates. Change the row data and the weights, keep the four-part structure (hero count, rail, tiles, printed arithmetic). The `theme.css` is the whole style block; the only build-specific parts are the `.ev` grid template and the chip colour map, both of which are data-driven.
