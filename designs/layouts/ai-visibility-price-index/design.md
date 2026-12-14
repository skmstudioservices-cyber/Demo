# Price ledger

Frozen reference copy of a design used in a staging build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/ai-visibility-price-index/index.html` (14 December 2026)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

Any page whose job is to make a set of prices comparable: vendor comparisons, plan ladders, unit conversions, cost-per-something tables. The design assumes the reader's question is *"what does this cost me at my volume"*, not *"tell me about these products"*, and that they will try to check the arithmetic.

It works because the numbers do the shouting. One dark band at the top, one strip of four figures that overlaps it, then a long ruled table where every rupee figure is monospaced and right-aligned. Use it when you have at least six comparable rows and a real unit to normalise on.

Do not use it for editorial, evergreen explainers or anything without a table — the whole layout is a table with a masthead bolted on.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#faf7f0` | `#101519` | page; warm paper, never white |
| `--surface` | `#ffffff` | `#171e24` | cards, table body |
| `--surface-2` | `#f2eee3` | `#1d262d` | table headers, the formula block, the working strip |
| `--ink` | `#141c24` | `#ece7db` | body |
| `--dim` | `#5d6a75` | `#98a5b0` | deks, hints, the "what this figure is" column |
| `--border` | `rgba(20,28,36,.13)` | `rgba(255,255,255,.12)` | card edges, table frame |
| `--hair` | `rgba(20,28,36,.07)` | `rgba(255,255,255,.06)` | row rules — deliberately lighter than `--border` |
| `--navy` | `#17334f` | `#a9c6e2` | the masthead band, bar fills, source links |
| `--navy-soft` | `#e6ecf2` | `#1b2836` | the "free tier" tag |
| `--gold` | `#a4761d` | `#e0b867` | the winning row, section numbers, the input card's left edge |
| `--gold-soft` | `#f3e6c6` | `#2b2517` | the winning row's fill |
| `--red` | `#96302c` | `#e08b85` | the "short" tag, the spread figure, the weights callout |
| `--green` | `#2c6549` | `#82c1a2` | the "yes, covers you" tag |

Two accents only: navy for structure, gold for the one row that wins. Red and green are state, never decoration. The masthead band is the one place navy goes full-bleed, which is what lets the answer strip overlap it and feel like a card laid on a desk.

## Type

- **Display: Instrument Serif**, fallback Iowan Old Style → Palatino → Georgia. `clamp(32px, 5.2vw, 56px)`, weight 400, line-height 1.03, italic reserved for the phrase carrying the correction (*rupees per 1,000 answers*). No web font is loaded — the fallback stack is the design, which is what lets the page open from `file://` with no network.
- **Body: Public Sans**, fallback Segoe UI → system-ui. 15–17px, line-height 1.55.
- **Figures and labels: system mono** (`ui-monospace` first) with `font-variant-numeric: tabular-nums`. Every rupee figure, every capacity number, every fit score is mono. That is what lets eleven rows of prices line up in a column and lets a reader check ₹5,552 ÷ 3,000 × 1,000 by eye.
- **Section labels** are mono, 11px, letter-spaced `.14em`, uppercase, gold, prefixed `01 —`, `02 —`. They replace icon headers entirely.

## Structure that worked

1. Full-bleed navy band: eyebrow, serif H1, dek. The read date sits in the eyebrow, not in a footnote.
2. Four-cell answer strip pulled up `-40px` over the band with a soft shadow. Answer above the fold, before any table.
3. Input card with a 3px gold left edge — the only card on the page with an accent edge.
4. A dotted working strip under the inputs that reprints the arithmetic with the user's substituted numbers. This is the trust device: it turns a calculator into a receipt.
5. A wide ruled table with a sticky header, `min-width: 880px` inside an `overflow-x: auto` wrapper, a relative bar under each ₹/1,000 figure, and the winning row in `--gold-soft`.
6. Monospace formula block, then a red-left-bordered callout stating the weights in words.
7. Sources table where each row's URL is a plain link and the disagreement is written in the note cell.
8. A "what this page cannot tell you" section, deliberately short. Naming the limits is what makes the numbers believable.

## What not to do

- **Do not put the winning row's gold on more than one row.** The colour means "this is the one"; three gold rows mean nothing.
- **Do not drop the bar under the ₹/1,000 column.** Without it the spread is a number to read; with it the spread is a shape you see.
- **Do not use `--border` for row rules.** The table needs two weights or it reads as a grid of boxes. Hairlines for rows, border for the frame.
- **Do not let the table shrink below 880px** or the note column collapses into unreadable 60-character lines. Scroll it instead.
- **Do not add a third accent for a "recommended" badge.** The fit column already does that job; a badge is the design arguing with its own arithmetic.
- **Do not put a sponsor or affiliate mark in the table.** This layout's only asset is that it looks audited.
- **Do not remove the working strip** to save space on mobile. Stack it; the receipt is the point.
- **Do not swap the serif for a sans H1.** The serif over a wall of mono figures is the whole contrast; without it the page reads as a spreadsheet export.
