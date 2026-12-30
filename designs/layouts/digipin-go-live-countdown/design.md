# The blueprint countdown

Frozen reference copy of the design used in the DigiPIN go-live countdown. Kept so the look survives after the build moves to digipincode-india.

- **Source build:** `builds/tools/digipin-go-live-countdown/index.html` (built 2026-12-30)
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose answer is **a date that is still coming** — a launch, a rule change, a deadline — with a specification underneath it. The reader arrives asking "how long" and stays for "what exactly changes". Use it when the page can put the number in the H1, a four-cell countdown under it, and a calculator that turns a user's own figure into the same unit.

It is the sibling of `rrb-alp-cbt1-cutoff-gap` (a board for a result that has landed) and of `delhi-2026-air-year-report-card` (a ledger for a year that has closed). This one is for the year that has not happened yet: **blueprint, not paper** — a drawing of something under construction.

## Palette

| Token | Dark (default) | Light | Use |
|---|---|---|---|
| `--bg` | `#0d1a24` | `#eef3f6` | ground; a two-scale grid — 128px bold rules over 32px fine rules, at 5–12% accent — reads as a drawing sheet |
| `--surface` | `#152836` | `#fbfdfe` | cards, table body, the input column |
| `--surface-2` | `#1b3242` | `#e9f1f5` | the output panel and table headers — the tinted side is the answer |
| `--ink` | `#e6eef4` | `#0f2532` | body text |
| `--dim` | `#8fa6b5` | `#5a7385` | labels, notes, sources |
| `--rule` / `--rule-2` | `#27404f` / `#37576b` | `#cfdde6` / `#aec3d0` | hairlines, then the heavier rule for borders and inputs |
| `--accent` | `#7fc4e0` | `#1a6f92` | the one structural accent: the number in the H1, links, the verdict bar, the self-test |
| `--amber` | `#e8a33d` | `#9a6410` | the kicker, section numerals, the "done" tag, the go-live row |
| `--accent-soft` | `#17323f` | `#dceaf2` | row hover, `code` chips, the "target" tag |
| `--amber-soft` | `#33280f` | `#f5e9cf` | the go-live row and the caveat box ground |
| `--ok` | `#5fd0a0` | `#1f6b4d` | the passing self-test only |
| `--bad` | `#e58a7a` | `#9b3a26` | the failing self-test only |

Two rules make it work. **The accent is one colour and the amber is a label** — swap them and the page loses its "current" signal. **The grid is the only texture** — no shadows, no gradients, no glow; a blueprint has neither.

## Type

- **Display:** Avenir Next → Segoe UI Semibold → Trebuchet MS → Candara. H1 at `clamp(2.1rem,6vw,3.4rem)`, line-height `1.0`, letter-spacing −0.025em, with the days-left figure in the accent colour and tabular numerals.
- **Body:** Segoe UI → Candara → Gill Sans → Optima → system-ui.
- **Labels, numbers, table heads:** a ui-monospace stack, uppercase, letter-spaced 0.11–0.2em at 9–10.5px. Every figure is tabular.
- **Zero web fonts, zero external requests.** The page opens offline and prints on a blueprint sheet.

## Structure that worked

1. **A one-line top band** — project on the left, date on the right, over a heavier rule. It frames the page as a status board before the H1.
2. **The countdown in the H1 itself** ("92 days to DigiPIN"), then repeated in the first of four cells. One number, twice, is not repetition — it is the page's answer.
3. **Four cells in a 1px-gap grid** — days · cell size · grid capacity · PIN codes today — each with the arithmetic that produced it in the label.
4. **A dated milestone ladder with a status tag per row** (done / announced / target) and the target row tinted amber. The reader can see how much of the plan has actually happened.
5. **A 300px / 1fr calculator with a two-way radio** (3.8 m vs 10 m) — the disputed input is the user's to flip, and the verdict line states the consequence of the flip.
6. **A specification table with the last row tinted** — the ten-level ladder from 1,000 km to 3.8 m, level 10 highlighted as the full DIGIPIN.
7. **The caveat box before the sources**, headed "Three things the headlines get wrong", each bullet a date and an attribution.
8. **A 12-assertion self-test strip** printed on the page under the sources, so the arithmetic is checkable without devtools.
9. **A footer that says what the page is not** — not an official India Post page, date not re-confirmed — before the money path.

## What not to do

- Do not hard-code the days-left figure in prose. It changes every day; it is computed in JS and only the H1 and the first cell show it.
- Do not drop the "not live at checkout" caveat. A countdown page without it reads as an announcement of a launch that has not happened.
- Do not use a second accent. The accent is the number and the link; the amber is the date and the label.
- Do not add a pulsing or glowing countdown. It is a drawing, not a rocket launch.
- Do not use this look for a page with no future date in it. A blueprint with nothing under construction is a decoration.
- Do not print a cell size without saying which source it came from — the two published figures differ by 6.9×.
- Do not ship without the self-test strip; it is the only place a reader can check the arithmetic.
