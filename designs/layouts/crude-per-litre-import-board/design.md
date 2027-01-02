# The tank dip board

Frozen reference copy of the design used in the crude-per-litre build. Kept so the look survives after the build moves to its real site.

- **Source:** `builds/tools/crude-per-litre-import-board/index.html` (built 2 January 2027)
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A single conversion that turns one world price into a personal number, where the reader's own input changes the answer. Any "one input cost, one litre" board: crude into a litre of petrol, gas into a kg of CNG, coal into a unit of power, wheat into a kg of atta. Dark-first, so it reads as a trading screen rather than a page. Avoid it for list-style pages — this look needs a hero number to hang on.

## Palette

| Token | Dark (default) | Light | Use |
|---|---|---|---|
| `--bg` | `#0d1114` | `#f3f1ea` | the board ground, under a 44px steel grid at 5.5% |
| `--panel` | `#141a1e` | `#fffdf8` | input panel, output panel, facts strip, FAQ rows |
| `--panel2` | `#1a2329` | `#f0ece1` | input fields, the substituted-arithmetic block, the "rest of the price" bar |
| `--ink` | `#e9e3d6` | `#171a1c` | body text and the H1 |
| `--dim` | `#8d9aa2` | `#5c666d` | labels, sources, hints |
| `--rule` / `--rule-strong` | `#243039` / `#3a4a55` | `#d9d3c5` / `#b3aa96` | hairlines; strong rule only on inputs, the split bar and the caution note |
| `--amber` | `#e2a03f` | `#a55c00` | the crude money — the hero number, the crude bar, the highlighted ladder row, the section dot |
| `--amber-soft` | `#2a2113` | `#f6e8cf` | the "you are here" ladder row |
| `--steel` | `#6fb3c9` | `#1d5f74` | structure — section labels, links, the left rule on the arithmetic block, focus ring |
| `--steel-soft` | `#12262d` | `#dceaf0` | chip hover |
| `--good` / `--bad` | `#6fbf8f` / `#e2705c` | `#1c7a4b` / `#a8281f` | self-test pass, and the caution rule on the "what this is not" note |

Two accents, one job each: amber is the crude money, steel is the structure. Never swap them, and never use amber for a link.

## Type

Zero web fonts, zero external requests. Three stacks doing three jobs:

- **Display and every figure:** `ui-monospace, "SF Mono", Menlo, Consolas, "Courier New", monospace` — the H1, the hero number, the ladder, the substituted arithmetic, all labels. The page is a terminal board; the mono carries it.
- **Body:** `"Avenir Next", "Segoe UI", Tahoma, Verdana, sans-serif` — paragraphs only.
- **Section labels:** the same mono at 10.5px, letter-spaced .18em, uppercase, steel, with a 7px amber square before it.

The H1 is `clamp(2.4rem, 9vw, 4.6rem)` at line-height .98 with a sans `<small>` underneath carrying the subhead — the one place two typefaces meet on purpose.

## Structure that worked

1. **The number is the H1.** `₹53.16` at 4.6rem, with the sentence that explains it set small and dim inside the same heading. A journalist can quote it, an AI answer can lift it, and the reader knows in one second what the page is.
2. **Four-cell fact strip directly under the hero**, each cell carrying its own value, its own date and its own source line. It does the whole "where do these numbers come from" job before anyone has to ask.
3. **Input panel left, output panel right, 1fr/1fr**, collapsing at 820px. Output panel gets a 3px amber top rule and nothing else — that is the entire hero treatment it needs.
4. **The split bar** (crude amber, rest panel2, percentages printed inside both segments) does more explaining than a paragraph. It is the one visual on the page.
5. **The substituted arithmetic panel** — a `<pre>`-like block, steel 3px left rule, monospace, printing the actual numbers in the formula. This is the block AI answer engines quote, and the block a sceptical reader checks.
6. **"What this is not"** — a bad-accent left rule, set after the calculator, not before. The reader who has just seen the number is the one who needs the caveat.
7. **Sensitivity ladder** with the current row tinted amber and suffixed `← you`. Six rows is enough; more becomes a table nobody reads.
8. **Self-test strip** in a 240px-min auto-fit grid, PASS in green, count printed in the section heading.
9. **FAQ in `<details>`**, matching the FAQPage schema word for word.

## What not to do

- Do not lighten the ground to a flat white. The grid and the near-black are the design; without them it is a generic calculator.
- Do not put amber on links, section labels or the top bar. Amber belongs to the money figure only.
- Do not print the split bar without the numbers inside the segments — an unlabelled bar is decoration.
- Do not move the caution note above the calculator. It reads as a disclaimer and gets skipped.
- Do not add a second chart. One bar, one ladder, one number.
- Do not set the body in mono as well. The contrast between mono figures and a sans paragraph is what makes the figures read as instrument readings.
- Do not let the fact strip go to two rows on desktop; four cells across is the whole point.
