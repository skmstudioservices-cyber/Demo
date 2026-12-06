# Answer sheet (cream ruled paper, green-and-rust bubble strip, serif score in the margin)

Frozen reference copy of the design used in the IBPS attempt-budget build. Kept so the look survives after the build moves to examstatus.

- **Source build:** `builds/tools/ibps-december-attempt-budget/index.html`
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose subject is **a score made of right and wrong answers** — an exam paper, a test, a marking scheme, a pass/fail checklist, an audit with deductions. The design works because the visual is the arithmetic: the reader sees the green-to-rust ratio before reading a single number, and the number then agrees with what they saw.

Do not use it for a page that computes money. The answer-sheet metaphor reads as a test, and a fee or an EMI printed on an exam bubble sheet looks like a mistake.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f7f3e9` | `#141816` | page ground — warm cream, ruled with a 32px repeating gradient at 2.8% ink |
| `--paper-2` | `#efe9da` | `#1b201d` | table head, inline `code`, formula block — one step darker, same hue |
| `--card` | `#fffdf6` | `#1f2521` | panels; the card must read as paper on paper, not as a tile |
| `--ink` | `#17231d` | `#eeeade` | body text and the 2px rules under the masthead and above the footer |
| `--dim` | `#6a7069` | `#98a096` | labels, hints, captions, the working |
| `--rule` | `#ded5c1` | `#2d3531` | hairlines; `--rule-2` at `#c8bda4` / `#3b453f` for the heavier ones |
| `--green` | `#2f6b4f` | `#6fb98d` | correct answers, positive verdicts, the reader's point on the curve |
| `--rust` | `#b4462a` | `#e0765a` | wrong answers, negative verdicts, the break-even marker |
| `--amber` | `#a97c14` | `#d9ad4a` | the in-between verdict, and the highlighter behind the lede sentence |

The two accents are the two outcomes. Green never appears on a wrong answer and rust never appears on a correct one — that discipline is what makes the strip readable at a glance.

## Type pairing

| Role | Stack | Notes |
|---|---|---|
| Display | `"Iowan Old Style", Charter, Georgia, "Times New Roman", serif` | H1, H2, the hero number. Set at 400 weight, tight tracking (−0.018em), line-height 1.02. A serif on a cream ground is what makes it read as a printed paper rather than a dashboard. |
| Body | `"Bricolage Grotesque", "Trebuchet MS", "Segoe UI", Candara, sans-serif` | labels, prose, table cells. Trebuchet is the deliberate fallback — it is on every Windows and macOS machine and has more character than the system stack. |
| Figures | `"JetBrains Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace` | every number, every label, the working block. `font-variant-numeric: tabular-nums` on anything that changes as a slider moves, so digits do not jitter. |

No webfont is loaded. The page has to open offline and compute, so the type is chosen to be present on the machine rather than fetched.

## Structure that worked

1. **Masthead over a 2px ink rule**, with a mono kicker in rust carrying three facts separated by dots. The rule is the strongest line on the page and it earns its weight by separating the claim from the tool.
2. **A four-cell date rail** — a 1px grid of cells with no gaps, so it reads as one object. Each cell: mono date label, serif number, one-line consequence. The live cell's number is rust.
3. **Two columns at 1.05 / 0.95** — inputs left, answer right. Nearly equal, so the page does not imply one side matters more; the hero panel gets a heavier border and a second shadow step instead.
4. **The 80-cell strip at 20 per row** (10 on mobile). Square cells, 4px gaps, three states. This is the component worth stealing: it turns a percentage into a shape.
5. **The hero number at clamp(3.4rem, 10vw, 5rem)**, serif, with the unit in mono at 0.3em sitting on the baseline. The verdict badge below it is the only filled colour on the panel.
6. **The working block** — mono, 1.85 line-height, dashed top rule, every substitution printed. It is the trust mechanism: the reader can check the answer without leaving.
7. **Inline SVG chart, 620×260 viewBox**, `width:100%` so it scales, currentColor for strokes so it inherits both themes, the sub-20% region filled at 5.5% opacity. No chart library, no CDN.
8. **`<details>` FAQ**, first item open, `+`/`–` marker in mono. Cheap, accessible, and it keeps the page short above the fold.

## What not to do

- **Do not add a webfont.** It is the one thing that breaks the offline promise, and the fallback stacks here are good enough that nobody notices.
- **Do not animate the strip.** It redraws on every slider input; a transition longer than 180ms makes dragging feel laggy. The 0.18s background fade is the ceiling.
- **Do not colour the working block.** The arithmetic stays in `--dim` with only the results in `--ink`; colour in the working makes it look like the results are disputed.
- **Do not put a call to action inside the result panel.** The panel is the answer. Anything else in it competes with the number, and the number is the reason the page gets linked.
- **Do not use this palette for a money page.** Cream, green and rust on an exam sheet reads as a test; on a fee calculator it reads as a school worksheet.
- **Do not scale the strip past 100 cells.** At 160 cells (the Clerk Mains) go to 16 per row and accept that the strip becomes a texture rather than a count — and say so in the caption, because a texture that implies a count is a lie.
