# Bullion ledger

Frozen reference copy of the design used in the gold chain true-cost calculator. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/gold-chain-true-cost/index.html` (built 2026-12-22)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose answer is **a bill** — a total the reader is about to pay, built from lines they can each check. Use it when the argument is that a headline number is not the real number, and when the reader's next move is to walk into a shop or open a second tab and compare. It suits prices, fees, quotes and tariffs.

It is not for a page whose answer is a single ratio (use `ai-baseline-benchmark`) or a checklist (use `aadhaar-document-rule-checker`). Here the receipt is the product.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f6f2e9` | `#12130f` | page ground; a 48px vertical rule grid at ~55% of the rule colour gives it the feel of ledger paper |
| `--surface` | `#fffdf7` | `#1a1c17` | the input panel, the table, the formula block |
| `--surface-2` | `#efe8d8` | `#22251e` | the receipt and table headers — the tinted surface is what says "output side" |
| `--surface-3` | `#e4dbc6` | `#2b2f26` | reserved for the empty part of any progress bar |
| `--ink` | `#14181f` | `#efe9da` | body text and the total rule |
| `--dim` | `#6a6255` | `#a09884` | labels, hints, sources |
| `--rule` / `--rule-2` | `#e2d9c6` / `#cbbfa4` | `#2e3128` / `#454a3c` | hairlines, then the heavier border on inputs and panels |
| `--gold` | `#a8761c` | `#d6a751` | the kicker, making charges in the bar, the `+` on a closed question |
| `--navy` | `#1e3a5f` | `#93b3da` | structure: gold in the bar, the italic in the H1, the formula rule, links |
| `--bad` | `#8f2b1c` | `#e69281` | the buyback block and the day-one loss column |
| `--ok` | `#2c6a4c` | `#86c5a1` | declared, unused on this page — kept so the palette transfers |

Three rules. **Navy is gold, gold is labour** — never swap them, because the whole page is the difference between those two blocks. **Red appears once**, on the buyback and the loss column, so it always means "money that does not come back". **The top rule is two-tone**, 62% navy and 38% gold, and it is the only decorative element.

## Type

- **Display:** Iowan Old Style, falling back to Palatino Linotype, Palatino, Book Antiqua, Georgia. The H1 runs `clamp(2rem,5vw,3.2rem)` at line-height 1.04 with a single italic clause in navy; the hero per-gram figure is the same face at `clamp(2rem,6vw,2.9rem)`.
- **Body:** Charter, Bitstream Charter, Cambria, Georgia — a serif body, deliberately, because a serif bill reads as a document and not as a dashboard.
- **Every number, label and total:** ui-monospace with `font-variant-numeric: tabular-nums`. Money is never set in the serif face.
- **No webfonts at all.** The page must open offline and print, so the stacks degrade to Georgia and the system mono. This is a deliberate constraint of the build, not an oversight.

## Structure that worked

- **The rate stamp under the H1** — three purity quotes plus the source date in one ruled band. It answers "where did this number come from" before the reader scrolls.
- **Input left, receipt right**, with the receipt tinted. The reader never wonders which side is theirs.
- **The receipt ends in one number, then repeats it as the hero** at display size, with a caption that does the subtraction in words ("₹1,804 above the rate the jeweller quoted"). The same figure twice is what makes it quotable.
- **The buyback block is a separate red footer on the receipt**, not a line item — because it is a different question, asked at a different time.
- **One stacked bar, four segments, live.** Navy is gold. This is the screenshot.
- **A sweep table that recomputes with the inputs** rather than being a static list: the same page proves the point four ways.
- **The formula printed in mono as an appendix**, before the notes. A page that shows its arithmetic gets cited; one that asserts it does not.
- **FAQ as `<details open>` on the first item** — the first question answered without a click.

## What not to do

- Do not add a second accent. The bar's third segment already uses a muted olive because it sits between navy and gold; a fourth hue breaks the reading.
- Do not put the buyback figure inside the receipt's main column. It reads as a discount if it sits with the other lines.
- Do not use gradient text or glow on the hero number. The face is doing the work.
- Do not load a webfont for the display face, however good it looks. The offline promise is part of the product claim, and the Georgia fallback is the reason the page still reads as a document on a plane.
- Do not format money with western grouping. `₹1,07,914` is the number an Indian reader recognises; `₹107,914` costs the page its credibility in the first line.
- Do not let the receipt's numbers wrap. Every amount cell is `white-space: nowrap` for a reason.
