# Cause-list sheet

Frozen reference copy of the design used in the UPPSC result-date checker build. Kept so the look survives after the build moves to examstatus.

- **Source build:** `builds/tools/uppsc-result-date-checker/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose subject is **an official record that is currently frozen, disputed or pending** — a stay order, a withheld result, a delayed notification, a licence under review. The design does the trust work that a normal tool page cannot: it looks like a registry sheet, not a startup dashboard, and it puts the primary document in a bordered box before it asks the reader to do anything.

It is the opposite of a marketing page on purpose. Nothing on it is trying to be liked. That is the point when the reader's first question is "can I believe this?"

Do not use it for a calculator that sells something. The oxblood stamp reads as institutional warning; a shop page wearing it looks like a scam.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f4f3ee` | `#14140f` | page ground; a 28px repeating rule gives it the feel of ruled registry paper |
| `--paper-2` | `#eae7de` | `#1c1c16` | inputs, table head, printed-arithmetic block, row hover |
| `--card` | `#fbfaf6` | `#1f1f19` | the order box, clock cards, checker shell, table body |
| `--ink` | `#1a1a17` | `#efeade` | body text |
| `--dim` | `#6b6558` | `#a09a89` | labels, source columns, standfirst |
| `--rule` / `--rule-2` | `#ddd6c8` / `#c7bda9` | `#332f26` / `#4a4538` | hairlines, then the heavier rule for headers and inputs |
| `--stamp` | `#7a1f2b` | `#e08a90` | oxblood. The stay, the blocked band, the kicker, the left border of the order box. Used exactly four times |
| `--ok` | `#4a5a2a` | `#b3c47f` | olive, for the one band that means "inside the published window" |
| `--wait` | `#8a5a00` | `#e0b060` | amber, for "possible but unsourced" |
| `--slate` | `#33465c` | `#9db3cb` | neutral informational band and source links |

Two rules hold the palette together: **the stamp colour never marks a good outcome** (it marks the bar, not the answer), and **green appears once, on the single band that is genuinely reassuring**. A page where every verdict is coloured is a page where no verdict reads.

## Type

- **Display:** Iowan Old Style → Palatino → Charter → Georgia. Headline at `clamp(1.75rem,4.6vw,2.85rem)`, weight 400, `letter-spacing:-.015em`, capped at 22ch so it breaks into three lines rather than one long one.
- **Body:** Segoe UI → Candara → Optima → system sans. 16px / 1.62.
- **Labels, dates, arithmetic:** `ui-monospace` → JetBrains Mono → Menlo → Consolas, uppercase at 9.5–11px with 0.13–0.2em tracking. All dates and all printed working are mono and tabular.
- No web fonts. The stack degrades to Georgia and the system mono, so the page keeps its character offline and in a printout — which matters, because the reader may be on 2G.

## Structure that worked

1. **Register line before the headline.** `examstatus · result clock` on the left, build date on the right, separated by a heavier rule. It dates the page before the reader has read a claim, which is the whole argument.
2. **Headline states the constraint, not the question.** "No UPPSC result can be declared until 15 December" answers the query in the first line, so a bounce still leaves the reader correct.
3. **The order box, quoted, with the bench named.** A 5px oxblood left border and a serif quote at 1.05rem. It reads as an exhibit, not as an opinion. Every legal page should lead with the document, not with the summary of it.
4. **Three clock cards, the third of which is a zero.** "Official result dates published by UPPSC — 0". The zero is the most persuasive number on the page and it costs one card.
5. **Checker directly under the clocks**, with three preset chips so a reader who has no date in mind still sees the tool work.
6. **Arithmetic printed in a recessed mono block** under every verdict. Not a tooltip, not a "how it works" link. The working sits in the same visual unit as the answer.
7. **Vertical timeline with two states** — filled dot for a dated fact, oxblood dot for the next event — then two hollow dots for the only two estimates, which visually marks them as different in kind.
8. **Ledger table with a source column.** Date, fact, source, and the source is a real link with a publication date. It is the section that earns the citation.

## What not to do

- **Do not put a verdict colour on the headline.** The headline is a fact; colour it and it reads as spin.
- **Do not use the stamp colour for the score bar.** The bar is the reader's own number; oxblood makes it look like a penalty. The bar is ink.
- **Do not animate the clocks.** A counting number on a page about a court stay looks like a countdown to a result, which is exactly the impression the page must not create. Static numbers, one 250ms width transition on the bar, nothing else.
- **Do not add a second serif.** One display face; the mono does all the secondary work.
- **Do not shorten the source column to a domain.** The publication date next to the name is what makes the row checkable.
- **Do not gate the checker.** On a page whose job is to correct a rumour, a paywall turns the correction into the rumour.
