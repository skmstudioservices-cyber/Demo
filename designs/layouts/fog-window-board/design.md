# The METAR board

Frozen reference copy of the design used in the fog window board build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/fog-window-board/index.html`
- **Preview:** `preview.html` (the whole page, working, no network)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is **classifying one instrument reading against a published threshold table, and counting the days left in a fixed season**. A dateline band, a big serif day count over a 62-segment progress bar, an input panel beside a sticky verdict card, a weights table beside a computed index, then a long filterable reference table.

Use it for any "what does this reading allow, and how long is the window" page: a minima table, a threshold ladder, a season clock. It is not for pricing a combination of choices (use the brass ledger), and it is not for a number that only moves on refresh (use a board or tracker layout).

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#eaeef1` | `#0d1318` | cold mist ground, under a 26px hairline rule at 2.8% signal |
| `--paper` | `#fffefd` | `#151d25` | cards, result panel, table body |
| `--paper-2` | `#e2e8ed` | `#1d2731` | input backgrounds, table headers, the arithmetic panel, the progress-bar track |
| `--ink` | `#101a23` | `#e4ecf2` | body text, the 2px dateline band, section rules |
| `--dim` | `#55646f` | `#8fa0ad` | labels, captions, source list, `.hint` lines |
| `--rule` / `--rule-2` | `#cdd7de` / `#b3c1cb` | `#26333e` / `#38495a` | section and table borders, then the heavier rule on inputs |
| `--signal` | `#0d5b73` | `#69bcd6` | the one structural accent — kicker, section numerals, the H1 italic, the 3px result-panel top border, the arithmetic panel's left rule, the progress bar, links |
| `--signal-soft` | `#d8e7ee` | `#12303a` | focus ring, the default `.tag` |
| `--open` / `--open-soft` | `#1f6b4a` / `#dcebe3` | `#84c9a5` / `#162c22` | the passing self-test count, the "window open" state |
| `--caution` / `--caution-soft` | `#8d5600` / `#f4e8d2` | `#dfaa5b` / `#2e2413` | the single callout block only |
| `--shut` / `--shut-soft` | `#93261f` / `#f6dedb` | `#e08d84` / `#301a18` | the "below the minima" verdict and a failed assertion |

Two rules that make it work: **the signal colour is structure, never a verdict** — a verdict is a word in the serif, not a colour; and **the dateline band is inverted ink**, so the disclaimer outranks the headline.

## Type

- **Display, H1, the day count, the verdict, the index number:** Baskerville, falling back to Hoefler Text, Palatino Linotype, Palatino, Georgia. The H1 runs at `clamp(2rem,5.4vw,3.3rem)`; the day count at `clamp(3.2rem,10vw,5.2rem)`; both carry `letter-spacing:-.015em` to `-.03em`.
- **Body:** Optima, falling back to Candara, Segoe UI, system-ui.
- **Every label, every input, every figure, the arithmetic panel:** the system mono, uppercase with 0.09–0.2em tracking at 10–12px, `font-variant-numeric: tabular-nums`.
- **No web fonts are loaded.** A CDN font would cost the "opens offline" claim, which is the whole point of a hub prototype.

## Structure that worked

1. **An inverted 2px dateline band across the top** — reading date on the left, "DGCA fog window · 15 Dec 2026 – 15 Feb 2027 · not a DGCA page" on the right. The disclaimer sits above the H1, so the page cannot be quoted out of context.
2. **A serif day count beside a 62-segment progress bar.** The number and the bar are computed from the reader's own date, so the page ages correctly without a rebuild.
3. **A two-column classifier, inputs left, sticky verdict card right.** The card carries a 3px signal top border rather than a shadow; that marks the interactive block precisely and costs nothing to render.
4. **An arithmetic panel that substitutes the reader's own numbers** (`0.60 × 95.0 + 0.40 × 72.6 = 57.0 + 29.0 = 86.0 → 86`), so the method paragraph writes itself and can never disagree with the result.
5. **A weights table printed beside the index.** A composite number is only defensible if the weights are on the page. Two rows, no more.
6. **A filterable 22-row reference table whose rows load the classifier.** The table is the linkable asset; the row button is what turns a reader into a user.
7. **A dated ledger table for the proof case** — same morning, four outlets, four different delay counts, each with its own timestamp. It teaches the reader to distrust the count and trust the reading.
8. **A 26-assertion self-test strip in the footer** printing how many of its own assertions passed. It is the page's own receipt.
9. **Section numerals in mono above every H2** (`01 — the clock`), which turns a long scroll into a numbered argument.

## What not to do

- Do not load a Google Fonts link into this layout. The offline claim is the reason it can be pasted into any site.
- Do not let the signal colour carry a verdict. "Below the minima" is a word in the serif, not a red heading.
- Do not print the composite index without its weights table. A number with hidden weights is a number nobody can check.
- Do not put a delay or cancellation count on the page without the outlet and the time beside it — the count moved from 132 to 562 on one morning.
- Do not add a "CAT III capable: yes/no" column to the airport table until a source exists per airport. An empty column invites a guess.
- Do not state that a runway is closed because an RVR reading is low. 75 m means low-visibility procedures, not a shutdown.
- Do not drop the dateline band on mobile. It is the disclaimer; the H1 is the headline.
- Do not gate the classifier behind an email field. A one-input checker that asks for an email is a page that gets neither the email nor the link.
- Do not reuse this layout for a pricing page — the brass ledger does that, and its whole point is a different visual grammar.
