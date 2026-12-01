# Claim form — a government-scheme calculator design

**Source build:** `builds/tools/tn-70plus-cashless-hospital/index.html` (2 Dec 2026)
**Preview:** `preview.html` · **Tokens:** `theme.css`
**Use it for:** any page where a public scheme has a ceiling, a cap and a share, and the reader wants their own figure — insurance schemes, subsidy caps, fee waivers, grant ceilings.

## What it is

A ruled paper claim form, not a dashboard. Warm cream ground with faint horizontal rules, a serif that reads like a government circular, and one instrument panel where the arithmetic happens: a form on the left, a receipt on the right. The only large type on the page is the number the family pays.

The page's promise is that it does the sum in front of you. Everything visual is in service of that: the receipt is ruled like a printed statement, the three shares are drawn as one stacked bar, and the method table shows the formula with the source beside each line.

## Palette

| Token | Light (default) | Dark | Role |
|---|---|---|---|
| `--paper` | `#f5efe2` | `#141815` | the form's ground, with faint rules |
| `--sheet` | `#fffdf6` | `#1b211d` | cards, tables, the form panel |
| `--sheet-2` | `#faf4e6` | `#202722` | inputs, table heads, the receipt |
| `--rule` | `#ddd0b6` | `#2e372f` | hairlines, dotted leaders |
| `--rule-2` | `#c9b998` | `#3d4a40` | panel borders, input outlines |
| `--ink` | `#1c2b27` | `#eee9dc` | body text, the header's 2px underline |
| `--dim` | `#6a6555` | `#9b9a8b` | labels, captions, sources |
| `--teal` | `#0f4c46` | `#6fb3a4` | the eligible verdict, the insurer share, links |
| `--ochre` | `#9a6a12` | `#d3a24a` | section labels, step numbers, the corpus share, the receipt's perforation |
| `--brick` | `#8f3b2b` | `#e08570` | the amount you owe, the not-eligible verdict, the warning block |

Three accents, each with one job: teal is cover that exists, ochre is state money, brick is money leaving the family. No accent is decorative.

## Type

- **Display and body:** `"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif`. Headline at weight 600, `letter-spacing:-.02em`, `line-height:1.06`. The H1 carries an italic clause in teal — the only italics on the page.
- **Mono:** `ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace` — every label, every input, every rupee figure, with `font-variant-numeric: tabular-nums` so columns of amounts line up.
- **No webfonts.** The page must open offline and look identical on a hospital's waiting-room laptop. Character comes from the serif stack, the uppercase mono labels and the paper rules, not a download.

## Structure that worked

1. **A computed H1.** The headline contains a live rupee figure that the calculator rewrites. The page announces itself as an instrument before the reader scrolls.
2. **Four-cell stamp under the header** — live date, procedures, hospitals, premium — in a bordered strip that shares the header's baseline. It answers "is this current" in one glance.
3. **One bordered block split into form and receipt**, with no gutter: `grid-template-columns:1fr 1fr` on a single border, a vertical rule between them. It reads as one document, not two cards.
4. **Dotted-leader ledger** — label, dotted rule, amount — the oldest accounting convention there is, and still the clearest way to show three payers and a total.
5. **Three share bars on one track**, teal/ochre/brick, drawn as percentages of the bill. The reader sees the split before reading the numbers.
6. **A perforation stripe** at the top of the receipt (`repeating-linear-gradient(90deg, ochre 0 10px, transparent 10px 20px)` at 55% opacity) — it marks the receipt as a detachable document without an icon.
7. **The method table** gives each arithmetic step its own row with the source in the last column, so the formula is auditable rather than asserted.
8. **The honesty block** in brick sits immediately after the ceiling table, before the reader can quote the number without the caveat.

## What not to do

- Don't put the big number in ochre. Ochre is the state's money; the family's money is brick. Swapping them made a ₹0 bill look like a warning.
- Don't drop the warning block to "clean up" the page. The ceiling here is an inference from a related scheme, and the design's credibility rests on saying so on the same screen as the number.
- Don't use this paper ground for a news post. The ruled background is a form; past ~1,200 words it reads like a tax return.
- Don't add a fourth accent for the "not eligible" state — brick already carries it.
- Don't remove `font-variant-numeric: tabular-nums` from the ledger. Without it the amounts stop lining up and the receipt metaphor collapses.
- Don't centre the H1. Left-aligned and tight is what makes it read as a printed form rather than a landing page.
- Don't render the receipt before the first calculation. The page must show a filled sample on load — an empty receipt looks broken.

## Reuse

Copy `theme.css` wholesale. Three components carry over to any scheme or fee page: `.calc` + `.receipt` (form beside computed statement), `.ledger` (dotted-leader line items with a total), and `.bars` (a stacked share bar). All three are independent of health insurance — they work for a subsidy cap, a waiver, a slab-based fee or a grant ceiling.
