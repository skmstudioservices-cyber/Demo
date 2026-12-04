# Policy ledger

Frozen reference copy of a design used in a shipped build. Kept so the look survives after the build moves to its real site.

- **Source:** `builds/tools/emi-repricing-clock/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A number that arrived today and will change again — a policy rate, a duty, a fee, a deadline that a committee moved this morning. The design's job is to read like a ledger entry, not a blog post: dateline at the top, the figure in serif, the arithmetic in mono, every claim dated. Use it for anything where the reader's first question is "is this current" and the second is "what does it do to my money".

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f7f3ec` | `#17150f` | page, warm paper, never white |
| `--bg-deep` | `#efe8dc` | `#100e09` | input panel, table headers, formula strip |
| `--surface` | `#fffdf8` | `#1f1c15` | tool panel, table body, KPI cells |
| `--ink` | `#211d18` | `#f2ece0` | body text |
| `--ink-soft` | `#4a443c` | `#cdc5b5` | lede paragraphs, table cells |
| `--dim` | `#7a7264` | `#9a9080` | labels, sources, hints |
| `--line` / `--line-soft` | `rgba(33,29,24,.14)` / `.07` | `rgba(242,236,224,.16)` / `.08` | hairlines; soft only for row rules inside a table |
| `--clay` | `#b4441f` | `#e2734a` | the change, the increase, links, section labels |
| `--clay-soft` | `#f0ddd2` | `#3a2419` | verdict block, tags, focus ring tint |
| `--sage` | `#4d6a4a` | `#9dbb96` | published rules, "good" states |
| `--sage-soft` | `#e2e8dd` | `#24301f` | "rule published" tag |
| `--amber` | `#a8761a` | `#d9a94b` | reserved; unused in the source build |

Clay carries cost and change; sage carries what is documented and safe. Nothing else is coloured — a third accent would make the table unreadable.

## Type

- Display: **Instrument Serif** (Georgia fallback) at `clamp(34px, 5.4vw, 60px)`, weight 400, line-height 1.02. The italic is reserved for the one word in the headline that carries the surprise ("actually").
- Body: **Public Sans** (Helvetica Neue fallback), 16px/1.6. Not a system stack alone — the fallback is there for offline, not as the design.
- Figures, labels, tags, dates, table headers: **JetBrains Mono** with `font-variant-numeric: tabular-nums`. Every rupee figure on the page is mono; that is what makes two columns of EMIs line up and lets the reader check the arithmetic by eye.

## Structure that worked

1. **Dateline strip** — mono, uppercase, 11px, letter-spaced, with a 5px clay dot. It answers "is this current" before the reader has read a word. Reuse this on anything time-sensitive.
2. **Hero with three KPI cells on 1px rules** — no shadows, no cards: the grid *is* the card. Each cell carries a label, a serif figure, and a one-line source with its date. The source under the number is what makes the page citable.
3. **Two-column tool** — inputs on the left in a deeper paper tone with a vertical rule; outputs on the right on the lighter surface. The asymmetry (320px vs fluid) stops the form from looking like a survey.
4. **Two hero outputs, six supporting stats** — the pair (EMI today / EMI after) gets the big mono type; the derived numbers get a quiet 2×3 grid above hairline rules. Hierarchy by type size, not by boxes.
5. **Verdict block** — a 2px clay left border and a clay-tinted ground. One sentence, in words, that says what the numbers mean. This is the block that gets quoted.
6. **Timeline with a single 1px spine** — the "now" node filled in clay, the rest hollow. Dated nodes only; no icons.
7. **Tables with a sticky mono header on the deep paper tone** — the status column carries a tag (`rule published` sage, `process only` clay) so the reader can see at a glance which rows are facts and which are processes.
8. **FAQ as `<details>`** — first one open, the rest closed, `+`/`−` in mono. No accordion JavaScript.

## What not to do

- Do not put the calculator above the dateline. The date is the argument.
- Do not use a third accent for "warning". Clay already means "this costs you money"; amber competes with it and the table turns to confetti.
- Do not round two figures and then subtract the rounded values from the unrounded ones — the page must add up on screen. Round first, derive second (the build does this; the ₹1,727 increase depends on it).
- Do not set the KPI figures in the body sans. The serif is what makes a policy number look like a record rather than a dashboard.
- Do not animate the numbers counting up. A rate is not a slot machine; the entrance fade is enough.
- Do not hide the formula. The mono formula strip under the tool is the trust device — it is why a journalist can check the page in ten seconds.
