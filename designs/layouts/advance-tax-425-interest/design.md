# Ledger of accrual

Frozen reference copy of a design used in a staging build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/advance-tax-425-interest/index.html` (13 December 2026)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page where a **penalty accrues date by date** and the reader has to be able to check each step. The design has one job: make a four-row ladder of small numbers legible, then print the arithmetic underneath it in mono so a professional can audit it by eye. Use it for statutory charges, late fees, penalty schedules, interest clocks — anything where "how much, and from when" is the question.

Do not use it for editorial content, galleries or anything with a photograph. The dotted rules, the mono arithmetic block and the two-column calculator card all imply a page that answers a question with a number.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f4f0e6` | `#121614` | page; pale sand, never white, with a single 1px hairline under the masthead drawn as a background gradient |
| `--surface` | `#fffdf7` | `#1a1f1c` | cards, table body |
| `--surface-2` | `#ece6d7` | `#222824` | table headers, row hover, the total row |
| `--ink` | `#1b1f1c` | `#ece9df` | body |
| `--dim` | `#5f6a62` | `#9aa79f` | deks, hints, source list, table headers |
| `--rule` | `rgba(27,31,28,.16)` | `rgba(255,255,255,.14)` | hairlines, dotted separators |
| `--petrol` | `#14524a` | `#7fc4b4` | the answer figure, the total, links, focus ring |
| `--petrol-soft` | `#dbe7e2` | `#1e2f2b` | the answer panel's gradient head, focus glow |
| `--rust` | `#a4401f` | `#e08a67` | the shortfall, the amount still due, the italic in the headline |
| `--rust-soft` | `#f4e0d6` | `#33231c` | the "still owed" strip, the left rule |
| `--amber` | `#8a6212` | `#dcb35f` | the dashed flag for edge cases (below-threshold, single-instalment) |
| `--ok` | `#2f6b4f` | `#87c6a6` | a cleared row |

Two accents carry the meaning: petrol for what is owed and correct, rust for what is short. Amber appears only in a dashed box, so an edge case never looks like a number. Green is reserved for "met in full" and never decorates.

## Type

- **Display: Iowan Old Style**, fallback Palatino Linotype → Palatino → Book Antiqua → Georgia. `clamp(2rem, 4.6vw, 3.35rem)`, weight 400, line-height 1.04. The italic is reserved for the correction the page exists to make (*3% of the shortfall*). No web font is loaded — the fallback stack is the design, which is what lets the file open from `file://` with no network.
- **Body: Charter**, fallback Bitstream Charter → Segoe UI → Candara → system-ui. 16px/1.55.
- **Figures: system mono** (`ui-monospace` first) with `font-variant-numeric: tabular-nums`, everywhere a rupee figure or a percentage appears — inputs, the ladder, the total, the printed arithmetic. This is what lets two columns line up and lets the reader verify 0.03 × 1,75,000 by eye.
- **Labels: mono, 9.6–11px, letter-spaced .11–.2em, uppercase.** Section labels, table headers, the date stamp row, the safe-harbour note under each rate.

## Structure that worked

1. **Masthead with the correction in the H1.** The italic clause is the whole argument; a reader who scrolls no further has still read the point.
2. **Calculator as a two-column card, inputs left, answer right.** On mobile it stacks inputs-then-answer, which preserves the sequence of the task. The answer panel is tinted from the top so the eye lands on the figure before the form.
3. **One line of breakdown under the big number** ("₹750 at June + ₹2,250 at September + ₹5,250 at December"), so the total is never a black box.
4. **The ladder as a table, not cards.** Four rows, six columns, a thin progress bar under each required figure, and the reason for the rate printed under the rate. This is the element to reuse: a status per date, readable at a glance.
5. **The arithmetic printed in mono underneath.** Intermediate numbers, dotted rules between stages. It is the block that gets quoted and the block a professional checks.
6. **The statute table** restates the same rules as a reference, so the page is useful even if the reader never types anything.
7. **FAQ in `<details>`, first one open.** Keeps the page short for a returning reader and deep for a first one.

## What not to do

- **Do not put the answer in a card of the same weight as the inputs.** The asymmetry (tinted, larger type, left rule) is what makes the page read as an answer rather than a form.
- **Do not add a third accent.** With petrol and rust already meaning "owed" and "short", any decorative colour makes the ladder unreadable at a glance.
- **Do not round intermediate figures.** Print ₹2,25,000, not ₹2.25 lakh; the whole point is that the reader can redo the sum.
- **Do not animate the result.** A figure that counts up invites distrust on a page about a charge. Only the entrance of the answer panel is animated, and only when `prefers-reduced-motion` is not set.
- **Do not load a webfont.** The page must open offline, and the serif fallback chain is part of the look.
- **Do not use emoji or icon boxes in section headers.** Mono labels with a letter-spaced rule do the job and keep the ledger feel.
