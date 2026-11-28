# Blueprint instrument

**Source build:** `builds/tools/delhi-outdoor-window/index.html` (Delhi Outdoor Window, built 28 Nov 2026)
**Preview:** `designs/layouts/delhi-outdoor-window/preview.html`
**Tokens:** `designs/layouts/delhi-outdoor-window/theme.css`

A dark-first instrument panel: gridded paper, monospace labels, one amber signal colour, and a readout pane that behaves like a gauge rather than a card. Built for a page whose job is to return a number, not to be read top to bottom.

## Palette

| Token | Dark (default) | Light | Used for |
|---|---|---|---|
| `--bg` | `#0c1720` | `#eef2f5` | Page ground, the grid sits on this |
| `--bg-2` | `#0f1e29` | `#e7edf2` | Alternating table rows |
| `--surface` | `#12222c` | `#f9fbfc` | Panels, tables, boxes |
| `--surface-2` | `#162b37` | `#f1f5f8` | Input pane, table headers |
| `--ink` | `#e6eef4` | `#0e2436` | Body text |
| `--dim` | `#8ba3b2` | `#54697a` | Captions, hints, labels |
| `--rule` / `--rule-2` | `rgba(150,190,215,.17)` / `.30` | `rgba(14,36,54,.14)` / `.28` | Hairlines, and the heavier structural borders |
| `--accent` | `#f0b429` | `#8f6209` | The single signal colour: active state, section dots, verdict edge |
| `--ok` | `#5fbfa0` | `#1c6f57` | Under-budget state |
| `--bad` | `#e2684f` | `#a8331c` | Over-budget state |
| `--blue` | `#7fc4e0` | `#1a6480` | Reserved; unused in this build |
| `--grid` | `rgba(150,190,215,.055)` | `rgba(14,36,54,.055)` | The 26px background grid |

Three state colours, one of them the accent. Nothing else is coloured.

## Type pairing

- **Space Grotesk** — headings, body, buttons. Set tight (`letter-spacing: -.028em` on the H1) so the headline reads as a measurement, not a magazine title.
- **JetBrains Mono** — every label, every number, every unit. The mono is doing the work: a number in mono reads as an instrument reading, the same number in sans reads as prose.

Both are named first in the stack with Segoe UI / Candara / system monospace behind them, so the page opens correctly with no network. Do not link a font CDN into a page that has to open offline.

## Structure that worked

1. **Two-pane rig, not a stack.** Inputs left, readout right, one shared border, no gap. The eye treats it as one instrument. On mobile it becomes a vertical stack with the input pane on top.
2. **The hero number is the answer, and it is huge.** `clamp(2.9rem, 8vw, 4.4rem)` mono with `tabular-nums`. The unit sits beside it at 11px. This is the one place the page raises its voice.
3. **A 12px budget bar under the hero.** Width and colour both encode the same value; the scale labels read 0 — 26% of the WHO day — 100 so the number is legible without hovering.
4. **A 2×2 KPI grid with 1px gutters.** The gutter is the border colour showing through, which is cheaper than four borders and gives a machined look.
5. **The verdict strip.** A 3px left border in the state colour plus a tinted background. It restates the hero number in a sentence, because people trust the sentence more than the digits.
6. **Sticky table headers on a surface-2 fill.** The window table is short, but the band table scrolls, and the sticky header keeps the column meaning attached to the numbers.
7. **Section labels as `01 ·` mono with a 6px accent dot.** Numbered, so the page has a spine. No emoji, no icon boxes.

## What not to do

- **Do not add a second accent.** The whole design rests on amber being the only thing that means "attention". A blue link colour, a green success badge and a red error state on top of it turns the instrument into a dashboard.
- **Do not put anything above the calculator.** No ad, no newsletter box, no cookie wall in the flow. The first thing after the masthead must be the input.
- **Do not soften the borders.** The 1px `--rule-2` structural lines are what make it read as drawn rather than designed. Rounding them to 8px and dropping the shadows turns it into a generic card page.
- **Do not use the grid at full strength.** At `.055` alpha it is texture. At `.1` it becomes a spreadsheet and fights the tables.
- **Do not animate the bar on every keystroke with a long easing.** 350ms on `width` only. Anything longer makes dragging the slider feel laggy.
- **Do not use this palette for a content page.** It is an instrument theme. A 1,500-word essay in it reads as a terminal.

## Reuse notes

Lift the whole `theme.css`. The two-pane rig, the hero-number block, the KPI gutter grid and the verdict strip are the reusable parts — they work for any calculator that returns one dominant number. Drop the FAQ and source-list styles if the new page has neither.
