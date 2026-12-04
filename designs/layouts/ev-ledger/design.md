# EV Ledger — a monthly register design

A design for pages that hold a **running number that gets re-issued**: monthly registrations, price ladders, medal tallies, anything where the value changes and the change itself is the story.

- **Source build:** `builds/trackers/ev-ledger/index.html` (live at `/builds/trackers/ev-ledger/`)
- **Frozen:** 2026-12-04
- **Files:** `preview.html` (the whole page, working), `theme.css` (the extracted style block)

## When to use it

Use this when the page's job is to *hold a figure and prove it*. Not for calculators with one answer (use a tool layout), not for explainers (use a guide layout). The tell: the page needs a **read time** beside the number, because the number moves.

## Palette

| Token | Light | Dark | Job |
|---|---|---|---|
| `--paper` | `#f5f2e9` | `#111413` | page ground, warm not white |
| `--paper-2` | `#efeade` | `#161a19` | recessed blocks (formula box) |
| `--surface` | `#fffdf7` | `#1a1f1e` | cards and tables |
| `--ink` | `#141619` | `#ece8dd` | headlines, rules |
| `--ink-2` | `#3c4046` | `#c3c1b8` | body copy |
| `--dim` | `#6b6a62` | `#95968e` | captions, read times |
| `--rule` | `#d9d2c1` | `#2b3230` | hairline rules |
| `--accent` | `#13604d` | `#63c9ab` | the one accent: ledger green |
| `--warn` | `#9d5312` | `#e0a061` | the "this number moved" flag |

One accent only. The green does three jobs — section dots, links, the positive delta — and nothing else competes. Amber is reserved for the single warning concept (a number that has been revised), so it never appears decoratively.

## Type pairing

- **Headlines:** `Iowan Old Style → Palatino Linotype → Palatino → Book Antiqua → Georgia, serif`. Editorial serif at `-0.012em` tracking. Gives the page the register-book feel without a webfont.
- **Body:** `Avenir Next → Segoe UI → system-ui → Helvetica Neue, sans`. Neutral, slightly narrow, reads well at 16.5px.
- **Figures:** `ui-monospace → SF Mono → Menlo → Consolas`, always with `font-variant-numeric: tabular-nums` so columns align.

No webfonts. Everything resolves from the operating system, which is why the build opens offline with zero external requests — a rule that matters more for a tracker than a pretty font does.

## Structure that worked

1. **Masthead as a register, not a header** — name on the left, *read time* on the right, a 2px ink rule under both. The read time is the design's thesis: this page admits its number has an expiry.
2. **Hero: one huge tabular number plus three deltas** — the big figure at `clamp(40px,7vw,64px)` in mono, then a hairline rule, then three small stacked deltas. The deltas carry the context the number cannot.
3. **Revision trail** — three rows, each `timestamp | value | publisher`, the current read tinted with the accent wash. This is the reusable component: any running number can show its own settlement history in three rows.
4. **Calculator panel** — inputs on the left in dashed-rule rows, outputs on the right in solid-rule rows with the figure right-aligned in mono. Two columns above 860px, one below.
5. **Formula block** — recessed `--paper-2` with a 3px accent left border, monospace, one equation per line, the answer bolded. Print the arithmetic, do not hide it behind a tooltip.
6. **Weight table** — six rows, three columns, right-aligned weights. It is the page's honesty device and it costs 40 lines of CSS.
7. **Ledger tables** — `2px solid var(--ink)` on the header rule and on the final row, hairlines between. That double-thick top and bottom is what makes a table read as a ledger instead of a grid.
8. **Pull quote** — serif, `clamp(19px,2.4vw,25px)`, 3px accent border on the left, max `46ch`. One per page.
9. **FAQ as `<details>`** — `+` / `–` in mono, no card chrome, rules only. Keeps the schema-eligible text in the DOM without shouting.
10. **Dark mode via `prefers-color-scheme` only** — no toggle, no saved preference, no flash.

## What not to do

- **Do not put the big number in a card with a shadow and a coloured background.** The number is the hero; the card shrinks it. It sits on the page ground, naked, above the fold.
- **Do not use the accent for positive deltas only.** A delta that fell is not a failure — three-wheelers falling 2.5% is a fact. Amber means *revised*, not *bad*.
- **Do not add a fourth typeface for labels.** The mono already does labels, figures and code. A third family turns the page into a template.
- **Do not animate the big number counting up.** It is a settled figure with a read time attached; a count-up implies live data and lies about it.
- **Do not let the calculator be the first thing.** Trend first, then the number, then the tool. A calculator with no story is a widget; the story is what earns the link.
- **Do not round the small percentages away.** `0.84%` is the entire argument of this page. `~1%` would lose it.

## Reuse

Copy `theme.css`, change `--accent` to the new site's colour, and keep everything else. The two components worth lifting on their own:

- **`.trail`** — the revision trail, for any figure that settles (exam cut-offs, result dates, price prints).
- **`.weights`** — the weight table, for any calculator that needs to show its work.

Pairs badly with: consumer-facing map pages (too editorial), anything needing photography (the palette is paper, not light).
