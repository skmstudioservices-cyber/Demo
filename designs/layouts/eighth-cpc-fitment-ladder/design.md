# Paper ledger

Frozen reference copy of a design used in a staging build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/eighth-cpc-fitment-ladder/index.html` (14 December 2026)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A number that several institutions disagree about, where the reader's job is to compare scenarios rather than accept one. The page has to do three things: name who proposed each figure, compute the reader's own version of it, and print the working so the reader can check one row by hand.

It suits proposal tables, rate ladders, committee-yet-to-report stories, anything with "we don't know yet" in the middle. It is the reusable half of the 8th CPC problem: N attributed proposals, one input, N outputs, no verdict.

Do not use it where a single answer is correct. The break-even row and the "unapproved" chips are the design's honesty; on a page with one right answer they read as hedging.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f4efe6` | `#15181c` | page; warm cream, two radial tints so it is a surface not a fill |
| `--paper-2` | `#efe8db` | `#1a1e23` | table headers, bar tracks, alternate rows |
| `--card` | `#fffdf8` | `#1e2329` | calculator body, note cards, FAQ panels |
| `--ink` | `#1d2a35` | `#ece6da` | body; a blue-black, never pure black |
| `--ink-2` | `#3c4b58` | `#c6bfb2` | secondary prose, table cells |
| `--dim` | `#6f6a5f` | `#8f8a7f` | labels, hints, sources |
| `--rule` | `#d8cfbe` | `#2f353c` | the visible hairline, the masthead's 2px base |
| `--rule-2` | `#e7dfd0` | `#272d33` | internal dividers only |
| `--ox` | `#9a3412` | `#e8845a` | oxblood: kicker, section numbers, the headline's italic, focus, the base-case row edge |
| `--ox-soft` | `#f6e3d8` | `#3a2418` | base-case row fill, hover fill |
| `--green` | `#2f6b4f` | `#7fc4a0` | "real raise" chip and the positive bar |
| `--green-soft` | `#dcebe0` | `#1e3329` | chip background only |

Two accents, and they are load-bearing: oxblood marks *the proposal that is being taken seriously* (the base case) and every structural label; green marks *state* (a real raise). Red is not in the palette at all — a "real cut" is oxblood, the same colour as the label, because a pay cut is not an error state.

## Type

- **Display: Iowan Old Style → Palatino → Book Antiqua → Georgia.** `clamp(1.9rem, 4.6vw, 3.1rem)`, weight 600, line-height 1.06, letter-spacing −0.022em. Italic is reserved for the one word carrying the correction (*not*). No web font is loaded: the fallback stack is the design, which is what lets the page open from `file://`.
- **Body: the same serif at 16px/1.62.** A single family, because the page's job is to be read like a circular, not like a dashboard.
- **Figures, labels, table numbers: system mono** (`ui-monospace` first), with `font-variant-numeric: tabular-nums`. Every rupee figure and every percentage is mono, so two columns line up and the reader can check 1.83 ÷ 1.63 by eye.
- **Uppercase mono is the only label style.** 9.5–11px, letter-spacing .13–.2em. There is no second label style anywhere on the page.

## Structure that worked

1. **Masthead with a four-fact meta strip** — report due, approved factor (none), DA in force, coverage. The strip answers "is this current" before the reader reaches the input, which is the question a pay page most needs to settle first.
2. **A four-cell status bar as a 1px grid** — `grid-template-columns: repeat(4,1fr)` over a `--rule` background, each cell on `--card`. Cheaper than four bordered cards and reads as a record, not as a feature list.
3. **One calculator card, three output cells** — lead answer (the real % and one sentence) beside two compact stats (revised basic, break-even factor). The lead gets a right border, the stats get left borders: an asymmetric split that survives stacking.
4. **The table carries a break-even row in italics, last** — not a footnote. The number that decides whether any of the other rows are worth reading belongs inside the table, dashed above and below, styled as a different kind of row.
5. **A diverging bar chart with the zero line at 50%** — no chart library, no SVG: `div` bars positioned from a computed left offset. It makes the sell-side/demand-side gap visible in one glance, and it re-renders on every input change.
6. **Arithmetic as a numbered `<ol>` in mono** — seven steps, labels in the text, figures bolded. Reuse this: it turns a calculation into something a reader can audit rather than trust.
7. **FAQ as native `<details>`, first one open** — the first question is always "is this the recommendation", and leaving it open is what stops the page being read as an announcement.

## What not to do

- **Do not add a third accent.** Oxblood and green are the whole vocabulary; a blue "info" accent turns the table into a dashboard.
- **Do not put the factor in a big hero number.** The factor is the input, not the answer. The answer is the real percentage, and the design is built around that distinction — a hero "1.83" would undo it.
- **Do not use a table library or Chart.js.** The page has to open offline from a file. Every chart on it is a `div` with a computed width.
- **Do not round the real percentage to a whole number.** 12.27% is the point; "12%" invites the reader to assume a margin of error that does not exist in the arithmetic.
- **Do not drop the level-chip row.** Five verified figures give the reader a way to check the model against a published table in ten seconds, which is the page's whole claim to trust.
- **Do not let the sources collapse into a paragraph.** Ten dated rows in a two-column grid (`96px | 1fr`) is what makes the page citable.
