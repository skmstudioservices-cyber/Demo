# Customs declaration sheet

Frozen reference copy of the design used in the India–EU FTA landed-cost calculator. Kept so the look survives after the build moves to the export-tools domain.

- **Source build:** `builds/tools/eu-fta-landed-cost/index.html` (built 2026-12-17)
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose answer is **two numbers that must be compared, and the gap between them** — before and after, old rate and new rate, what you pay now and what you pay later. The reader has a document in front of them (an invoice, a rate card, a policy) and wants the difference priced. Use it when a legal or regulatory change has just landed and the arithmetic is the whole story.

It is the sibling of `paper-ink-calculator` in the library but does a different job: that one leads with a single figure, this one leads with a **pair** and a delta, and it is built to carry a warning band that cannot be skipped over.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#eef1f5` | `#0c121c` | page background; a 28px horizontal rule grid gives it the feel of a customs form |
| `--sheet` | `#fbfcfe` | `#131c29` | cards, tables, the input column |
| `--sheet-2` | `#e6ebf2` | `#1a2534` | the working strip and table headers — the tinted surface is what says "output", not "input" |
| `--sheet-3` | `#d8dfe9` | `#22303f` | table row hover |
| `--ink` | `#101d33` | `#e9eef6` | body text and the answer band; a navy-black, not a pure black |
| `--ink-2` | `#1b2c49` | `#cdd8e8` | secondary prose, working-strip figures |
| `--dim` | `#5b6880` | `#93a1b6` | labels, notes, captions |
| `--rule` / `--rule-2` | `#cfd7e3` / `#a9b5c7` | `#25313f` / `#38485b` | hairlines, then the heavier rule for inputs and table heads |
| `--stamp` | `#b8341c` | `#e28a76` | the one structural accent: the stamp, section numerals, the output card's top edge, links |
| `--clear` | `#0d5c5f` | `#7fc3bf` | the saving, the delta block, the "zero duty" tag — money you keep |
| `--amber` | `#8a5a06` | `#d8ad62` | a rate that is not published, the warning band, the phased-in step |

Three rules make it work. **Vermilion is the document, teal is the money, amber is the unknown** — never swap them. **Teal appears only where a figure is a saving or a zero**, so a teal page is a page where something got cheaper. **The answer band is the only dark block on the page**, which is what makes four numbers read as one answer instead of four cards.

## Type

- **Display:** Instrument Serif, falling back to Iowan Old Style, Palatino, Georgia. The H1 is `clamp(2.05rem,5.1vw,3.35rem)` at `1.03` line-height with one italic word in vermilion — the italic is where the page's attitude lives ("*one* shipment").
- **Body:** IBM Plex Sans, falling back to Segoe UI, Candara.
- **Every figure, label and tag:** IBM Plex Mono, tabular numerals. Labels are 10px uppercase at 0.11–0.16em tracking.
- **Web fonts are optional.** The page is fully legible offline on Georgia and the system mono; the fonts are listed in `meta.json` as the build's only external request.

## Structure that worked

1. **The dateline carries the status, not just the date.** `Signed 16 December 2026, Brussels · not in force` sits above the H1. On a page about a deal that is not yet live, the second half of that line is the whole disclaimer, and putting it first means nobody has to scroll to find it.
2. **A rubber stamp in the top right.** `Duty preference / 90.7% at zero`, rotated −3.5°, 2px border, slightly translucent. It is the only decorative element and it carries a fact, which is why it does not read as clip art.
3. **The answer band answers before any input.** Four cells on a dark ink block: landed now, landed after, saving, saving as a share of CIF. The reader sees their own shipment priced before they have typed anything.
4. **A three-fact strip between masthead and tool.** 97% / 90.7% / $33 bn, numbered in mono. It does the work of an FAQ before the reader has touched an input, and it is the section a journalist screenshots.
5. **The working strip prints every substitution.** Seven numbered steps in mono, plus a closed-form check line at the bottom that re-derives the total a second way. A calculator that shows its arithmetic is a calculator a professional will trust enough to cite.
6. **The empty field is a feature.** Where a rate is not published the input is blank and an amber-edged note says "enter the rate from the tariff text". The design gives the honest gap the same visual weight as the confident number.
7. **The warning band sits above the FAQ, not at the foot.** Signed-is-not-in-force, CBAM-survives, preference-needs-a-claim — three amber paragraphs, bordered, in the middle of the page where a reader who has already got their number will still pass through them.
8. **Table rows are controls.** Clicking a duty-ladder row loads it into the calculator and marks it with a 3px inset edge. The table stops being reference material and becomes navigation.

## What not to do

- **Do not put the CTA above the calculator.** The free answer is the trust event; a page that asks before it answers loses the exporter in the first screen.
- **Do not prefill a rate you cannot source.** A blank field with an amber note reads as rigour. A plausible guess reads as a liability the first time customs disagrees.
- **Do not show the saving without the VAT-on-duty line.** 12% and 14.28% are both "correct"; showing only one is what makes an exporter distrust the page.
- **Do not use teal for anything except money kept.** It is the only colour that means "good news" here, and it loses that meaning the moment it decorates a heading.
- **Do not round the percentages to whole numbers.** 14.28% is the whole point of the page; 14% invites the reader to think you approximated the duty too.
- **Do not animate the band or the readout.** Numbers that move on their own read as a marketing meter. The only motion allowed is the 180ms slider fill.
- **Do not drop the disclaimer above the sources.** It is the last bordered block before the footer and it is what lets a professional share the page without endorsing it.
- **Do not print a figure without its date in the same breath.** The dateline, the source list and the footer all carry 16–17 December 2026; a rate with no date is a rumour.
