# Design — "Examination hall" (ap-police-2027-application-clock)

Captured 2026-12-01 from `builds/tools/ap-police-2027-application-clock/index.html`.
Files: `preview.html` (the whole page, working), `theme.css` (the extracted style block), this note.

## When to use it

A page whose job is **a deadline and a number derived from it** — a closing window, a countdown, a fee that ratchets, a seat count that shrinks. The look is a printed examination notice: bone paper, a faint grid, navy ink, one brass accent. It carries three live figures in a strip above the fold and then a calculator, which is the right order for anything time-boxed.

It is a sibling of `aadhaar-fee-clock` (same family of subject) and deliberately not a copy of it: that one is a ledger with a countdown card per service, this one is a notice with a single hero number that the reader's own inputs produce. Use this one when the reader supplies an input; use the ledger when the reader supplies nothing.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bone` | `#f3efe4` | `#101519` | page background, with a 64px grid of `--rule` at 1px — it reads as graph paper, not as decoration |
| `--surface` | `#fbf9f2` | `#161d23` | cards, table body, result-panel rows |
| `--surface-2` | `#eee8d8` | `#1d262e` | inputs, result panel background, table head |
| `--ink` | `#141d26` | `#eae4d6` | body text |
| `--dim` | `#5c6673` | `#9aa4ad` | labels, secondary text, table meta |
| `--rule` / `--rule-2` | `#d8d0bd` / `#c3b99f` | `#2a333c` / `#3b4650` | hairlines, then the heavier border on the calculator and table |
| `--navy` | `#1e3a5f` | `#8fb3d9` | links, the prelims figure, the selected table row tint |
| `--brass` | `#9a6f14` | `#d9ab48` | the one accent: kicker, the hero number, section dots, the "next" timeline node |
| `--ok` | `#2f6b4a` | `#7cba92` | a completed timeline node. Green means done, never "good news" |
| `--shut` | `#8b2a1a` | `#e08b74` | the closing date in the countdown strip — the only red on the page |

Two rules keep it from looking like a dashboard: **brass is used for exactly one number per panel** (the hero), and **red appears once**, on the hard close date. If a third colour shows up, the hierarchy is gone.

## Type

- **Display:** Iowan Old Style, falling back to Palatino, Georgia. The H1 and H2 are serif — this is a notice, and notices are set in serif.
- **Body:** Segoe UI / Candara / Optima. No web font is loaded, so the page keeps its character offline.
- **Data:** JetBrains Mono with a system mono fallback, `font-variant-numeric: tabular-nums`, everywhere a number can change. The hero is 2.6–3.7rem at weight 600 with −0.03em tracking; figures never shift width as inputs change.
- Labels are mono, uppercase, 9.5–10px, letter-spaced 0.14–0.2em.

## Structure that worked

1. **Staging bar above the masthead.** A prototype that does not say it is a prototype is a liability on a government-date page.
2. **Three stamps under the lede** — press-note date, verification date, "vacancies provisional". On a date page the provenance is part of the promise.
3. **A three-cell countdown strip, borderless inside one bordered box.** Close date in red, apply-by in brass, prelims in navy. The reader gets all three before touching anything.
4. **Two-column calculator, inputs left, result right, one shared border.** The result panel is tinted (`--surface-2`) so the eye knows which side is output; on mobile it stacks under the inputs and keeps the tint.
5. **One hero number, not four.** Hours per advertised post is 3.7rem; the five supporting figures sit in a hairline `dl` beneath it. Everything cannot be the headline.
6. **A plain-English verdict line under the hero**, border-left in brass. It says "this pool is a lottery" when the number is small — the page is allowed to have an opinion about arithmetic.
7. **The vacancy table highlights the row the calculator is using.** One class toggle, and it makes the two halves of the page one object.
8. **Timeline with three node states** — done (green fill), next (brass fill), future (hollow). Reading order does the explaining.
9. **The method block is last before the FAQ**, with the formula in a recessed `pre` and each weight named. This is the block an answer engine lifts.

## What not to do

- Do not animate the countdown. A number that ticks on its own reads as a marketing timer; this is a government deadline.
- Do not put the alert signup or an affiliate block above the calculator. The free answer is the trust event.
- Do not let the hero number share the brass colour with any other figure on the page.
- Do not print a competition ratio, a cut-off or an applicant estimate. There is no published source, and the design's authority comes from printing only what is sourced.
- Do not drop the "vacancies provisional" stamp to save a line — the board says the number can change without notice, and so must the page.
- Do not use the grid background on the calculator cards; the grid belongs to the page, the cards sit on it.
