# Circle-rate ledger (warm paper, red delta) — a statutory schedule turned into a bill

Frozen reference copy of the design used in a build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/delhi-circle-rate-delta/index.html`
- **Preview:** `preview.html` (the whole page, working, computes offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose subject is a published schedule — rates, slabs, fees, charges — and whose job is to turn that schedule into one number for the reader. It works because the page shows the schedule, the arithmetic and the caveat in the same visual register: nothing on it looks like marketing. Also right for any "before and after a notification" page, where a dated change has not yet taken effect and the reader needs both sides of the line.

## Palette

| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | `#f3efe6` | `#131110` | Page ground; warm off-white, never pure white |
| `--paper-2` | `#fbf8f1` | `#1b1917` | Cards, tables, panels |
| `--ink` | `#171512` | `#f1eadd` | Body and headings |
| `--ink-2` | `#453d34` | `#cabfad` | Secondary prose, table headers |
| `--dim` | `#7a7062` | `#93897a` | Labels, captions, source lines |
| `--rule` | `#d9cfbc` | `#332d26` | Hairlines and table rules |
| `--rule-2` | `#c3b6a0` | `#463e34` | Input borders |
| `--red` | `#93301a` | `#e0794f` | The delta, the accent, links — used for the number that costs money |
| `--red-soft` | `#f0ddd4` | `#33221b` | Warning band, highlighted table row |
| `--blue` | `#22485f` | `#8fb6cc` | The old figure, focus rings, row hover |
| `--blue-soft` | `#dde7ec` | `#1a2830` | Table hover, pills |
| `--amber` | `#9a6c14` | `#d8a447` | Note band left edge |
| `--amber-soft` | `#f2e6c8` | `#2e2517` | Note band ground |
| `--green` | `#39603f` | `#8bb491` | Reserved, unused in this build |
| `--green-soft` | `#dfe8db` | `#1e2a20` | Reserved, unused in this build |

Two accents only: red is money moving against the reader, blue is the baseline. Grey carries everything that is neither.

## Type pairing

- **Display and prose:** `"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, "Times New Roman", serif` — system serif stack, no webfont, so the page opens offline and there is no layout shift.
- **Labels, figures, tables, captions:** `ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace` with `font-variant-numeric: tabular-nums` on every rupee figure.
- **Rhythm:** 10.5px / 0.16–0.2em uppercase mono for every label; `clamp(1.65rem, 4.4vw, 2.55rem)` H1 at −0.018em; `clamp(2rem, 6vw, 2.9rem)` for the single big number.
- **Rule:** the serif argues, the mono measures. Never set a rupee figure in the serif.

## Structure that worked

1. **Two-line masthead** — kicker with the site and date, H1 with the keyword and the benefit, standfirst with the two dated facts, then a byline strip that says "notification pending" before the reader reaches an input. The caveat above the tool, not below it.
2. **Warning band, red left edge, above the calculator** — the single most important sentence on the page gets the first coloured object.
3. **One card, seven inputs, two columns collapsing to one under 620px** — category, property type, area with a segmented unit switch, covered area, construction use, flat owner, buyer, optional price, two checkboxes. Every input carries a mono hint underneath that explains the rule it encodes, not the field name.
4. **Big number, then a caption that names the input** — "On a 200 sq m plot in category D, the circle-rate value rises 20.0% and the bill rises 20.0%." The number is meaningless without the sentence under it.
5. **Two bars on one shared scale** — old bill in grey, new bill in red, widths proportional to the larger. No axis, no legend; the labels carry the figures.
6. **A dotted-rule definition list** — seven rows, label left in `--ink-2`, figure right in bold tabular mono. This is the receipt.
7. **The ladder table** — the same inputs re-run across all eight categories, the reader's own row tinted `--red-soft`. This is what turns a calculator into a linkable asset: it makes the comparison argument the reader will quote.
8. **Source line under every table**, set in 11.5px mono at `--dim`, naming publication and date. The page's credibility is in these lines.
9. **Formula stated in five bullets**, then six `details` FAQ items with the first open. The formula block is what makes it quotable by a journalist and checkable by a reader.

## What not to do

- **Do not put the "rates are not in force yet" warning under the calculator.** A reader who computes first and reads second has already misread the number.
- **Do not colour the old figure green.** Nothing about the old rate is good news; green here reads as advice. Grey baseline, red delta.
- **Do not let the ladder table scroll horizontally on a phone.** Six columns of tabular mono is the widest this layout takes. A seventh column breaks it.
- **Do not add a webfont.** The whole page's authority comes from looking like a printed schedule, and a font request also breaks the offline promise.
- **Do not hide the third-party figures.** The joint 5% rate and the MCD 1% sit in the open, labelled, with the checkbox off by default. Deleting them to simplify the page makes the calculator wrong for half the market.
- **Do not animate the bars on load.** They animate on input change only; a page that moves when it opens reads as an ad.
- **Do not use this palette for a consumer product page.** It is built to look like a government schedule. On a shopping page it reads as austerity.
