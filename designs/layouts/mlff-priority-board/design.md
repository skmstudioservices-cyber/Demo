# Lane rule — a public-infrastructure status board

**Source build:** `builds/tools/mlff-priority-board/index.html` (19 December 2026)
**Preview:** `preview.html` · **Tokens:** `theme.css`
**Use it for:** any page that has to hold **a list of real-world assets with a status** — plazas, chargers, stations, centres, branches, ports — plus a number that the reader can price for themselves. Works wherever the honest answer is "here is every one, here is which are live, and here is what the dead ones cost you".

## What it is

Daylight concrete paper, black rules, and a dashed lane marking running down the left gutter of every section — the one motif that says "road" without a photograph. Two signal colours do all the work: **orange for a barrier that is still there, green for free flow.** The largest type on the page is the computed rupee figure; the second largest is the plaza name in the table. It reads like a status board at a depot, not like an article.

## Palette

| Token | Light (default) | Dark | Role |
|---|---|---|---|
| `--bg` | `#eceae4` | `#121417` | concrete / night asphalt |
| `--surface` | `#ffffff` | `#191c20` | panels, table body |
| `--surface-2` | `#f4f2ec` | `#20242a` | inputs, table head, inline blocks |
| `--rule` | `#ccd1d6` | `#2c3138` | hairlines |
| `--rule-strong` | `#a9b1b9` | `#3d444d` | input borders, dashed formula box |
| `--ink` | `#14161a` | `#eceae4` | body text, masthead rule |
| `--dim` | `#5d646e` | `#9aa2ac` | labels, captions, sources |
| `--barrier` | `#c2410c` | `#e8763f` | still barred, priority rows, kicker |
| `--flow` | `#0e7a4a` | `#4fbf8b` | free flow, the result rule, PASS |
| `--lane` | `#d9d4c8` | `#2a2f36` | the dashed gutter marking only |

Two signal colours, and each one means exactly one thing for the whole page. Orange never decorates; green never warns.

## Type pairing

- **Display:** `ui-sans-serif / system-ui` at weight 800, tracking `-.035em`, clamped `1.85rem → 3.05rem`. No serif anywhere — this is an instrument, not an essay.
- **Body:** the same system sans at 16/1.6. Deliberately the same family as the display: one voice, so the page reads as a document rather than a magazine.
- **Figures and labels:** `ui-monospace` with `font-variant-numeric: tabular-nums` on every numeric cell, and 9–10px uppercase labels at `.13em` tracking. The mono is what makes a column of rupees line up.
- **Zero webfonts.** This is the rule that keeps the page honest offline: the preview opens from a file and looks identical.

## Structure that worked

1. **Masthead rule at 2px, not 1px** — the only heavy border above the fold. It separates "instrument" from "page" in one stroke.
2. **Five stat chips under the standfirst** — `9 live / 2 priority / 1 lakh PCU / bids close 31 Dec / target Mar 2027`. Four of the five are sourced facts and the fifth is a date. A skimmer gets the whole story before scrolling.
3. **Left control column, right result panel, 340px fixed** at ≥880px. The eye goes input → output in one movement. The result panel carries a 4px green top rule; that is the only coloured border on the page.
4. **The dashed lane gutter** (`border-image: repeating-linear-gradient`) on section wrappers. Cheap, unmistakable, and it survives being copied into a site that has its own colours.
5. **Priority rows tinted, not badged** — the whole `<tr>` takes `--barrier-soft`, and a small orange tag repeats the word. Belt and braces, because a tinted row prints grey in black-and-white.
6. **"not published" as a visible cell value**, styled as a bordered grey tag. Empty cells invite invention; a labelled empty cell does not. This single decision is what makes the table citable.
7. **Self-test block in near-black mono at the bottom** — 12 arithmetic checks printed with PASS/FAIL. It converts "trust me" into "check me", and it catches a broken formula before a reader does.
8. **Sources as an ordered list with the date inside each item**, not a link farm. Every figure on the page is traceable to a dated sentence.

## What not to do

- **Do not put the lane gutter on every element.** It belongs on section wrappers only. On cards it turns into noise and eats 26px of every column.
- **Do not use the orange for headings or links.** It is reserved for "still barred". The moment it decorates, the table loses its meaning.
- **Do not let the table scroll horizontally without a `min-width`.** At 720px it holds eight columns; below that, `overflow-x:auto` on the wrapper, never a squeezed table.
- **Do not animate the result.** A number that counts up reads as a toy and makes a screenshot ambiguous. It should be final the instant it is computed.
- **Do not ship this look with a hero image.** The dashed gutter and the two signal colours are the whole visual idea; a photo of a toll booth competes with them and wins.
- **Do not copy the stat chips without checking they are sourced.** The chip row is the most quotable thing on the page and therefore the most dangerous.

## Reuse

Swap the plaza table for any asset list with a status column and the calculator for any per-unit cost model. The pair that makes it work is **a status the reader cannot control** and **a cost the reader can**. Chargers (live / planned), stations (open / under construction), centres (accepting / closed) all fit without a redesign.
