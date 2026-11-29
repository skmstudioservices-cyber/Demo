# Paper ledger — an editorial price-board design

**Source build:** `builds/tools/lpg-cylinder-cost-calculator/index.html` (30 Nov 2026)
**Preview:** `preview.html` · **Tokens:** `theme.css`
**Use it for:** any page that publishes a recurring published rate and wants the reader to do arithmetic on it — fuel, gas, power tariffs, MSP, minimum wage, exam fees, bank charges. Anything with a dated number and a city table.

## What it is

A newspaper business page that computes. Warm paper, a hairline baseline grid running down the whole page, serif headlines with a single figure set in monospace at headline scale, and gold rules used as section dividers instead of boxes. It reads as a printed rate notice that someone has annotated, not as a SaaS dashboard.

The signature move: **the biggest thing on the page is a number the reader has never seen quoted** — here ₹325, the supply cost minus the retail price. Not the price. The gap.

## Palette

| Token | Light (default) | Dark | Role |
|---|---|---|---|
| `--bg` | `#f6f2ea` | `#12161b` | warm newsprint |
| `--bg2` | `#efe9dd` | `#171c22` | recessed fills, inline code |
| `--surface` | `#fffdf8` | `#1a2028` | panels, table body |
| `--surface-2` | `#faf6ee` | `#1e252e` | table zebra, panel headers |
| `--ink` | `#17222e` | `#efe9de` | body text |
| `--ink-2` | `#3a4653` | `#c9c3b8` | dek, lede, table notes |
| `--dim` | `#66727e` | `#98a1ab` | mono labels, captions |
| `--rule` | `#ddd3c4` | `#2b333d` | hairlines, borders |
| `--rule-2` | `#e9e1d4` | `#242b34` | inner cell rules |
| `--navy` | `#1e3a5f` | `#8fb3d9` | the data accent: bars, timeline dots, selected segment |
| `--gold` | `#a8811f` | `#d4a73a` | section numbers, kickers, the "hero" cell fill |
| `--rust` | `#a83c1c` | `#e0703f` | the headline figure and every warning |
| `--sage` | `#4f6b52` | `#8fb093` | the check line that proves the arithmetic |

Four accents, each with one job: navy is data, gold is structure, rust is the number that matters or the thing that could go wrong, sage is proof. No accent is used for decoration.

## Type

- **Display:** `"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif` — weight 600, letter-spacing `-0.015em`, line-height 1.02 at h1 scale. Serif headlines are what make this read as editorial rather than product.
- **Body:** the same serif stack. 17px / 1.62. Yes, serif body — it is the whole point, and at this size on this paper colour it is comfortable.
- **Mono:** `ui-monospace, "SF Mono", "Cascadia Mono", "Roboto Mono", Menlo, Consolas, monospace` with `font-variant-numeric: tabular-nums` on **every number on the page**. The headline figure uses this stack, not the display stack — a price is data, so it is set as data even at 4rem.
- **No webfonts.** Zero external requests. The character comes from the serif stack, the tabular numerals and the baseline grid.

## Structure that worked

1. **Baseline grid as atmosphere** — `repeating-linear-gradient(0deg, transparent 0 31px, rgba(23,34,46,.028) 31px 32px)` on `body`. It costs one line of CSS and the page immediately feels printed. It also aligns with the 1.62 line-height closely enough that text sits on the rules.
2. **Masthead with a live date stamp** — kicker left, `Rates last checked …` chip right, on one baseline. A price page lives or dies on whether the reader believes the date.
3. **Four-cell clock strip** on shared 1px rules, no gaps — days frozen, days to the next revision, the gap, the forecast. It answers "is this current, and is it moving?" above the fold.
4. **Two-column calculator with a ruled results grid** — inputs left in one panel, results right in a gapless `gap:1px; background:var(--rule)` grid so every cell shares its border. One cell is `hero` (gold fill, rust number): the annual bill.
5. **The check line** — a sage-tinted strip under the results that prints the arithmetic identity and evaluates it in the browser: `bill + support = 12 × n × supply cost ✓`. This is the single most trust-building element on the page and it costs six lines of JS.
6. **Table with computed columns marked as computed** — the caption says which columns are sourced and which are derived. Two of seven columns are calculated, and the reader is told which.
7. **Bars as a ladder, not a chart** — four rungs, `transform: scaleX()` with a stagger, one rung in a hatched pattern to mark it as a forecast. No library, no canvas.
8. **Timeline with one live node** — the current date gets a rust dot with a soft halo; everything else is navy outline. One glance tells you where "now" sits.
9. **`<details>` FAQ with a `+` / `–` marker** — no JS, no accordion library, and the answers are in the DOM for the crawler.

## What not to do

- **Do not put a photo of a cylinder at the top.** Every competing LPG page does. The serif figure is the differentiator; a stock photo turns the page back into the category.
- **Do not add a fifth accent.** The moment gold and rust both appear on the same element, the page loses its signal. Gold marks structure, rust marks the number — never both.
- **Do not use the hero cell for more than one figure.** Two gold cells means neither is the answer.
- **Do not drop the check line to "save space".** It is the reason the page can be quoted. It is also the cheapest bug-catcher you will ever ship: if a rate is mistyped, the identity fails on screen.
- **Do not let the table go below 660px without the scroll wrapper.** It will clip the computed columns, which are the point.
- **Do not animate the bars on every render.** Scale-in once on load only, and honour `prefers-reduced-motion`. The calculator re-renders on every keystroke; animating that is nauseating.
- **Do not print a forecast without a hatched fill and an asterisk.** The December rung is the only projected number on the page and it has to look different from the three actuals.

## Reuse

`theme.css` is the complete token set plus every component class. To reuse: drop it in, keep the `.wrap` / `.mast` / `.clock` / `.panel` / `.cell` / `.tw` structure, and swap the accent hues if the subject is not financial. The serif-plus-tabular-numerals pairing and the check line are the two things worth carrying to any other build even if the palette changes.
