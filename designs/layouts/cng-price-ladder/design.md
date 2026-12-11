# Rate card — a broadsheet price ladder

**Source build:** `builds/tools/cng-price-ladder/index.html` (11 Dec 2026)
**Preview:** `preview.html` · **Tokens:** `theme.css`
**Use it for:** any page where a published number has changed and the reader needs to know what the change costs them personally — fuel rates, fares, tariffs, fees, slabs. Especially when the page must look like a *record* rather than an article or a dashboard.

## What it is

A newspaper rate card. Warm paper, a double rule under the masthead, a serif that reads as print, and one enormous monospace number where a magazine would put a headline. The table is the centrepiece and the calculator is framed as the reader's own column in it.

The choice that makes it work: **the serif carries the argument, the mono carries the evidence.** Every price, every rupee figure, every percentage is monospace with `tabular-nums`, so a column of prices lines up the way a printed price list does. Everything the page asserts in words is serif. A reader can see, at a glance, which parts of the page are claims and which are numbers.

## Palette

| Token | Light (default) | Dark | Role |
|---|---|---|---|
| `--paper` | `#fbf8f1` | `#14120f` | the sheet; one faint rust radial at the top left, no gradient mesh |
| `--card` | `#fffdf8` | `#1b1815` | panels, table body, calculator wells |
| `--ink` | `#1c1a16` | `#f1eade` | body text |
| `--dim` | `#6b6357` | `#9d9384` | labels, captions, source dates |
| `--rule` | `#e2dacb` | `#332d26` | hairlines between table rows and sections |
| `--rule-strong` | `#c9bda7` | `#4b4238` | input borders, the double rule under the masthead |
| `--rust` | `#a33a1f` | `#e2794f` | the rise: a hike figure, section numbers, the top rule on the hero |
| `--rust-soft` | `#f6e6dd` | `#38221a` | hike backgrounds, the arithmetic strip |
| `--olive` | `#4f6340` | `#96b87e` | the saving: the CNG bar, break-even, the hero's left rule |
| `--olive-soft` | `#e9eddf` | `#222a1c` | "no change" tags |
| `--amber` | `#9a6d13` | `#d9ae55` | the data-conflict note, used exactly once on the page |
| `--amber-soft` | `#f7ecd4` | `#332a15` | that note's background |

Two colours with jobs — rust is a rise, olive is a saving — and amber reserved for a single "the sources disagree here" box. When amber appears twice, the warning stops meaning anything.

## Type pairing

- **Display and body:** `"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,"Times New Roman",serif` at 17px/1.62. Headline 600 weight, `letter-spacing:-.024em`, `line-height:1.02`, capped at `22ch` so it breaks into two or three lines like a printed headline.
- **Figures and labels:** `ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace`. All numbers, all kickers, all table headers, all source dates. `font-variant-numeric:tabular-nums` everywhere a column of digits can stack.
- **Sans** appears only in `.hint` micro-copy and table sub-labels — the smallest text on the page.
- **No webfonts.** The build opens offline with zero external requests; the character comes from the serif/mono split and the tracking, not a download. This is deliberate and should stay that way for anything that must survive a bad connection on a phone.

## Structure that worked

1. **Masthead as a newspaper, not a hero.** Kicker, headline, dek, then a dateline row of three mono items separated by a rust dot. The dateline does the trust work ("rates as published 1–11 Dec 2026") that a badge or a hero image usually pretends to do.
2. **The answer before the calculator.** Section 01 is the result of the default inputs, in 3.9rem mono, with three small side tiles for the secondary numbers. A visitor who never touches a control still leaves with the figure. The calculator below it then *reproduces* that number, which is far more convincing than a calculator that is the first thing on the page.
3. **The substituted arithmetic strip.** Under the results, one box prints `91.50 ÷ 25.0 = 3.6600 ₹/km · gap 2.5183 × 1,200 km = ₹3,022`. This single element converts a black box into a receipt, and it is the cheapest trust device in the whole layout.
4. **A ladder, not a table.** Rows sorted by price, ascending, with the same city appearing three times when it has three suppliers. The repeated city is what makes the table quotable — a reader sees the spread inside one city without reading a sentence.
5. **Section numbers as rust mono.** `01`–`05` in the section head, a hairline under it, and a right-aligned note in the same mono. No cards, no icons, no emoji. The page has exactly one kind of divider, used five times.
6. **`<details>` FAQ with a `+`/`–` marker drawn in CSS.** Five answers, no JavaScript, and the first one open so the block never looks like a dead accordion.

## What not to do

- **Do not put the calculator first.** Without the answer above it, the page reads as a utility with no point of view and loses the scroll.
- **Do not round the arithmetic strip.** Four decimals in the per-km line and two in the monthly line; the mismatch is honest and it lets a reader reproduce the total exactly.
- **Do not use the rust for the winning number.** Rust is a rise. The saving is olive. Swapping them makes the page look like bad news.
- **Do not add a second amber box.** One data-conflict note, once.
- **Do not put the table inside a card with a shadow.** A rate table sits on the page, ruled, not floating.
- **Do not use a webfont "for the serif".** Every system on earth has a Palatino or a Georgia; the page must survive offline.
- **Do not animate anything on load.** The only transition is the 350ms bar width when an input changes — feedback for an action the reader took, nothing else.
- **Do not fill the petrol column with a guess** where a source is missing. An em dash is a fact; an estimate in a record is a lie.

## Reuse

This look fits every "the rate changed, here is what it costs you" page: electricity tariff revisions, LPG cylinder price changes, toll revisions, water tariffs, bus and metro fare hikes, RBI repo pass-through on EMIs. Copy `theme.css`, keep the two-colour job split, and keep the arithmetic strip.
