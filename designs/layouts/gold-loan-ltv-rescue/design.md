# Rescue sheet

Frozen reference copy of the design used in the gold-loan LTV rescue calculator. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/gold-loan-ltv-rescue/index.html`
- **Preview:** `preview.html` (the whole page, working calculator included)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is to take **two numbers the reader already knows** and print the third one an institution will act on. A gap, a shortfall, a margin call, a difference you have to close. The reader arrives worried, not curious — so the page has to look like a document that already has the answer in it.

It is built for the case where the reader does not trust the number yet. The order answers that: the two inputs, the verdict band, the two options, the arithmetic printed underneath, then the dated sources. Use it when the answer is a rupee figure and the fear is a letter in the post.

Do not use it for a single moving market figure — `Gold tape ledger` (gold-drawdown-clock) already owns the one-big-number layout, and its hero is a drawdown, not a gap.

## Palette

| Token | Light (default) | Dark | Use |
|---|---|---|---|
| `--bg` | `#faf7f2` | `#16140f` | warm paper; one terracotta radial at the top right, nothing else |
| `--surface` | `#fffdf9` | `#1e1b15` | the two hero cards, tables, source card |
| `--surface-2` | `#f3eee4` | `#262218` | recessed card, the printed formula, table header |
| `--rule` | `#e0d8c9` | `#3a3428` | every hairline and input border |
| `--ink` | `#1f1b16` | `#f0e9dc` | body and figures |
| `--dim` | `#6d6558` | `#a3988a` | labels, hints, captions |
| `--accent` | `#c2410c` | `#e08b5b` | kicker, H1 italic, the two Option figures, the rule on the formula block |
| `--accent-soft` | `#f7e6db` | `#33231a` | the two big output rows, the page radial |
| `--safe` / `--safe-soft` | `#4d7c0f` / `#eef4e2` | `#a3c46a` / `#212a17` | verdict band: inside the cap |
| `--warn` / `--warn-soft` | `#a35a12` / `#f7ecda` | `#e0a860` / `#2e2517` | verdict band: just outside the cap; the note's left rule |
| `--bad` / `--bad-soft` | `#9f1239` / `#fbe6ec` | `#e8798f` / `#2f1a20` | verdict band: well outside the cap |

The rule that makes the palette work: **one accent does all the pointing, and the three verdict colours are a traffic light with no other job.** Terracotta is the page's own voice; green, amber and crimson appear only inside the verdict band, so the reader reads the answer before the headline.

## Type

- **Display:** Instrument Serif, weight 400, `clamp(2rem,5.2vw,3.15rem)`, `line-height:1.05`, `letter-spacing:-.015em`, max `20ch`, with the last phrase in italic terracotta. A question headline, so it is set as a serif question and not a sans banner.
- **Body:** IBM Plex Sans, 16px/1.6. Hints at `.74rem` dim, field labels at `.83rem` 600.
- **Labels, figures, formula:** IBM Plex Mono — card numbers (`h2 .n`), kickers at 11px `.19em`, every output figure, and the whole printed formula block at 12.5px/1.85 `white-space:pre`.
- Loaded from Google Fonts with a full system fallback stack in every `font-family`. Offline the page degrades to Georgia and the system mono and loses nothing but the exact serif.

## Structure that worked

1. **Two hero cards side by side, numbered 1 and 2** — inputs left, answer right, both `card--hero`. The reader sees the question and the answer in one screen at desktop width; the grid collapses to one column under 860px.
2. **The verdict band sits above the numbers, not below them.** Tag, one sentence of size, one sentence of what to do next. Three states, three colours, no other use of those colours on the page.
3. **`outs` is a `gap:1px` grid on a ruled background** — the output list reads as one table with hairlines, not six floating cards. The two Option rows get `out--big` and the accent-soft fill; the supporting rows get `out--muted`.
4. **The arithmetic is printed in a `<pre>` under the calculator**, recomputed on every keystroke from the same variables that drive the cards. The reader can redo it by hand, and that is the whole trust argument.
5. **A dated "what moved" table sits between the calculator and the formula** — four rows, date / event / source. It is how a refreshed page stays honest: the reader sees what changed and when.
6. **The cap table uses "what that means in rupees" as its third column** — the slab restated as a concrete loan a reader can compare against their own.
7. **Sources are an ordered list with dates in the text**, not a footnote link farm. Every number on the page traces to one line.
8. **FAQ is `<details open>` on the first item only**, six questions, the `+`/`–` marker in mono accent. It doubles as the snippet surface.
9. **Dark mode is a `prefers-color-scheme` block that redefines tokens only** — no component is styled twice.

## What not to do

- Do not put the verdict below the figures. The reader arrives to find out whether they are in trouble; the band is the first thing they should meet.
- Do not give the three verdict colours any second job. A green "source" tag or an amber "new" pill collapses the traffic light.
- Do not replace the printed formula with a "how it works" paragraph. The `<pre>` block with the live numbers substituted is the trust mechanism.
- Do not round the option figures down. They are printed with `Math.ceil`, because the gap is a minimum, and a reader who follows a rounded-down number will be short.
- Do not add a "best gold loan" comparison, a lender logo strip or a lead form above the calculator. That turns arithmetic into advice.
- Do not drop the as-of date or the rate date from the stamp and the hint. An undated gold price makes the whole page uncheckable.
- Do not animate the verdict band or the hero figures. A counting-up number on a page about a shortfall reads as a sales device.
- Do not let the printed formula scroll the page horizontally on mobile — the `<pre>` has `overflow-x:auto` and keeps `white-space:pre`; do not "fix" it by wrapping the lines.
- Do not use the serif for the numbers. Instrument Serif is the headline only; every figure is mono with `tabular-nums`.
