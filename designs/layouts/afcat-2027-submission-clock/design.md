# Design — "Gazette" (afcat-2027-submission-clock)

Captured 2026-11-30 from `builds/tools/afcat-2027-submission-clock/index.html`.
Files: `preview.html` (whole page), `theme.css` (the extracted style block), this note.

## What it is

An official-notice look: warm paper stock, a navy masthead band, gilt rules and a serif that reads like a printed gazette. It is built for pages where the reader must *trust a date*. It is deliberately not a dashboard — no gauges, no animated scores, no gradient anything. The credibility device is the printed arithmetic block under each result: the reader can check the sum themselves.

## Palette

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | `#f6f2ea` | `#111519` | Page paper |
| `--bg-deep` | `#efe9dd` | `#0c0f12` | Recessed blocks, math panel, table headers |
| `--surface` | `#fffdf8` | `#181d23` | Cards and panels |
| `--ink` | `#14202e` | `#eae4d8` | Body text |
| `--ink-2` | `#3a4757` | `#c2bcb0` | Standfirsts, FAQ answers |
| `--dim` | `#6d7684` | `#8d9299` | Labels, hints, sources |
| `--rule` | `#ddd4c4` | `#2a3138` | Hairlines |
| `--rule-hard` | `#c3b8a4` | `#3a434c` | Panel borders, stamp strip |
| `--navy` | `#1e3a5f` | `#8fb0d4` | Primary accent, countdown band |
| `--gold` | `#a97d16` | `#d9b45a` | Kicker, section numbers, verdict rule |
| `--red` | `#9c2f1c` | `#e08063` | Critical band, closed state, "too late" |
| `--green` | `#2c6444` | `#7dbb95` | Low-risk band, "comfortable" |

Navy and gold are the two accents and they never compete: gold labels, navy acts.

## Type pairing

- **Display:** `"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif` — old-style serif, generous at large sizes, reads as print rather than screen.
- **Body:** `Georgia,"Times New Roman",serif` — screen-safe serif with a large x-height, so long FAQ answers stay readable at 16px.
- **Mono:** `ui-monospace,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace` — every number, label, date and formula.

All three are local font stacks. The page makes **zero external requests**, which is why it opens offline. That constraint is the point: the type had to carry the personality instead of a webfont.

## Structure that worked

1. **Stamp strip above the fold.** Five cells — open, close, exam, admit card, posts. It answers the page's whole question in one glance and gives the reader a reason to scroll.
2. **Full-bleed countdown band** in navy, breaking the paper. It is the only place the page goes dark, so the eye lands there first.
3. **Numbered sections (`01`–`06`) with gilt boxed numerals.** Cheap, and it makes a long page scannable without a sticky nav.
4. **Result block: big serif number → band pill → progress bar → printed arithmetic → verdict line.** Four levels of the same fact, so the reader can take it at whatever depth they want. The arithmetic panel is the shareable part.
5. **Verdict line as a left-ruled callout**, gold for normal, red for bad. One sentence, always actionable, always a clock time.
6. **Collapsed `<details>` for the 104-city list.** Long reference data without hurting the scroll.
7. **FAQ as `<details>` accordions with a real `<summary>`.** Crawlable, and the first one is `open` so the page never looks empty.

## What not to do

- **Do not add a gauge, dial or animated score.** The printed arithmetic is the trust device; a dial makes it look like a horoscope.
- **Do not swap the serif for a sans.** The whole "official notice" read collapses and it becomes another exam-prep page.
- **Do not put the countdown in the accent colour.** It must be navy with cream text; gold-on-cream at that size loses contrast.
- **Do not stack more than two accent colours in one section.** Gold label + navy value is the rule. A third accent turns it into a dashboard.
- **Do not widen the measure past ~70ch.** The FAQ answers and standfirsts are set to 60–70ch on purpose.
- **Do not animate the number.** `prefers-reduced-motion` is already respected; a counting-up animation on a deadline is actively hostile.

## Reuse

Best fit for: statutory deadlines, fee schedules, notification dates, anything where the reader's real question is "am I late". The stamp strip, the arithmetic panel and the verdict-line pattern are the three reusable pieces — copy them before copying the palette.

Source build: `builds/tools/afcat-2027-submission-clock/index.html`
