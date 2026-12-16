# Design — rate card on ruled paper

**Slug:** `sbi-reset-board` · **Source build:** `builds/tools/sbi-reset-board/index.html` · **Captured:** 16 December 2026
**Preview:** `designs/layouts/sbi-reset-board/preview.html` · **Styles:** `theme.css`

A page about a bank's rate revision should look like the notice a bank would nail to a door: ruled paper, a stamp, a table, and one number that is visibly worse than the other. The layout's whole job is to make an asymmetry legible in one glance — 50 basis points against 10 — before the reader types anything.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | `#f3efe4` | `#14130f` | Page ground — warm cream, with a 34px horizontal rule grid at `background-attachment: fixed` and a terracotta radial wash at the top |
| `--surface` | `#fffdf6` | `#1c1a15` | Panels, tables, the readout card |
| `--ink` | `#16140e` | `#efe9dc` | Body text, the 2px masthead rule, the closing footer rule |
| `--dim` | `#6d6455` | `#a2988a` | Ledes, hints, table headers, source lines |
| `--rule` | `#d9cfb8` | `#332e26` | Every border, the 1px gutters inside the strip, pair and sensitivity grids |
| `--accent` | `#a8441e` | `#e0703f` | Kicker, section numbers, the stamp, focus rings, the 3px top edge of the readout, the selected table row |
| `--rise` | `#a02b1c` | `#f0906f` | The hero delta, the "full pass-through" tag, every number that went up |
| `--hold` | `#2f5d3a` | `#7fbf94` | The fixed-rate line and any row that did not move |
| `--wash` | `rgba(168,68,30,.06)` | `rgba(224,112,63,.09)` | Table header fill, row hover |
| `--risewash` | `rgba(160,43,28,.07)` | `rgba(240,144,111,.10)` | The selected row, the caveat block |

Three colours carry meaning and nothing else: terracotta means *this page*, red means *this went up*, green means *this did not move*. No fourth accent, no gradient text, no glow.

## Type pairing

- **Display:** `"Fraunces", Georgia, "Times New Roman", serif` — a variable old-style serif with enough contrast at 2.9rem to carry a hero number. Headline, section headings, the big delta, the answer cells.
- **Body:** `"Newsreader", Georgia, "Times New Roman", serif` — reads at 17px/1.62 without looking like a document.
- **Labels and figures:** `"Space Mono", ui-monospace, Menlo, monospace` at 9.5–11px with `.12–.2em` letter-spacing, uppercase. Every label, every table header, the printed arithmetic block.
- **Fallbacks:** both serif families fall back to Georgia, so the page reads correctly with no network at all. The webfonts are an upgrade, not a dependency — the layout survives with the fonts switched off.

The split is deliberate: serif explains, mono measures. A reader can see which parts of the page are the bank's numbers and which are the page's argument without reading a word.

## Structure that worked

1. **Rotated stamp, absolute top-right** — `transform: rotate(-3.5deg)`, 2px terracotta border, mono, carrying "Repo 6.00% / 4 Dec 2026". It gives the masthead a date without a dateline paragraph, and it collapses to a static inline block under 720px so it never overlaps the headline on a phone.
2. **Four-cell verdict strip above the calculator** — 1px gutters via `display:grid` on a `--rule` background, four cells on a `--surface` background. The story is complete before the reader scrolls or types: 50, 50, 10–15, no change.
3. **Input panel and readout side by side at `1.05fr .95fr`** — the readout is slightly narrower, so the eye lands on the inputs first and the hero number second, which is the order the task happens in. Both collapse to one column at 860px.
4. **The hero delta at `clamp(2.1rem, 5.4vw, 2.9rem)` in `--rise`** — one number, one colour, one line of mono underneath saying what it means. Everything else in the readout is smaller by design.
5. **`2×3` pair grid inside the readout, built from 1px gutters** — six answers without six cards, so the hero number keeps its dominance.
6. **The board table with `position:sticky` headers and `tr.pick` inset-marked** — `box-shadow: inset 3px 0 0 var(--accent)` on the selected row ties the table back to the calculator without a highlight colour that fights the red.
7. **Printed arithmetic block** — mono, `white-space: pre-wrap`, `--accent` left border. Showing the substitutions is the trust move; a calculator that hides its arithmetic cannot be cited.
8. **Sensitivity strip in three cells** — "what moves the number" is a first-class section, not a footnote, because the weights are the honest part of any model.
9. **Caveat block with `--risewash` and a mono label** — the "this is arithmetic, not advice" line gets visual weight equal to the FAQ, not less.

## What not to do

- **Do not animate the hero number counting up.** It reads as a marketing page and it delays the one fact the reader came for.
- **Do not use the `--rise` red for anything that is not a rate increase.** It is the page's only alarm colour; spending it on a heading or a badge empties it.
- **Do not let the board table scroll horizontally on a phone without a visible cue.** The `overflow-x:auto` wrapper works, but a first-column `min-width:150px` is what keeps the benchmark name readable while the figures scroll.
- **Do not put the spread assumption in a footnote.** The board holds CRP constant; if that assumption moves out of sight, every row becomes a claim instead of a calculation.
- **Do not hardcode the prose numbers.** The body copy quotes ₹321 and ₹1,577 at a zero spread; the moment the default spread changes, the prose and the table disagree. Keep quoted figures in the copy and the computed ones in the table, and label which is which.
- **Do not add a fourth font.** Fraunces, Newsreader and Space Mono already cost three requests; a fourth buys nothing.
