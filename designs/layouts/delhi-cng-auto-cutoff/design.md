# Permit office — a deadline-and-money design

**Source build:** `builds/tools/delhi-cng-auto-cutoff/index.html` (3 Dec 2026)
**Preview:** `preview.html` · **Tokens:** `theme.css`
**Use it for:** any page where a government form, a registration date and a rupee decision meet — RTO rules, licence deadlines, subsidy cut-offs, fee changes. Not for opinion pieces.

## What it is

A manila permit file, printed. Cream paper with faint ruled lines, a deep RTO green for anything official, a rubber stamp rotated off true, and one oversized mono number that is the only thing shouting. The receipt panel is ruled like thermal printout so the arithmetic reads as a bill rather than a chart. It looks like a document you would be handed at a counter, which is exactly the register a driver trusts for a date that changes his livelihood.

## Palette

| Token | Light (default) | Dark | Role |
|---|---|---|---|
| `--paper` | `#ece3cd` | `#11150f` | the file cover; page ground |
| `--paper-2` | `#f6f0df` | `#171c15` | form fields, table head |
| `--surface` | `#fbf7ec` | `#1c2219` | cards and calculator body |
| `--ink` | `#16211c` | `#eee7d5` | body text, rules |
| `--dim` | `#6a6555` | `#9b937f` | labels, secondary |
| `--rule` / `--rule-strong` | `#c6b999` / `#a89a76` | `#333a2c` / `#4a5340` | hairlines, box edges |
| `--rto` | `#1c5a3c` | `#7fb897` | the official colour: kickers, section numbers, the electric bar, the active chip |
| `--rto-soft` | `#dfe7dc` | `#22322a` | verdict background, highlighted row |
| `--stamp` | `#a8321f` | `#e07a63` | the alarm: the countdown number, the rubber stamp |
| `--ochre` | `#a97b1f` | `#d6a34a` | the incumbent: the CNG bar, warning state |
| `--ochre-soft` | `#f0e3c4` | `#2e2718` | tags |

Three colours with three jobs: green is official, red is the clock running out, ochre is the old way. No fourth.

## Type

- **Display + body:** `Georgia, "Iowan Old Style", "Times New Roman", serif`. H1 is uppercase, weight 700, tracking `-0.02em`, line-height `1.02`. A serif headline on cream is what makes it a form and not a dashboard.
- **Data:** `ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace` with `font-variant-numeric: tabular-nums`. Every label, every input, every rupee figure, every date.
- **No webfonts.** The page must open offline and look identical on a phone in a garage. Character comes from the serif/mono split and the paper tint, not a download.

## Structure that worked

1. **The rubber stamp** — a 3px double border, rotated `-7deg`, in stamp red, sitting top-right of the masthead. It does the work of an illustration: "E-AUTO ONLY · L5 · W.E.F. 01.01.2027". Cheap, and unmistakably a stamp.
2. **The clock as hero** — one mono number at `clamp(3.4rem,12vw,5.6rem)`, weight 700, tracking `-0.045em`, in stamp red. District chips above it drive the same number for three different dates, so the page answers "is this me?" before "what does it cost?".
3. **Form left, receipt right, one border** — `.calc` is a two-cell grid with no gap, so the inputs and the bill read as one document. Below 760px it stacks, with the border moving from `border-right` to `border-bottom`.
4. **The ruled receipt** — `repeating-linear-gradient(180deg, transparent 0 27px, rgba(0,0,0,.045) 27px 28px)` behind the figures. Rows are `min-height:28px` so they land on the rule. This is the single detail that makes it a bill.
5. **Verdict box** — a 4px `--rto` left border on `--rto-soft`. The headline is the rupee gap, the sub-line is the break-even month. Two sentences, no chart needed.
6. **Two bars on a shared track** — ochre for CNG, green for electric, animated width on input. At a glance the 2× gap is visible before any number is read.
7. **A dashed formula block** — the arithmetic as a first-class component. A page that shows its working survives being challenged.

## What not to do

- Don't put the stamp on a page with no document behind it. It is a claim that this is official; on a lifestyle page it reads as a prop.
- Don't use the paper tint without the ruled background lines. Flat manila looks like an unfinished design; the 30px repeating rule is what sells it.
- Don't let the countdown go ochre too early. It flips at 60 days, which is the point where a driver can still act. At 30 days it should already be red.
- Don't add a fourth accent for "warning". Ochre already means the incumbent option; a warning that looks like CNG is confusing.
- Don't centre anything. Every block is left-aligned with a hard rule above it; centring turns a form into a poster.
- Don't use this palette for long-form editorial. Past a screen or two the cream wears and the mono gets heavy. It is an instrument.
- Don't strip the source table to "clean up" the footer. On a page about a legal date, the citations are the design's credibility.

## Reuse

Copy `theme.css` whole, then keep four components: `.clock` (hero number + chips), `.calc` + `.receipt`, `.verdict`, and the `.method` dashed formula block. They are independent of the auto subject and work for any "a rule changes on a date, and here is what it costs you" page — a licence fee, a tax deadline, a subsidy that tapers.
