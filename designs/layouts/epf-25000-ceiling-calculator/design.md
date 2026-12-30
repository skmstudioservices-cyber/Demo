# Payslip ledger

Frozen reference copy of the design used in the EPF ₹25,000 ceiling calculator. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/epf-25000-ceiling-calculator/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose answer is **a rupee figure that arrives on a payslip** — a deduction, a contribution, a reimbursement, a take-home. The reader is holding a piece of paper and checking it against a rule. So the page is drawn as a slip: a sheet on ruled paper, a stamped date in the corner, rows with dotted leaders, money right-aligned in tabular monospace.

It is a cousin of the declaration sheet (`designs/layouts/play-trader-status-checker/`) — the same instinct that a compliance answer belongs on form paper — and deliberately not the same instrument. That one is a scored form with a bar and a deadline clock; this one is a slip with one rupee figure, a stamped date and dotted-leader rows. Pale ledger green `#eef2ec` with bottle-green ink `#12261f` and a single vermilion accent, because the subject is a statutory deduction and the reader is holding a payslip.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#eef2ec` | `#0c1310` | page ground; a repeating-linear-gradient rule every 28px draws the ledger lines with no image |
| `--sheet` | `#ffffff` | `#121c17` | every slip, the tables, the workline |
| `--sheet-2` | `#f6f8f4` | `#18241e` | the output panel, table heads, the `<code>` chip |
| `--ink` | `#12261f` | `#e7f0e9` | body text and the masthead's left rule |
| `--dim` | `#5c6d63` | `#92a79a` | labels, hints, captions, sources |
| `--rule` / `--rule-2` | `#ccd6cc` / `#a9b8ac` | `#26362d` / `#3a4d42` | hairlines, then the heavier rule that outlines the panels and the fact strip |
| `--accent` | `#bf3a1d` | `#e0684a` | vermilion — the stamp, the live input underline, the hero figure, the "+" on a `<details>`, the highlighted table rows. Never used for a verdict |
| `--accent-soft` | `#f7e4de` | `#33201a` | the two marked rows in the EPFO table (old ceiling, new ceiling) |

Two rules that make it work: **the accent is the answer, not decoration** — it marks the hero figure, the live input underline and the two rows the story is about, and nothing else; and **the ledger rule is a background, not a border** — the page background is `repeating-linear-gradient(to bottom, transparent 0 27px, var(--rule) 27px 28px)` at a 28px pitch with the text's 1.6 line-height tuned to sit on it, and it is switched off in dark mode where a faint rule would read as noise.

## Type

- **Display, H1 only:** Bricolage Grotesque falling back to Trebuchet MS and Segoe UI, 800 weight, `letter-spacing: -.025em`, clamped 27–40px. A wide grotesque on a ruled sheet is the one deliberate mismatch: it makes the slip read as a form, not a dashboard.
- **Body and everything prose:** IBM Plex Sans falling back to Segoe UI and Candara.
- **Every rupee, every label, every caption:** JetBrains Mono, uppercase, letter-spaced .08–.18em at 9.5–12px. All money carries `font-variant-numeric: tabular-nums` so the columns do not jitter as you type.
- **No web fonts are loaded.** The stack degrades to Trebuchet and the system mono, which is what keeps `external_requests: []` true and the page identical offline.

## Structure that worked

1. **A rotated stamp in the corner, carrying the date of the rule.** "Ceiling ₹25,000 · w.e.f. 17 Sep 2026" at −3.5deg, `float:right`, bordered in the accent. It answers "is this current" before the eye reaches the subhead, and it is the one piece of the page allowed to look stamped rather than typeset.
2. **A four-cell fact strip joined by `border-right` alone** — no gaps, no cards. Each cell is a number, a mono label and the line that explains it. The strip reads as one instrument.
3. **A 1 : 1.08 input/output split with the answer wider than the question**, the output panel on `--sheet-2` so the eye knows which side is output before reading either.
4. **The hero figure set at clamp(40px, 8vw, 62px) in the accent** — the reader's own 12% deduction, not a total.
5. **A printed workline under the answer.** `12% × ₹20,000 = ₹2,400 · 8.33% × ₹20,000 = ₹1,666 · 3.67% × ₹20,000 = ₹734 · 24% × ₹20,000 = ₹4,800 · old ceiling 12% × ₹15,000 = ₹1,800` in a bordered mono strip. Never show a result without the substituted line above it.
6. **A one-sentence verdict that names the reader's band** — below ₹15,000 no change, ₹15,000–₹25,000 actual wages, above ₹25,000 the cap bites. It turns a number into a reading.
7. **The source's own table next, with the two rows the story is about tinted.** The EPFO FAQ illustration is the proof the calculator is right, and `tr.mark` on the ₹15,000 and ₹25,000 rows does the pointing without a single sentence of commentary.
8. **`details`/`summary` with a "+"/"–" prefix in the accent** for the FAQ, so six answers sit in a third of the vertical space.

## What not to do

- Do not add a second accent colour. The stamp, the underline, the hero figure and the marked rows are the same vermilion on purpose.
- Do not put the EPFO table above the calculator. The reader who wants one number should not scroll through five rows to find the input.
- Do not animate the figure or count it up. A deduction that ticks up reads as a marketing counter; this is a payslip.
- Do not let the ledger-line background run in dark mode — switch it off with the media query.
- Do not print an interest rate, a pension projection or a "you should" line. This design belongs to arithmetic, and one advice sentence breaks the contract the footer makes.
- Do not use this look for a product price or a subscription. A payslip layout under a price reads as a bill from an office.
- Do not ship without the sources list. Every number on the page is someone else's published figure and the reader must be able to check it in one click.
