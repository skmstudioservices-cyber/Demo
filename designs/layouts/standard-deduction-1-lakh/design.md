# Assessment ledger

Frozen reference copy of the design used in the standard deduction ₹1 lakh calculator. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/standard-deduction-1-lakh/index.html` (built 2026-12-25)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page that compares **a number today with the same number after a rule change** — a tax slab, a fee, a rate, a threshold that may or may not move on a known date. Use it when the reader's question is "what does this do to my own figure" and the honest answer has to say, on the first screen, that the change has not happened yet. It suits pre-Budget, pre-notification and pre-effective-date pages.

It is not for a page whose answer is a single verdict (use `gold-loan-ltv-rescue`) or a receipt built from many line items (use `gold-chain-true-cost`). Here the two-column before/after is the product.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f4efe2` | `#11151c` | page ground; a fixed 34px repeating rule at 45% opacity gives it the feel of ruled assessment paper |
| `--surface` | `#fffdf4` | `#181d26` | panels, tables, the calculator body |
| `--surface-2` | `#ebe4d0` | `#202733` | panel heads, table heads, total rows — the tinted surface marks the output |
| `--ink` | `#1c2333` | `#e8e4d8` | body text, the 3px rule bar under the header, the footer rule |
| `--dim` | `#5d6472` | `#98a0ad` | labels, hints, method prose, sources |
| `--rule` / `--rule-strong` | `#d6cdb6` / `#b3a888` | `#2b3340` / `#3d4757` | dotted hairlines inside a column, then the solid panel border |
| `--seal` | `#9b2226` | `#e07a6e` | the "today" column head, the italic clause in the H1, the primary button, the surcharge warning |
| `--seal-soft` | `#f2dcd8` | `#33201e` | warning background |
| `--brass` | `#8a6a12` | `#d8b04a` | kicker, the highlighted reader row, the open-question marker |
| `--brass-soft` | `#efe6c8` | `#2a2416` | the highlighted row background |
| `--gain` | `#1c6b46` | `#6fd09a` | the saving figure, the "proposed" column head, the minus lines, the passing self-check |

Two rules. **Seal red is today's law; green is what the proposal would change** — the two column heads use exactly those two colours, and nothing else on the page does. **Brass marks the reader's own row** and the kicker, so the eye finds the number that is about them.

## Type

- **Display and body:** Iowan Old Style → Palatino Linotype → Palatino → Book Antiqua → Georgia. The H1 is `clamp(1.8rem,4.4vw,2.7rem)` at line-height 1.05, with one italic clause in seal red. The body is the same serif at 16px/1.62 — a tax page should read as a document.
- **Every number, label, table head and working line:** ui-monospace → SF Mono → JetBrains Mono → Menlo → Consolas, with `font-variant-numeric: tabular-nums`. Money is never set in the serif.
- **No webfonts at all.** The page opens offline and prints; the stacks degrade to Georgia and the system mono. That is a build constraint, not an oversight.
- **No gradients, no shadows beyond a flat 3px offset on panels** (`box-shadow: 3px 3px 0 var(--rule)`) — the offset is what makes a panel read as a pasted slip.

## Structure that worked

- **The four-cell status strip under the H1** — Budget date (expected, not notified), slabs used, cess, scope. It puts the "this has not happened yet" caveat on the first screen without a banner.
- **One input panel, three controls** (salary number + slider, regime, proposal switch). The proposal select carries the two named recommendations, so the reader can see whose number they are testing.
- **Hero saving figure first, sentence second.** The saving is `clamp(2.2rem,7vw,3.6rem)` in green; the sentence under it restates the same fact with the salary and both totals in mono.
- **Two columns, today and proposed, each a line-by-line working** with a dotted rule per line and a tinted total row. The reader can check every step in place.
- **The same working repeated as a table** with a caption that names the input ("Working for a ₹13,00,000 salary, new regime") — the caption is the sentence a journalist quotes.
- **The published income-wise table recomputed live**, the reader's row highlighted in brass, and a self-check line under it: "15 of 15 published rows (NDTV Profit, 22 Dec 2026) recomputed exactly by this page." A page that proves its own arithmetic gets cited.
- **The slab tables as the foundation section**, two columns, one paragraph of rebate and marginal-relief rules under each.
- **Method with the formula and the weights in prose**, then the sample run written out in full with the arithmetic.
- **FAQ as `<details>` with the first one open.**

## What not to do

- Do not move the "recommendation, not a decision" caveat below the fold. It belongs in the subhead and again in the status strip.
- Do not use the green for anything except the saving and the proposed column; the moment it also colours a heading or a link, it stops meaning "after the change".
- Do not format money with western grouping. `₹12,25,000` is what an Indian reader recognises; `₹1,225,000` costs the page its credibility on the first line.
- Do not add surcharge, special-rate income or old-regime deductions to the model without changing the scope line in the status strip. The page says what it ignores, in three places.
- Do not turn the proposal select into a free-text field by default — the two named proposals are the story; "custom" is the third option for the reader who wants to test another number.
- Do not let the two working columns collapse into one on mobile in the wrong order: today first, proposed second, or the saving reads backwards.
