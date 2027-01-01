# Register grid

Frozen reference copy of the design used in the EPF admin charge calculator. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/epf-admin-charge-calculator/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose answer is **a monthly statutory figure an establishment pays**, and where the second half of the answer is a **running register** — a charge repeated month after month with a total at the bottom. The reader is a payroll manager or an accountant reconciling a return, so the page is drawn as a register sheet on graph paper: a ruled ground, a white sheet, a stamped notification number in the corner, a hero rupee figure, then a month-by-month ledger.

It is the employer-side cousin of the payslip ledger (`designs/layouts/epf-25000-ceiling-calculator/`) and deliberately not the same instrument. That one is a payslip — pale ledger green, horizontal rules, a vermilion accent. This one is a **return**: cool grey-blue ground with a **two-direction** 28px grid, a deep teal accent, and a serif headline where the payslip uses a grotesque. Same family, different paper, so a reader can tell the two pages apart at a glance.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#eceff4` | `#0b1116` | page ground; `linear-gradient(to right …)` plus `linear-gradient(to bottom …)` at a 28px pitch draw the register grid with no image, and it is switched off in dark mode |
| `--sheet` | `#ffffff` | `#111a20` | every panel, table and workline |
| `--sheet-2` | `#f5f7fa` | `#16222a` | the output panel, table heads, selects |
| `--ink` | `#16202b` | `#e6eef3` | body text |
| `--dim` | `#5b6775` | `#8fa1ad` | labels, hints, captions, sources |
| `--rule` / `--rule-2` | `#d3dae3` / `#aab6c4` | `#1f2d36` / `#2f4049` | hairlines, then the heavier rule that outlines the panels and the fact strip |
| `--accent` | `#0e6b5f` | `#4fb9a4` | deep teal — the top rule of the masthead, the stamp, the live input underline, the hero figure, the "+" on a `<details>`, the arrears figure, the tinted proof row. Never used for a verdict |
| `--accent-soft` | `#ddf0ec` | `#123029` | the tinted "administrative charges" row of the bill table and the NDTV row of the proof table |
| `--ok` / `--warn` | `#1e6b4a` / `#8a6a17` | `#6fb894` / `#d9b45e` | the self-test line only |

Two rules that make it work: **the accent is the answer, not decoration** — it marks the stamp, the live input underline, the hero figure, the arrears row and one tinted proof row, and nothing else; and **the grid is a ground, not a border** — the page background is two 1px gradients at a 28px pitch with `background-position:-1px -1px` so the lines sit outside the text column, and it is switched off in dark mode where a faint grid reads as noise.

## Type

- **Display, H1 only:** Georgia falling back to Times New Roman, 700 weight, `letter-spacing:-.015em`, clamped 27–40px. A serif on graph paper is the one deliberate mismatch: it makes the page read as a gazette notice rather than a dashboard. The payslip ledger uses a grotesque here, so the two designs never look alike.
- **Body and everything prose:** IBM Plex Sans falling back to Segoe UI and Candara.
- **Every rupee, every label, every caption:** JetBrains Mono, uppercase, letter-spaced .08–.18em at 9.5–12px, with `font-variant-numeric: tabular-nums` so the register columns do not jitter as you type.
- **No web fonts are loaded.** The stack degrades to Georgia and the system mono, which is what keeps `external_requests: []` true and the page identical offline.

## Structure that worked

1. **A rotated stamp in the corner carrying the notification, not the headline.** "S.O. 6992(E) · w.e.f. 29 Jun 2026" at −3deg, `float:right`, bordered in the accent. It answers "is this real and is it current" in two lines, and it is the only element allowed to look stamped rather than typeset.
2. **A three-line top rule on the masthead in the accent** — the one heavy rule on the page, so the header reads as a letterhead.
3. **A four-cell fact strip joined by `border-right` alone** — no gaps, no cards. Each cell is a number, a mono label and the line that explains it. The strip reads as one instrument.
4. **A 1 : 1.08 input/output split with the answer wider than the question**, the output panel on `--sheet-2` so the eye knows which side is output before reading either.
5. **The hero figure at clamp(40px, 8vw, 62px) in the accent** — the reader's own monthly charge, not a total.
6. **A printed workline under the answer**, with the `max()` written out: `0.50% × ₹3,00,000 = ₹1,500 · floor ₹500 · charge = max(₹1,500, ₹500) = ₹1,500 · 7 months × ₹1,500 = ₹10,500`. Never show a result without the substituted line above it.
7. **A one-sentence verdict that names which rule is doing the work** — the floor below ₹1,00,000, the percentage above it, the ₹75 minimum for a non-functional establishment. It turns a number into a reading.
8. **A register table with a running total column** and a bold total row. This is the shape the retrospective date forces: the reader reconciles month by month, so the page prints month by month.
9. **A proof table of published examples, one row tinted** — the calculator is only as good as the numbers other people printed, and the table says so in five rows.
10. **`details`/`summary` with a "+"/"–" prefix in the accent** for the FAQ, so six answers sit in a third of the vertical space.

## What not to do

- Do not add a second accent colour. The stamp, the underline, the hero figure and the tinted rows are the same teal on purpose.
- Do not swap the serif H1 for a grotesque, and do not swap the grid for horizontal ledger rules — that is the payslip ledger's look, and the two designs must stay distinguishable.
- Do not put the arrears total in a second colour to "make it pop". It carries the accent because it is the answer; nothing else in the register does.
- Do not animate the numbers. A payroll figure that moves reads as a game.
- Do not add a due date, a penalty or a countdown chip. This page computes a charge; a deadline it cannot source is a liability.
