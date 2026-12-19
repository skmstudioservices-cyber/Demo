# Docket paper

Frozen reference copy of a design used in a staging build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/gmp-link-audit/index.html` (19 December 2026)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is to judge the reader against a published rule, where the reader must trust the judge enough to answer eight uncomfortable questions about their own site.

Three things make it work: the form and the verdict sit side by side so the number moves while the reader ticks; every weight is printed next to the signal it belongs to, so the score is arguable; and the result panel prints its own subtraction (`78 − (18 + 14 + 12) = 34`) instead of a percentage alone.

It suits checkers, audits, eligibility tests, compliance screens, and any "score yourself against a rule" page. It also carries a two-column in-scope / out-of-scope section well, which is the shape most regulatory stories actually need.

Do not use it where the answer is a single computed figure with no judgement in it — a calculator, a converter, an EMI table. The clause numbering and the weighted checklist would be ceremony around arithmetic that needs none.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f2f3ee` | `#141712` | page; a grey-green document paper, plus a 34px vertical hairline grid that reads as ruled stock |
| `--paper-2` | `#e8eae2` | `#1a1e18` | docket headers, input strip, alternate rows, the verdict block |
| `--card` | `#fbfcf7` | `#1d221c` | the form and result dockets, panels, FAQ items |
| `--ink` | `#191c18` | `#e9ece3` | body; a near-black with a green cast, never pure black |
| `--ink-2` | `#3d443c` | `#c2c8bc` | secondary prose, panel lists |
| `--dim` | `#6c7268` | `#8b9184` | labels, scales, sources |
| `--rule` | `#cfd3c6` | `#31372e` | the visible hairline, the 2px masthead base |
| `--rule-2` | `#dfe3d8` | `#282e26` | internal dividers between signals |
| `--rule-green` | `#2f5348` | `#8fc3ae` | structural accent: kickers, clause numbers, weights, the meter, links |
| `--green-soft` | `#dde8e1` | `#1d302a` | the "clear" band chip |
| `--stamp` | `#8f2318` | `#e08b7d` | the one alarm colour: the staging stamp, a ticked weight, the two worst bands, the removal figures |
| `--stamp-soft` | `#f2ded9` | `#3a211d` | the "high" band chip |
| `--amber` | `#8a5a00` | `#dcaa5a` | the "watch" band chip and the middle third of the meter |

Three colours, three jobs, and they never trade places: green is structure, stamp red is conduct found, amber is the middle. The band chips are the only filled colour on the page, which is why they read at a glance from across the room.

## Type

- **Display and body: one serif** — `Constantia → Cambria → Iowan Old Style → Georgia`. Display `clamp(1.85rem, 4.4vw, 2.95rem)`, weight 600, line-height 1.05, letter-spacing −0.022em. Body the same family at 16px/1.62. A docket is read, not scanned, so one family carries the whole page. The italic is spent on a single phrase in the headline (`16 December`) and nowhere else.
- **Labels, weights, scores, dates: system mono** — `ui-monospace → SF Mono → Menlo → Consolas`, always uppercase with 0.12–0.2em tracking for labels, always `tabular-nums` for figures. The score is 3.5rem of mono: a number that looks measured rather than designed.
- **No webfont is loaded.** Both stacks are system-only, which is what lets the page open from `file://` with no network and still look deliberate.

## Structure that worked

1. **Three dated fact cards above the fold** — advisory date, count-from date, and what the advisory does *not* say. The third card is the page's honesty and its brand safety at once.
2. **A two-column docket**: eight numbered signal rows with their weights right-aligned, against a result panel that updates live. The weight sits where the eye lands, so the reader can see that "the figure itself" costs more than "you are in scope".
3. **The verdict sentence, not just the number.** The scope gate changes the sentence under the score: in scope, or commercial exposure only. Same score, different paragraph.
4. **Ranked fixes with the subtraction spelled out.** `78 − (18 + 14 + 12) = 34 → watch`. The reader leaves with three edits, not a score.
5. **Page-days.** Pages × days since the rule. The only figure on the page that grows while nobody is looking.
6. **The weight table with a "why" column.** Publishing the reasoning is what makes the tool citable: a journalist can quote the weight and disagree with it.
7. **Two panels: in scope / not in scope.** Side by side, equal weight, so the page never reads as an accusation of its own reader.

## What not to do

- **Do not colour the weights by size.** Green for every weight, red only when ticked. Colouring the 18 and the 10 differently turns a transparent model into a heat map nobody can argue with.
- **Do not animate the score.** No counting up, no glow on the band chip. The number changes when an input changes and is still otherwise; a pulsing compliance score reads as a toy.
- **Do not put the disclaimer in a modal or a footer only.** It sits in the result panel's own text and again at the foot of the page, because the reader who screenshots the score must screenshot the caveat with it.
- **Do not add a share button that quotes the score without the band.** A bare number out of context is the one thing this design must not produce.
- **Do not use this palette for a consumer page.** Grey-green document paper and a stamp red read as official; on a shopping or travel page they read as a warning that the page is broken.
