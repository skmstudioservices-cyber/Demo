# Wedding tailoring deadline (paper/ink editorial)

Frozen reference copy of the design used in a build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/wedding-tailoring-deadline/index.html`
- **Preview:** `preview.html` (the whole page, working, computes offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A dated calculator that has to feel like a printed wedding card rather than a dashboard: one hero verdict, one input panel, one wide table the reader scans by date. Also good for any seasonal calendar page — muhurats, festivals, exam dates, tax deadlines — where the reader arrives with a date in hand and wants a yes or no.

## Palette

| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | `#faf6ef` | `#151210` | Page ground; a warm cream, not white |
| `--paper-2` | `#f3ece0` | `#1c1815` | Table header, secondary panels |
| `--card` | `#fffdf8` | `#1f1a17` | Panels and result card |
| `--ink` | `#201a17` | `#f4ece0` | Body text; brown-black, never pure black |
| `--dim` | `#7a6d61` | `#9c8e80` | Labels, captions, hints |
| `--rule` / `--rule-hard` | `#e2d7c6` / `#cdbfa8` | `#332b25` / `#463b32` | Hairlines; two weights so structure reads without boxes |
| `--maroon` | `#7b1e2b` | `#e08a95` | Primary accent: hero number, links, dots, focus |
| `--gold` | `#a8792c` | `#dcb264` | Secondary accent: formula box, "today" outline |
| `--green` | `#2f6b4f` | `#7fc39f` | Feasible cells and comfortable verdicts |
| `--amber` | `#9a6410` | `#e0b063` | Tight verdicts |
| `--red` | `#9b2020` | `#e58a8a` | Missed cells and missed verdicts |

Background is a single radial wash of `--maroon-soft` behind the masthead, not a gradient mesh.

## Type pairing

- **Display:** `"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif` — a book serif, set at 400 weight and tight tracking. It carries the headline, the hero date and every `h2`.
- **Body:** `"Charter", Georgia, "Times New Roman", serif` at 17px / 1.62. Serif body is what makes it read as print rather than as a web app.
- **Labels and every number:** `ui-monospace, "SF Mono", Menlo, Consolas, monospace`, 10–13px, letter-spaced 0.1–0.2em, uppercase. All dates in tables are monospace so columns align without a grid.

No webfonts at all. That is deliberate: the page must open offline and load in under a second on a 3G phone in a wedding-shopping queue.

## Structure that worked

1. **Masthead** — kicker, one question as the H1 with the second clause italic in maroon, a lede carrying the two numbers (52 lakh weddings, ₹7.5 lakh crore), then a stamp row of small bordered chips.
2. **Hero verdict** — a two-column split: the date at 4.6rem in maroon on the left, the computed sentence on the right. The reader gets an answer before scrolling.
3. **Calculator** — inputs left, result right, and the result side is a **left rule with no card**, so it reads as a margin note against the inputs rather than a second box.
4. **Wide tables** — sticky `thead`, `nth-child(even)` tint at 4.5% ink, hover in `--gold-soft`, dots instead of words for feasible/shut, and the live date outlined in gold rather than filled.
5. **Formula block** — the equation set in monospace inside a gold-tinted box. This is the block journalists and AI answers quote.
6. **Sources list** — one row per number, publisher and date in the dim mono line under it. The date is part of the visual, not a footnote.
7. **FAQ** — native `<details>`, no JS, with a monospace +/− marker.

## Do not

- Do not use pure white or pure black. The cream/brown pair is the whole personality; `#fff` on `#000` makes it a dashboard again.
- Do not add a webfont. The moment a Google Font link goes in, the page needs the network and the offline promise dies.
- Do not put a drop shadow on the tables. Hairlines and two rule weights do the separation.
- Do not use emoji or icon fonts for the verdict dots; a 7px `border-radius:50%` span carries the state and prints correctly.
- Do not fill the "today" row. An outline keeps the table readable when every cell already has a colour.
- Do not centre the calculator. The asymmetry — inputs left, margin-note result right — is what stops it looking like a template.
