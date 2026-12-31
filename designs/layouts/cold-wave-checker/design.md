# The frost ledger

Frozen reference copy of the design used in the Cold Wave Checker build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/cold-wave-checker/index.html`
- **Preview:** `preview.html` (the whole page, working, no network)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is **one judgement against a published rule**. The reader types a number, the page names which of four tests that number meets, and prints the substitution. The four-row pass/fail grid is the whole idea: the reader sees *which* test they cleared before they read a sentence about it.

Use it for any criteria check with a named authority behind it — heat wave, air quality band, IMD colour code, a tax threshold, an eligibility floor. It is not for a single absolute answer with no test behind it (use a plain calculator layout) and not for a running number (use a board or tracker layout).

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#eef1f2` | `#0f1417` | frost paper ground, under a 32px hairline ledger rule at 5.5% accent |
| `--paper` | `#fbfcfc` | `#161d21` | panels, tables, the verdict ticket |
| `--paper-2` | `#e4eaed` | `#1e272c` | input backgrounds, table headers, the arithmetic panel |
| `--ink` | `#16222a` | `#e9f0f3` | body text, the 2px dateline rule |
| `--dim` | `#5d6f7a` | `#8fa3ad` | labels, captions, source list |
| `--rule` / `--rule-2` | `#d2dde2` / `#b9c9d1` | `#27343b` / `#3a4a52` | section rules and table borders, then the heavier rule on inputs |
| `--accent` | `#14556f` | `#6fb8d2` | deep cold blue — kicker, section numerals, the italic in the H1, the arithmetic panel's left rule, links, the selected preset |
| `--accent-soft` | `#dbe9f0` | `#12303a` | table row hover, accent wash |
| `--wave` / `--wave-soft` | `#a04e08` / `#f6e6d2` | `#e0a35c` / `#33240f` | Cold Wave and Cold Day — the orange band, never a warning about the reader |
| `--severe` / `--severe-soft` | `#8d1f1f` / `#f6dcdc` | `#e2877f` / `#351a19` | Severe Cold Wave and Severe Cold Day — the only red on the page |
| `--calm` / `--calm-soft` | `#3f5b68` / `#e2eaee` | `#9db4bf` / `#1d282e` | "not met", "no cold wave", the green band |

Two rules that make it work: **the accent is structural, the three verdict colours are the data** — blue never means a verdict, and a verdict colour never appears on a heading, a link or a button; and **green is not "good"** — it is "nothing met", which is a neutral fact about a temperature.

## Type

- **Display, H1, the verdict, the stat figures:** Iowan Old Style, falling back to Palatino Linotype, Palatino, Georgia. The H1 runs at `clamp(1.9rem,4.4vw,3rem)` and the verdict at `clamp(1.6rem,3.6vw,2.4rem)`; both carry `letter-spacing:-.015em`.
- **Body:** Segoe UI, falling back to Candara.
- **Labels, inputs, all figures, footnotes:** the system mono, uppercase with 0.1–0.2em tracking at 9.5–11px.
- **No web fonts are loaded.** A CDN font would cost the "opens offline" claim, which is the whole point of a hub prototype.

## Structure that worked

1. **A 2px ink dateline band across the top**, carrying the reading date on the left and the disclaimer on the right. Putting "IMD criteria, not a forecast" in the masthead means nobody can quote the page out of context.
2. **A four-cell stat strip in one 1px-gap grid**, each cell a big serif number over a mono caption. The middle two cells are the surprise: 2.8 °C and −1.6 °C side by side tell the story before any input is touched.
3. **A 3px accent top border on the result panel** rather than a shadow. It marks the interactive block precisely and costs nothing to render.
4. **A four-row pass/fail grid with the test letter in its own narrow column.** The reader learns the rule's shape — A, B, C, D — from the layout, then reads the arithmetic that satisfied one of them.
5. **The arithmetic panel substitutes the reader's own numbers**, so the method paragraph writes itself and can never disagree with the result.
6. **A live declaration line below the arithmetic**, styled as a left-ruled callout that changes colour when the rule is satisfied. It turns two dropdowns into a second, independent answer.
7. **Presets as a row of chips** that load a real station's reading. A reader who taps one has already used the tool before they type anything.
8. **A self-test strip in the footer** printing how many of its own assertions passed. It is the page's own receipt.
9. **The station table is recomputed on load by the same function the calculator uses** — one code path, so the table and the tool cannot drift apart.

## What not to do

- Do not load a Google Fonts link into this layout. The page's offline claim is the reason it can be pasted into any site.
- Do not let the accent blue carry a verdict. Blue is structure; the verdict lives in the orange and red bands only.
- Do not paint the "no cold wave" row red. Green here means "nothing met", not "good".
- Do not put the colour pill above the verdict text. The verdict is the answer; the pill is a reading aid, and reading them in the wrong order turns a criteria check into a weather alert.
- Do not state an IMD colour as if it were a formula. IMD assigns colour from likelihood and impact together (SOP, March 2021); keep the caveat sentence next to the pill.
- Do not fill a missing normal with an estimate. The board says "not fetched" and drops to the test that needs no normal.
- Do not drop the dateline band on mobile. It is the disclaimer; the H1 is the headline.
- Do not let the arithmetic panel scroll without `overflow-x:auto` — the substituted lines are long and the panel is `white-space:pre-wrap`.
