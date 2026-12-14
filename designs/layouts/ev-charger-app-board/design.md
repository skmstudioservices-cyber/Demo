# Blueprint board

Frozen reference copy of a design used in a staging build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/ev-charger-app-board/index.html` (14 December 2026)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A comparison board where the reader has to pick one row and act in the next ten minutes: which network, which app, which pump, which counter. The page has to hold a dense table, keep every number inspectable, and survive being screenshotted into a WhatsApp group by someone standing in a car park.

The look is **blueprint**: a light drafting grid, slate ink, one amber accent for labels and one teal for the winning row. It reads as a working drawing rather than a product page, which is exactly the register a price table wants — nobody is being sold to, they are being shown the arithmetic.

Do not use it for editorial or evergreen content. The grid, the numbered method rail and the monospace label system all imply measurement, and measurement with no number in it looks like a template.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#eaeff2` | `#0b151b` | page; a cool drafting grey, never white |
| `--grid` | `rgba(16,34,46,.055)` | `rgba(226,238,242,.045)` | the 26px background grid, both axes |
| `--surface` | `#fdfefe` | `#101e26` | cards, table body |
| `--surface-2` | `#f4f7f8` | `#0d1a21` | the input column, sticky table headers |
| `--ink` | `#10222e` | `#e2eef2` | body and headline |
| `--dim` | `#5a6b75` | `#8fa4ae` | deks, hints, notes, source list |
| `--rule` | `#cfd9de` | `#22343d` | hairlines |
| `--rule-strong` | `#9fb0b9` | `#334a55` | header rule, input borders |
| `--accent` | `#b45309` | `#e08a3c` | amber: kicker, method numbers, focus ring, step markers |
| `--accent-soft` | `#f6e7d4` | `#2a1c10` | inline code, row hover |
| `--teal` | `#0f6b63` | `#5ec8b8` | the answer: cheapest row, winning KPI, links |
| `--teal-soft` | `#dcefe9` | `#0e2724` | the cheapest row's fill, "verified" tags |
| `--warn` | `#8a3d12` | `#e08a3c` | the flag box, "unverified" tags |

Two accents only: amber for the apparatus (labels, numbers, steps), teal for the answer. The teal never decorates — if a row is teal, it won.

## Type

- **Display: Georgia**, fallback Iowan Old Style → Times New Roman. `clamp(1.9rem, 4.6vw, 3.05rem)`, weight 400, line-height 1.06, letter-spacing −0.02em, max-width 20ch. A serif headline over a monospace table is the whole trick: it stops a data page from looking like a dashboard. No web font is loaded, so the fallback stack *is* the design — that is what lets the page open from `file://` with no network.
- **Body: Segoe UI**, fallback Gill Sans → Verdana. 16px/1.62.
- **Labels, table numbers, every rupee figure: system mono** (`ui-monospace` first) at 9.5–12px with `letter-spacing: .11em` and `font-variant-numeric: tabular-nums`. The mono label is what makes the page feel drafted rather than styled.
- **Big figures** use the display serif, not mono — 2–2.9rem, tabular numerals. Two families, two jobs: serif for the number that is the answer, mono for the column you check it against.

## Structure that worked

1. **Kicker → H1 → subhead → KPI strip.** Three KPIs in a single ruled strip, not three floating cards. The strip is bounded top and bottom by a hairline and split by vertical rules, so it reads as a data header on a drawing, not as marketing tiles.
2. **The two-column board.** A 290px control column in `--surface-2` against a white results column, divided by one hairline, inside a single bordered panel. The controls never scroll away from the table on desktop; on mobile the grid collapses to one column and the inputs sit above the answer.
3. **Headline result row above the table.** Four figures — energy, cheapest, spread, minutes — before the ranked list. The reader gets the answer before they get the table, which is what makes the page usable at a plug with one hand.
4. **Ranked table with the winner filled, not badged.** The cheapest row is `--teal-soft` and bold. No trophy, no icon. Fill does the work.
5. **Numbered method rail.** A left border on each `<li>` with a circled counter marker pulled into the margin. It reads as a calculation sheet and makes the formula inspectable without a second page.
6. **Side-by-side disagreement cards.** When two sources conflict, two cards of equal width, each with its own source line, then one flag box that says what not to do with the numbers. Never a merged figure.
7. **`<details>` FAQ.** Six questions, `+` / `−` markers in mono, one hairline each. Keeps the long tail on the page without lengthening the scan.

## What not to do

- **Don't add a third accent.** Amber + teal is the whole system. A red "danger" row or a green "cheap" row breaks the rule that teal means *this one*.
- **Don't fill the grid background with colour.** It is 5.5% opacity. Above about 8% it competes with the table rules and the page looks dirty in dark mode.
- **Don't put a shadow on the table.** The panel has the shadow; the table sits flat inside it. Two elevation levels is one too many.
- **Don't centre the KPI strip.** Left-aligned figures with right-hand rules are what make it read as a technical header.
- **Don't let a cell wrap into two lines of different widths.** `tabular-nums` plus `white-space: nowrap` on numeric cells, or the columns stop lining up and the whole drafting conceit collapses.
- **Don't animate the result.** A count-up on a rupee figure invites the reader to distrust it. The number changes instantly when an input changes, and that is the only motion the page needs.
- **Don't reuse it for prose.** A 900-word article in this frame reads as a form nobody filled in.
