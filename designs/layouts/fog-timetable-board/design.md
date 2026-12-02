# Fog timetable board

Frozen reference copy of the design used in the Fog timetable board build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/fog-timetable-board/index.html`
- **Preview:** `preview.html` (the whole page, working, computes offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is to **check one item against a published schedule and score the exposure**. A train against a cancellation order, a licence against a renewal window, a scheme against an eligibility list — anything where the reader has one identifier and one date and needs a yes, a no, and how much time is left.

It also suits **any page that has to publish a table somebody else will screenshot**. The two ruled tables are the linkable part; the checker is what makes people stay.

## The idea

An Indian Railways timetable pasted onto newsprint. Warm paper ground, a faint 32 px rule repeating across the whole page like a printed ledger, double rules at the masthead and footer, and mono numerals in every cell that holds a number. The structure is a newspaper's: a masthead with a dated snapshot line, a hero question, a count strip, then the working.

The one thing it does differently from `fog-train-risk-clock` (its sibling) is the **verdict panel**. That design answers with a clock; this one answers with a sentence, a score, and then shows the arithmetic in a monospace line the reader can check by hand. The arithmetic line is the trust device — it is why a journalist can quote the page.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f2eee2` | `#12110e` | Page ground; also the rule-line pattern base |
| `--paper2` | `#fbf8ef` | `#1a1915` | Panels, tables, result card — one step off the ground |
| `--ink` | `#16150f` | `#efe9d9` | Headlines, table text, double rules |
| `--dim` | `#5e594b` | `#9b947f` | Dek, captions, table head, source rows |
| `--rule` | `#d7d0bd` | `#332f25` | Hairlines between rows and sections |
| `--green` | `#1d4a39` | `#74b294` | The primary accent: buttons, bars, section rules, links |
| `--green-soft` | `#e2ebe3` | `#1a2a23` | Row hover, inline code |
| `--red` | `#a3301b` | `#e37f63` | "Cancelled", the left border of a critical verdict, the warning box |
| `--amber` | `#9a6f0e` | `#d8a94a` | "Trimmed", a high-but-not-critical verdict |
| `--amber-soft` | `#f4e9cf` | `#2b2314` | Reduced-frequency badge fill |

Green is the default state, not the "good news" state. On this page a low score is good, so the accent colour belongs to the tool, not the verdict. The verdict border changes to amber and then red as the score climbs.

## Type pairing

- **Display and body:** Bricolage Grotesque (400 / 600 / 800), `letter-spacing:-.022em` on headings, `-.05em` on the score numeral.
- **Everything numeric and every label:** Fragment Mono (400). Table heads, counts, the arithmetic line, the source table's first column, the footer.
- Fallback stack: `"Helvetica Neue", Helvetica, Arial, sans-serif` and `ui-monospace, "SF Mono", Menlo, Consolas, monospace`. Both are chosen so the page still reads as a printed timetable when the webfonts fail to load offline — which is the normal case on the staging hub.

Never let the score numeral be proportional. It is the one number on the page and it must sit in a fixed-width slot.

## Structure that worked

1. **Masthead with a dated snapshot line** — `Order snapshot 2 December 2026` sits above the headline in small mono. This single line converts the page from "news" into "record", and it is the thing that keeps it honest for ninety days.
2. **A question as the H1, with the count inside it** — "Which of the 46 fog-cut trains is your train?" carries the keyword and the number at once.
3. **A four-cell count strip** directly under the dek, separated by hairlines, with no card borders. It reads as a masthead stat block, not as KPI cards.
4. **The checker, flush under the masthead with no gap** — the input row is the first thing below the fold line, so the page never asks the reader to scroll to act.
5. **Result panel with a coloured left border only** — 5 px, green → amber → red. No fill change, no icon. The verdict sentence does the work.
6. **Three weighted bars in the result** — label, bar, `raw value × weight`. The weight is printed next to the number, which is what makes the score arguable rather than mysterious.
7. **The arithmetic line, monospace, with the substitutions in bold** — `0.55×100 (cancelled on your date) + 0.25×42.857 (8 days to travel) + 0.20×0 (no fog day) = 65.714 → 66`.
8. **Two separate tables rather than one with a type column** — "cancelled outright" and "only trimmed" are different questions and readers scan for their own.
9. **The fog strip as a `dl` in a hairline grid** — six cells, no borders of their own, the 1 px gap doing all the drawing.
10. **A red warning box before the method** — the page states its own limits before the reader finds them.

## What not to do

- **Don't fill the verdict panel with colour.** Only the left border changes. A red fill makes a data page feel like an error state.
- **Don't drop the arithmetic line for space on mobile.** It is the only reason the score is credible. It wraps; let it.
- **Don't merge the two tables.** A single table with a "type" column reads faster to build and much slower to use.
- **Don't put the IMD fog strip above the tables.** Weather is the 20% input; the railway order is the 55%. Order the page the way the score is weighted.
- **Don't use a card grid for the counts.** Four bordered cards turn a masthead into a dashboard and lose the newspaper feel entirely.
- **Don't reuse the green for "safe".** It is the tool's accent. If a later page needs a genuine good/bad signal, add a fourth token rather than overloading this one.
- **Avoid the 32 px rule pattern on dense table pages** — it fights the row hairlines. It works here because the tables sit on `--paper2` panels that mask the pattern.

## Notes for reuse

The rule pattern is `repeating-linear-gradient(to bottom, transparent 0 31px, rgba(0,0,0,.028) 31px 32px)` on `body`, inverted for dark mode. It costs nothing and is the whole "printed ledger" effect. Drop it and the page becomes a generic cream layout.

The bar component is four lines of markup and one CSS transition; the `width` is set inline from the computed value, so it doubles as a progress readout.

Extend: a fourth weighted input slots into the ledger with no layout change, as long as the weights still sum to 1.
