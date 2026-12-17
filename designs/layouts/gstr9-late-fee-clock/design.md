# Ledger paper and brass rule

Frozen reference copy of a design used in a staging build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/gstr9-late-fee-clock/index.html` (17 December 2026)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

Any page whose job is to make a reader believe a number they did not compute themselves: a fee, a penalty, a liability, a deadline that costs money. The design does three jobs in order — it stamps the law-as-on date before anything else, it proves the arithmetic against published examples before the reader types, then it lets them type.

Do not use it for editorial or for anything celebratory. Ledger paper, a ruled background and a brass rule imply "this is a record, check it yourself". On a lifestyle page it reads as a tax form.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f5f1e6` | `#101725` | page ground; warm ledger ivory, never white |
| `--paper-2` | `#eee8d8` | `#151d2d` | input panel, recessed surface |
| `--card` | `#fffdf6` | `#182135` | result panels, tables, clock cells |
| `--ink` | `#12203a` | `#f2ece0` | headings, values, section numbers |
| `--ink-2` | `#2f3f59` | `#cfd5e2` | body copy |
| `--dim` | `#6d7285` | `#8e96a8` | labels, hints, footnotes |
| `--rule` / `--rule-2` | `#d9d2bf` / `#c2b9a1` | `#2a3448` / `#3a4560` | hairlines; `--rule-2` for the heavier frame |
| `--brass` | `#a06a1e` | `#dcab5e` | the single voice: kicker, italic in the H1, the payable figure, the stamp rule, pull quote |
| `--green` | `#1d6b4f` | `#7fc0a2` | verification and exemption only |
| `--flag` | `#8d2a1c` | `#e08b7a` | the cap biting, errors |

Three accent families, each with one meaning, none decorative. Brass is the money; green is "checked, and it matches"; oxblood is "the cap has taken over". Nothing else is coloured.

The page background is two layers: a 30px horizontal rule at 5% (the ledger) and a brass radial wash at the top right. That rule is what makes it read as a register rather than a blog post, and it costs one gradient.

## Type pairing

- **Display:** Bodoni MT → Didot → Playfair Display → Georgia (didone serif). H1, H2, the pull quote. Weight 400, tracking −0.025em on the H1, measure capped at 22ch so the sentence breaks where the italic lands.
- **Body:** Trebuchet MS → Segoe UI → Candara (humanist sans). 16px, 1.62 line height. Deliberately not Inter or Roboto; Trebuchet's tighter apertures sit well under a didone.
- **Data:** platform monospace with `tabular-nums`. Every figure the page computes is mono, so columns line up and a reader can audit the arithmetic by eye.

No web fonts anywhere. The page is one file with zero external requests and has to survive being opened from a folder, so every family carries fallbacks rather than a `<link>`.

## Structure that worked

1. **Stamp before standfirst.** The "law as on 17 December 2026 · no extension notified" line sits above the fold, in brass, with a 3px left rule. On a page whose answer changes by notification, the date is more load-bearing than the headline.
2. **Clock strip of four cells.** Days remaining, the lowest daily rate, the cap, and the outer limit. It answers the query in four numbers before any input, and the cells are divided by 1px of `--rule-2` rather than by gaps, which is what makes it read as a single instrument.
3. **Self-test above the tool.** Three published examples run on load through the same function the calculator calls, and each prints expected / got / match in green. Putting proof above input is the whole reason the page is citable — an AI answer or a journalist lifts the green block, not the form.
4. **Two-column form against result.** Input panel recessed onto `--paper-2`, result panel on `--card` with a hairline top rule per line. The payable figure is the only 1.5rem number on the page and the only brass one.
5. **Slab table that highlights the reader's own row.** `.here` turns one row brass. A static table tells; a highlighted table diagnoses.
6. **Working strip.** A single mono line reprints `rate × days = raw · cap = pct × S = cap · payable = min(raw, cap) = fee`. It is the difference between a calculator and a black box, and it costs one div.
7. **Pull quote in italic didone** carrying the one number that changes behaviour (₹12,000, not ₹20,000).

## What not to do

- **Do not soften the stamp into a footnote.** The date belongs at the top. Moving it down is the single change that turns this into an untrustworthy page.
- **Do not add a fourth accent.** The brass/green/oxblood split is the whole language; a blue CTA on top of it reads as a template.
- **Do not put the self-test below the calculator** "because it interrupts the flow". It is the flow.
- **Do not animate the countdown.** A pulsing deadline number on a compliance page reads as pressure marketing.
- **Do not use this palette for a second build in the same month.** The brass rule and ledger grid are distinctive enough that reuse makes the hub look like one page.
