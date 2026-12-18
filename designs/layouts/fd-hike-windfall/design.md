# Design — warm ledger paper, one terracotta accent

**Slug:** `fd-hike-windfall` · **Source build:** `builds/tools/fd-hike-windfall/index.html` · **Captured:** 18 December 2026
**Preview:** `designs/layouts/fd-hike-windfall/preview.html` · **Styles:** `theme.css`

A page about a small amount of money has to feel like a receipt, not a dashboard. Warm cream paper, one terracotta accent for anything the reader must act on, sage green reserved for a gain, and monospace numerals so the columns line up the way they do on a bank's own rate card. No webfont, no image, no request — the page opens from a file on a phone with no signal.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--paper` | `#faf7f1` | `#14120f` | Page ground, warm cream — the colour of a printed deposit receipt |
| `--card` | `#fffdf8` | `#1c1915` | Calculator, result cells, panels, tables |
| `--ink` | `#211d18` | `#efe7d8` | Body text, and the background of the answer band |
| `--dim` | `#6d6355` | `#a2957f` | Ledes, labels, source lines |
| `--rule` | `#e2d9c9` | `#332d24` | Every border, the 1px grid inside the result block |
| `--terra` | `#b4441f` | `#e08a5f` | Terracotta: dateline, section numbers, the calculator's top edge, buttons, bar fills — anything live |
| `--terra-soft` | `#f6e3da` | `#2e1f16` | Row hover, bar tracks, the tinted rows' neighbours |
| `--sage` | `#41603a` | `#93b07f` | The gain figure, a positive windfall, the self-test PASS |
| `--gold` | `#8a6a1f` | `#d5b064` | The two rows that actually moved, and the reader's own tenor in the ladder |
| `--red` | `#8f2f1e` | `#e08a7c` | A negative windfall only — used once, in the result cell |

Three accents with three jobs: terracotta means *interact here*, sage means *this is a gain*, gold means *this is the row you came for*. Red never appears except when the new rate is lower than the old one.

## Type pairing

- **Prose:** `"Spectral", "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif` — a screen serif with old-style figures that reads like a printed notice, and degrades to Georgia offline.
- **Figures and labels:** `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`, with `font-variant-numeric: tabular-nums` everywhere a number sits in a column.
- **Scale:** H1 `clamp(28px, 5.6vw, 46px)` at `-0.024em`; body 16.5px/1.62; every label 9–11px uppercase mono at `0.14em`; table cells 13px mono.

The split carries meaning: serif is the page talking, mono is the bank's numbers. A reader can see which is which without reading.

## Structure that worked

1. **Dateline strip** above the masthead — the two banks' effective dates on the left, the page's build date and a "verify before you deposit" line on the right. Provenance first.
2. **Hindi kicker over an English H1.** The search that brought the reader was सावधि जमा; the headline answers in English with three rupee figures in it, so both readers and the snippet are served. The `<em>` on "actually" is the only colour in the headline.
3. **Full-bleed answer band** at `margin: 0 -20px`, four mono cells on the ink ground, the gain cell in sage. It answers before the reader scrolls or types.
4. **Preset row above the inputs** — three buttons, `aria-pressed` state, the active one inverts to ink. A reader who knows nothing about basis points can still get an answer in one click.
5. **Four inputs in one row, one grid, no card-in-card.** Principal gets a number box *and* a slider, because deposit amounts are thought of in round lakhs.
6. **Six result cells on a 1px rule grid** (`background: var(--rule)` on the container, cards on top) — cheaper than six bordered boxes and it never doubles a border.
7. **Tenor ladder with proportional bars above the table.** The bars make the 6.45× story visible in one glance; the table underneath carries the rupees.
8. **Two panels: weights on the left, printed working on the right.** The working strip reprints every substitution, so the page is auditable without opening dev tools.
9. **Self-test line under the panels** — the page recomputes two published samples on load and prints PASS with both figures. If an edit breaks the maths, the page says so in public.
10. **Rate card with the two moved rows in gold**, and a maturity column computed on ₹5,00,000 for comparability. Every table carries its own dated source line directly beneath it.

## What not to do

- **Do not put the Hindi keyword only in a meta tag.** It goes in the visible kicker, because the reader who typed it needs to see it recognised.
- **Do not round the windfall in the result cells.** ₹1,835.69 is the point; ₹1,836 in the headline is fine, ₹1,800 anywhere is not.
- **Do not use a webfont.** This page must open from `file://` with no network. Spectral and IBM Plex Mono are named first and fall back cleanly.
- **Do not add a second dark block.** The ink band works because it is the only one.
- **Do not rank the rate card.** The moment a row is crowned "best", the page is advice and the risk line is broken.
- **Do not animate the bars on scroll.** They fill on input change, once, at 0.35s. A bar that re-animates on every scroll is a decoration pretending to be data.
- **Do not let the mono drop below 10.5px in source lines.** The effective dates are the credibility of the page.
- **Do not use red for a loss of rate on a custom input without saying so.** A custom reader can enter a negative move; the cell turns red and the sub-line says the new rate is not higher. Silence there would look like a bug.

## Reuse

The shell — dateline, Hindi kicker, ink answer band, preset row, six-cell rule grid, ladder with bars, weights panel, printed working, self-test line — is a reusable frame for any *revision* story: a tariff change, a circle-rate revision, a toll slab, a fare hike, a minimum-wage notification. Anywhere the news is "the number moved", swap the arithmetic and the rate card and the page still works. The self-test line is the part worth copying into every calculator in the library.
