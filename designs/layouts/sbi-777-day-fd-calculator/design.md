# Design — rate sheet on ruled paper

**Slug:** `sbi-777-day-fd-calculator` · **Source build:** `builds/tools/sbi-777-day-fd-calculator/index.html` · **Captured:** 16 December 2026
**Preview:** `designs/layouts/sbi-777-day-fd-calculator/preview.html` · **Styles:** `theme.css`

A page that prices a bank's published table should look like the table's own world: ruled paper, a double-rule masthead, figures in monospace, and one dark band where the answer sits. Nothing decorative, because the numbers are the decoration.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | `#f1f3f5` | `#0d141b` | Page ground — a cool paper grey, with a 32px horizontal rule grid laid over it at `background-attachment: fixed` |
| `--surface` | `#ffffff` | `#141d26` | Cards, tables, the working strip |
| `--ink` | `#0f1c2b` | `#e8eef3` | Body text, and the background of the answer band |
| `--dim` | `#586878` | `#93a3b2` | Ledes, table headers, source lines |
| `--rule` | `#dbe2e8` | `#26313c` | Every border, and the background grid |
| `--accent` | `#0f4c81` | `#78aede` | Links, focus rings, the top edge of the calculator, the primary bar |
| `--accent-soft` | `#e6eef5` | `#1a2b3a` | Row hover, bar tracks |
| `--copper` | `#9c5518` | `#d99a55` | The dateline, section numbers, the flagged rows, the second bar — the "read this" colour |
| `--green` | `#1b6b4a` | `#5fc09a` | A positive real yield |
| `--red` | `#96291a` | `#e08a7c` | A negative real yield — the only place red appears |

Two accents only: a deep blue that means *structure*, and a copper that means *look here*. Green and red are reserved for one column and never used as decoration.

## Type pairing

- **Display and body:** `"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, "Times New Roman", serif` — an old-style serif that reads like a printed rate card and needs no webfont, so the page opens offline.
- **Figures and labels:** `ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace` with `font-variant-numeric: tabular-nums` on every number, so columns line up down the page.
- **Rules:** mono is used at 9.5–11px with `.11–.15em` letter-spacing and uppercase for every label, table header and source line. Serif never goes below 13px except in the source lines.

The split does the work: prose explains, monospace measures. A reader can tell at a glance which parts of the page are the bank's numbers and which are the page's argument.

## Structure that worked

1. **Dateline strip above the masthead** — mono, copper, justified apart: "Rate sheet · State Bank of India" left, "Card rate effective 15 Dec 2026 · page built 16 Dec 2026" right. The provenance is the first thing read, before the headline.
2. **Double-rule masthead** (`border-top: 3px double`) — cheap way to say "this is a document, not a blog post".
3. **Answer band pulled full-bleed** with `margin: 0 -18px` on a 18px page padding, four cells separated by 1px translucent rules, ink background, mono figures. It answers before the reader scrolls and before they type.
4. **Calculator as a single card with a 3px accent top edge** — the only card on the page that gets a coloured edge, so the input area is findable in one eye movement.
5. **Ladder table with the two special schemes tinted** (`.flag` rows in `--copper-soft`) — the story is inside the table, not in a callout beside it.
6. **Real-yield column colour-coded green/red** — the one column that changes meaning across rows, so the only one that earns colour.
7. **Break-even as two side-by-side panels**, the left one edge-marked in copper, both with a 30px mono figure. A comparison reads faster as two boxes than as one paragraph.
8. **Two proportional bars on a shared scale** — 777 days against 444 + 333, filled to the same maximum, so the ₹8 difference is visible as a difference in bar length.
9. **Working strip with every substitution printed**, accent left edge, `<pre>` with `white-space: pre-wrap`. It is the page's proof and the reason a journalist can cite it.
10. **Every table carries its own source line** in 11px mono immediately below, with the publication and date. No source list at the bottom for facts that live in the middle.

## What not to do

- **Do not use the ink band for more than one section.** It works because it is the only dark block on the page. A second one halves the effect of both.
- **Do not let the background grid scroll.** It is `background-attachment: fixed` on purpose; scrolling ruled paper looks like a rendering bug.
- **Do not put a webfont in.** The page must open from `file://` with no network. Every previous design in this library holds the same rule.
- **Do not use red for anything except a negative real yield.** It is a data colour here, not an alert colour. The one place it appeared on a whole row would have made an ordinary 45-day deposit look like an error.
- **Do not round the answer band to whole rupees in a comparison table.** The band rounds (₹5,76,593) because it is a headline; the working strip prints the paisa (₹5,76,592.58) because it is the proof. Mixing the two conventions in one block makes the page look wrong even when it is right.
- **Do not add a "best rate" badge to the comparison table.** The moment one row is crowned, the page becomes advice and the brand-safety line on the card is broken.
- **Do not shrink the mono below 11px in the source lines.** At 10px the dates become unreadable on a phone, and the date is the whole point of the line.

## Reuse

The masthead + dateline + ink answer band + one flagged table is a reusable shell for any page that prices a published schedule: circle rates, stamp duty, electricity tariffs, toll slabs, exam cut-offs. Swap the accent from `--accent` blue to whatever the schedule's own world suggests, and keep the copper for the row that matters.
