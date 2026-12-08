# Forecourt instrument

Frozen reference copy of the design used in the PUCC validity clock build. Kept so the look survives after the build moves to petrolpumpsnearme.

- **Source build:** `builds/tools/pucc-validity-clock/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose answer is **a date and a countdown**, where the reader needs to know how much room is left rather than what something costs. The oversized mono number does the framing work that a headline cannot: it says "this is running out" before the reader has read a word.

It also carries a **weighted score** well, because the four bars show their own arithmetic. If a page has to justify a number it invented (weights, a composite index, a risk score), this is the layout: the bars are the receipt.

Do not use it for a price table, a comparison of products, or anything where the number is a rupee amount — the petrol-blue accent reads as "instrument", not "money".

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#eff1ec` | `#101413` | page ground — cool grey-green, deliberately not the warm cream used by `near-me-ai-proof` and `aadhaar-fee-clock` |
| `--card` | `#fbfcf8` | `#171d1a` | panels, table body, hero shell |
| `--ink` | `#141a16` | `#e9efe9` | body text; also the CTA band background |
| `--dim` | `#5e6a62` | `#97a399` | labels, sources, secondary prose |
| `--rule` | `#d5dbd3` | `#2a332d` | every hairline; the header and footer get a 2px version |
| `--blue` | `#1f4d78` | `#7aa8d4` | the single accent — kicker, hero left rule, bars, links, CTA hover |
| `--green` | `#1d6b4a` | `#6dbb92` | valid, covered, nothing to do |
| `--amber` | `#8f6410` | `#d8ab52` | expiring, thin, the warning line |
| `--red` | `#97281c` | `#e08376` | expired, dead, stop today |

Three status colours plus one accent is the whole palette. The rule that keeps it readable: **the accent is never used for a status**, so a blue number is always a number and a green one is always good news.

## Type

- **Display and every number:** `ui-monospace` (SF Mono, Menlo, Consolas), `font-variant-numeric: tabular-nums`. The day counter runs at `clamp(2.6rem, 7vw, 4.2rem)` with −0.04em tracking.
- **Headline:** the system sans at weight 800, −0.035em tracking. Heavy grotesque, not serif — this is what separates it from the four serif-led editorial builds already in the library.
- **Labels and kickers:** mono, uppercase, 0.1–0.2em letter-spacing, 9.5–10.5px.
- No web fonts. Everything degrades to the platform mono and sans, so the page looks identical offline and in a printout.

## Structure that worked

1. **A hero that is a grid, not a block** — flag and giant number on the left, three labelled facts in a right column divided by a single hairline. On mobile the right column becomes a horizontal strip under a top rule, which reads better than stacking it.
2. **Inputs and outputs side by side** — the form on the left, the rule's answer on the right, both in the same panel style. The score sits *inside* the result panel, not in a separate card, so the answer and its grade arrive together.
3. **Bars that print their own working** — every bar carries a weight chip, a points fraction (`9.3 / 45`) and a sentence with the raw division in it. This is what makes an invented weight defensible.
4. **The method block as a mono `<pre>`** — the formula is legible, copyable, and cannot drift from the code because it is written in the same shape.
5. **A rule table with a source column, not a footnote block** — the source sits on the same row as the number, so a reader never has to scroll to check it.

## What not to do

- **Do not add a second accent.** The page works because blue is structure and green/amber/red are status. A second brand colour collapses that distinction.
- **Do not animate the countdown.** It is a date, not a live feed; a ticking number implies a clock the page does not have.
- **Do not put the score in the hero.** The hero answers "when", the score answers "how worried". Merging them makes both weaker.
- **Do not drop the weight chips to tidy the bars.** Without the weights the score is an opinion; with them it is an instrument.
- **Do not reuse this palette for a money page.** `#1f4d78` on `#eff1ec` reads as a gauge. Prices need warm paper.
