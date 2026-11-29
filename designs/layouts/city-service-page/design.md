# City service page (teal)

Frozen reference copy of a design used in a build.

- **Source:** `builds/redesigns/evchargers-nearme-redesign/index.html`
- **Preview:** `preview.html`
- **Tokens:** `theme.css`

## When to use it

A local-service page whose job is to rank for "<thing> in <city>" and answer in one screen. Built for EV charging; the pattern fits any facility directory.

## Palette

Warm white `#f7faf9` with a deep teal `#0d7c66`. Amber `#a8620f` reserved for fast-charging and warning states. Light-first, dark supported.

## Type

Plus Jakarta Sans for headings and body, Azeret Mono for numbers, labels and tariffs.

## Structure that worked

1. Breadcrumb with the city, then an H1 that carries the count — the query and the answer in one line.
2. A control strip: city selector on the left, four live stats on the right.
3. The table sorted by the reader's real criterion (power), not alphabetically.
4. A "what this page does" panel that states the ranking argument in plain words.
5. FAQ written as the questions drivers actually type.

## Do not

- Split one city across five connector-type pages. That is what caused position 78.
- Publish a station row without a tariff or a verification date.
